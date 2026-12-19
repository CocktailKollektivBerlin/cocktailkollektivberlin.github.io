# Runs while the website is being built. For every UPCOMING event in _events/ it makes
require "time"
#   1. a calendar file per language (/termine/<event>-de.ics and -en.ics) for the calendar button
#   2. the event details that Google reads (schema.org/Event), put into the page by _includes/events.html
# Nothing to edit here: both come from the event's date, time, location, info and line-up.
# If an event has a mistake (e.g. an unreadable date), it is skipped with a warning; the site still builds.
require "date"
require "json"

module CocktailKollektiv
  class EventExtras < Jekyll::Generator
    safe true

    TEXT = {
      "de" => { home: "/", lineup: "Line-up", directions: "Anfahrt", more: "Mehr Infos" },
      "en" => { home: "/en/", lineup: "Line-up", directions: "Directions", more: "More info" }
    }.freeze
    NO_NAMES = %w[geheim secret tba tbc].freeze # line-up entries that are not artists

    def generate(site)
      @site = site
      docs = site.collections["events"]&.docs || []
      docs.each do |doc|
        begin
          day = to_day(doc.data["date"])
          next if day < berlin_today
          start, finish = times(day, doc.data["time"].to_s)
          TEXT.each_key do |lang|
            name = "#{doc.basename_without_ext.gsub(/[^A-Za-z0-9_-]/, '-')}-#{lang}.ics"
            page = Jekyll::PageWithoutAFile.new(site, site.source, "termine", name)
            page.content = ics(doc, lang, day, start, finish)
            page.data["layout"] = nil
            page.data["render_with_liquid"] = false
            site.pages << page
            doc.data["ics_#{lang}"] = "/termine/#{name}"
            doc.data["schema_#{lang}"] = schema(doc, lang, day, start, finish)
          end
        rescue StandardError => e
          Jekyll.logger.warn "Events:", "no calendar file for #{doc.basename} (#{e.message})"
        end
      end
    end

    private

    def to_day(value)
      value.respond_to?(:strftime) ? Date.parse(value.strftime("%Y-%m-%d")) : Date.parse(value.to_s)
    end

    def berlin_today
      now = Time.now.utc
      (now + offset_hours(now.to_date) * 3600).to_date
    end

    # Berlin is UTC+2 from the last Sunday in March to the last Sunday in October, otherwise UTC+1
    def offset_hours(day)
      last_sunday = ->(month) { d = Date.new(day.year, month, 31); d - d.wday }
      day >= last_sunday.call(3) && day < last_sunday.call(10) ? 2 : 1
    end

    def berlin(day, hour, minute)
      day += 1 if hour == 24
      Time.new(day.year, day.month, day.day, hour % 24, minute, 0, format("+%02d:00", offset_hours(day)))
    end

    # "14:00 – 22:00" => start and end; an end at or before the start means the next day
    def times(day, text)
      found = text.scan(/(\d{1,2})[:.](\d{2})/).map { |h, m| [h.to_i, m.to_i] }
      return [nil, nil] if found.empty?
      start = berlin(day, *found[0])
      return [start, nil] unless found[1]
      finish = berlin(day, *found[1])
      finish = berlin(day + 1, *found[1]) if finish <= start
      [start, finish]
    end

    def field(doc, name, lang)
      english = doc.data["#{name}_en"]
      value = lang == "en" && english && !english.empty? ? english : doc.data[name]
      value.is_a?(Array) ? value.map(&:to_s) : value.to_s.strip
    end

    def lineup(doc, lang)
      Array(field(doc, "lineup", lang)).reject { |n| n.strip.empty? }
    end

    def absolute(path)
      "#{@site.config['url']}#{@site.config['baseurl']}#{path}"
    end

    # ---------- calendar file ----------
    def ics(doc, lang, day, start, finish)
      t = TEXT[lang]
      place = field(doc, "location", lang)
      place += ", Berlin" unless place.empty? || place.include?("Berlin")
      names = lineup(doc, lang)
      about = []
      about << field(doc, "info", lang)
      about << "#{t[:lineup]}: #{names.join(', ')}" unless names.empty?
      about << "#{t[:directions]}: #{doc.data['maps']}" unless doc.data["maps"].to_s.empty?
      about << "#{t[:more]}: #{doc.data['link']}" unless doc.data["link"].to_s.empty?
      utc = ->(time) { time.getutc.strftime("%Y%m%dT%H%M%SZ") }

      lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Cocktail Kollektiv Berlin//Website//DE", "METHOD:PUBLISH", "BEGIN:VEVENT"]
      lines << "UID:#{doc.basename_without_ext.gsub(/[^A-Za-z0-9_-]/, '-')}@cocktailkollektivberlin.de"
      lines << "DTSTAMP:#{utc.call(@site.time)}"
      if start
        lines << "DTSTART:#{utc.call(start)}"
        lines << "DTEND:#{utc.call(finish)}" if finish
      else
        lines << "DTSTART;VALUE=DATE:#{day.strftime('%Y%m%d')}"
        lines << "DTEND;VALUE=DATE:#{(day + 1).strftime('%Y%m%d')}"
      end
      lines << "SUMMARY:#{escape("#{field(doc, 'title', lang)} – #{@site.config['title']}")}"
      lines << "LOCATION:#{escape(place)}" unless place.empty?
      lines << "DESCRIPTION:#{escape(about.reject(&:empty?).join("\n"))}"
      lines << "URL:#{absolute(t[:home])}"
      lines += ["END:VEVENT", "END:VCALENDAR"]
      lines.map { |l| fold(l) }.join("\r\n") + "\r\n"
    end

    def escape(text)
      text.gsub(/[\\;,]/) { |c| "\\#{c}" }.gsub(/\r?\n/, "\\n")
    end

    # calendar files allow at most 75 bytes per line; longer ones continue after a space
    def fold(line)
      out = [+""]
      line.each_char do |c|
        out << +" " if out.last.bytesize + c.bytesize > 74
        out.last << c
      end
      out.join("\r\n")
    end

    # ---------- details for Google ----------
    def schema(doc, lang, day, start, finish)
      t = TEXT[lang]
      place = field(doc, "location", lang)
      flyer = field(doc, "flyer", lang)
      artists = lineup(doc, lang).reject { |n| NO_NAMES.include?(n.strip.downcase) }
      data = {
        "@context" => "https://schema.org",
        "@type" => "MusicEvent",
        "name" => field(doc, "title", lang),
        "startDate" => start ? start.iso8601 : day.iso8601,
        "endDate" => finish&.iso8601,
        "eventStatus" => "https://schema.org/EventScheduled",
        "eventAttendanceMode" => "https://schema.org/OfflineEventAttendanceMode",
        "description" => field(doc, "info", lang),
        "image" => flyer.empty? ? nil : [absolute("/assets/img/events/#{flyer}")],
        "url" => "#{absolute(t[:home])}#events",
        "location" => {
          "@type" => "Place",
          "name" => place.empty? ? "Berlin" : place,
          "hasMap" => doc.data["maps"].to_s,
          "address" => { "@type" => "PostalAddress", "addressLocality" => "Berlin", "addressCountry" => "DE" }
        }.reject { |_, v| v == "" },
        "performer" => artists.map { |n| { "@type" => "PerformingGroup", "name" => n } },
        "organizer" => { "@type" => "Organization", "name" => @site.config["title"], "url" => absolute("/") }
      }
      JSON.generate(data.reject { |_, v| v.nil? || v == "" || v == [] }).gsub("<", "\\u003c")
    end
  end
end
