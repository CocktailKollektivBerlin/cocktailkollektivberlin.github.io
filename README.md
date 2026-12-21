# Cocktail Kollektiv Berlin – Website

One-page website, German (default) at `/` and English at `/en/`.
Built automatically by GitHub from simple text files – **you only ever edit text files**, never the design.

---

## Where is what?

| You want to change …                    | Edit this file                          |
|-----------------------------------------|-----------------------------------------|
| an event (add, change, remove)          | `_events/` – one file per event         |
| resident DJs                            | `_data/residents.yml`                   |
| cocktail photos in Mixology            | `_data/cocktails.yml` + `assets/img/mixology/` |
| manifesto text                          | `_texts/manifest-de.md`, `_texts/manifest-en.md` |
| menu, headings, buttons, small texts    | `_data/lang/de.yml`, `_data/lang/en.yml` |
| e-mail address, social media & group links (Instagram, Luma, Signal, WhatsApp) | `_config.yml` |
| manifesto video                         | `assets/video/` + top of `_texts/manifest-*.md` |
| DJ Resources (guides)                   | `_guides/` – one file per guide and language |
| Impressum / Datenschutz                 | `impressum.md`, `datenschutz.md`        |

Everything else (`_includes/`, `_layouts/`, `assets/css`, `assets/js`) is the design – no need to touch it.

**Bilingual rule:** every text is written in German; add the same field with `_en` for English
(e.g. `bio:` and `bio_en:`). If the `_en` version is missing, German is shown.

---

## How to edit (in the browser, no software needed)

1. Open the repository on github.com and click the file.
2. Click the **pencil icon** (Edit).
3. Change the text, then click **Commit changes**.
4. After about 1–2 minutes the website is updated (progress: tab **Actions**).

Uploading images: open the folder (e.g. `assets/img/mixology`), **Add file → Upload files**.

> Indentation matters in `.yml` files: keep the spaces exactly like the examples above/below.
> If the website stops updating, the **Actions** tab shows a red ✗ with the line that has the problem.

---

## Add an event

1. Open `_events/0000-vorlage-template.md`, copy its content.
2. **Add file → Create new file** in `_events/`, name it e.g. `2027-05-01-save-free-rave.md`.
3. Paste, fill in, and **delete the line `published: false`**.

- Upcoming events appear under *Termine*, the next one is highlighted in red and shown at the top of the page.
- After the date has passed it moves to the **archive** automatically. There, visitors tap the
  entry to open its flyer, images, video, line-up, text and link.
- English versions: `title_en`, `location_en`, `info_en`, `flyer_en`, `image2_en` and `lineup_en` (e.g. a flyer with English
  text). Leave them out and the German one is shown.
- If there is no upcoming event, the page shows **"TBA"** with icons linking to Instagram, Luma, Signal and WhatsApp.
- Upcoming events get an **"Add to calendar"** button, and their details are handed to Google. Both are made
  automatically from `date`, `time`, `location`, `info` and `lineup` (by `_plugins/events.rb`). Write the time like
  `"14:00 – 22:00"`; an end time after midnight (`"22:00 – 04:00"`) counts as the next day.
- Flyer (optional): upload to `assets/img/events/` and write the file name into `flyer:`.
- Second image (optional): upload to `assets/img/events/` too and write the file name into `image2:`
  (`image2_en:` for an English version).
- Video (optional): upload to `assets/video/events/` and write the file name into `video:`. MP4 works
  everywhere; keep it short and small (ideally under 10 MB). Optional still image before it plays:
  `video_poster:` (a file in `assets/img/events/`).

## Add or change a resident DJ

Edit `_data/residents.yml` – copy one block (from `- name:` down to its links) and change it.
Photo: upload to `assets/img/residents/`. The site uses the small copy in `residents/web/` (same name, `.webp`) if there is one,
otherwise your upload. When replacing a photo under the same name, delete its old copy in `web/`. Portrait photos (4:5) look best; if a face is cut off,
add e.g. `focus: "50% 20%"` (left-right, top-bottom).

Social links: `instagram`, `soundcloud`, `mixcloud`, `residentadvisor`, `bandcamp`, `spotify`,
`youtube`, `telegram`, `facebook`, `tiktok`, `website`, `email`. Empty or missing = no icon.
The placeholders `"#"` still need to be replaced with real links.

## Mixology photos and descriptions

Upload the photo to `assets/img/mixology/`, then add the drink to `_data/cocktails.yml`:

```yaml
- photo: my-new-drink.jpg
  name: Name of the drink
  about: Ein oder zwei kurze Sätze auf Deutsch.
  about_en: One or two short sentences in English.
  notes: [Gin, Zitrone, frisch]
  notes_en: [Gin, lemon, fresh]
```

The last four lines are the back of the card: a second after the drink is in view its corner
curls up with "Was ist das?", and tapping it turns the card over. Without `about:` the photo
simply doesn't turn. Keep the text short so it fits on a phone.

A drink can show a short video instead of the photo: put the clip in `assets/video/mixology/` and add
`video: my-clip.mp4` to the drink. It plays silently on loop while that drink is in view, and
`photo:` becomes its still image. Keep clips small (about 576×720, no sound, a few MB) – ask
Claude to prepare one from an original.

## Manifesto video

The video at the end of the manifesto is set in the top lines of `_texts/manifest-de.md`
and `_texts/manifest-en.md` (`video:`, `video_poster:`, `video_caption:`). Leave `video:` empty to hide it.

It plays silent and in black & white; a tap turns on sound and colour. It is only downloaded
once the visitor scrolls close to it, so the rest of the page stays fast.

Subtitles are separate text files (`video_subtitles:`): `assets/video/manifest-de.vtt` for the German
page and `manifest-en.vtt` for the English one. Each is plain text with times – fix a typo directly
there. Words wrapped in `<c.hl>…</c>` get a cherry-red background once sound and colour are on.

To swap the video, keep it **small**: an original phone video can be 150 MB, the website version
should be under ~10 MB (GitHub refuses files over 100 MB). Shrink it with e.g. HandBrake (free,
preset "Fast 720p30", then lower the quality slider) or ask whoever maintains the site.
Replace `assets/video/manifest.mp4` and the still image `assets/img/manifest-video.jpg`
(shown before the video starts).

## DJ Resources (guides)

Each guide is two text files in `_guides/`, German (`-de.md`) and English (`-en.md`). The overview pages list
them automatically. The top lines hold the title, the text for search engines (`seo_title:`, `description:`) and
`alt_url:`, the address of the other language version. After changing a guide, set `updated:` to the current date.

Pictures go in `assets/img/guides/`, files to download in `assets/downloads/`. A screenshot is one line:
`{% include shot.html src="/assets/img/guides/name.webp" w=1200 h=700 alt="What it shows" %}`.
Without `src` a "Screenshot to follow" box is shown.

## Photo sizes

Phone photos are often 4–5 MB – too big for a website. Before uploading, shrink them to
about **1600 px** on the longest side, e.g. with <https://squoosh.app> (free, runs in the browser,
choose "MozJPEG", quality ~75). Use lowercase file names without spaces.

All photos are shown in **black & white** automatically and fade into colour when they are in focus.
Upload them in colour.

---

## Fonts

| Use                         | Font                         |
|-----------------------------|------------------------------|
| Name "Cocktail Kollektiv Berlin" | Madelyn → currently **Caveat** (see below) |
| Headings                    | Cormorant Garamond Italic    |
| Handwritten subtitles       | Caveat                       |
| Body text                   | Jost                         |
| Dates, times, labels        | Space Mono                   |

All fonts are stored in `assets/fonts/` (no Google servers → GDPR friendly). All except Madelyn are free (SIL Open Font License).

### Madelyn (important)

The Madelyn file we have is a **Fontfabric trial version**. Its licence forbids use on public websites
and it shows "TRIAL FONT" in place of some letters. Therefore the public site uses **Caveat** for the name.
To switch to Madelyn:

1. Buy a licence (desktop + web) from Fontfabric, or get written permission from them (contact@fontfabric.com).
2. Upload the licensed `Madelyn.woff2` to `assets/fonts/`.
3. In `.gitignore` delete the line `assets/fonts/Madelyn*` (only if you work with git locally).
4. In `_config.yml` set `madelyn_licensed: true`.

---

## Publishing for the first time (one-time setup)

1. On GitHub create a repository named **`cocktailkollektivberlin.github.io`** (public).
2. Upload all files of this folder **except** `Images/`, `vendor/`, `_site/`, `_config.local.yml`
   and `assets/fonts/Madelyn.ttf` (git does this automatically via `.gitignore`).
3. Repository **Settings → Pages → Build and deployment → Source: "GitHub Actions"**.
4. Wait for the green ✓ in the **Actions** tab → site is live at <https://cocktailkollektivberlin.github.io>.

The site also rebuilds itself once a day (so past events move to the archive even without edits –
the page also does this by itself in the visitor's browser).

### Domain cocktailkollektivberlin.de

The site runs at <https://cocktailkollektivberlin.de> (registered at domainssaubillig.de).
The address `cocktailkollektivberlin.github.io` forwards there automatically.

DNS records at domainssaubillig.de (Domainliste → Domain bearbeiten → **DNS-Einträge**, "A-Eintrag"):

| Field | Value |
|-------|-------|
| IPv4  | 185.199.108.153 |
| IPv6  | 2606:50c0:8000::153 |

"Eintrag auch für Subdomain www übernehmen" is on, so www.cocktailkollektivberlin.de points to GitHub too
(GitHub forwards it to the address without www). Other GitHub addresses that also work, should one
ever change: 185.199.109.153, 185.199.110.153, 185.199.111.153.

The **MX** record (`mail1.domainssaubillig.de`) is for the e-mail address info@cocktailkollektivberlin.de –
leave it as it is. On GitHub the domain is set under **Settings → Pages → Custom domain**.

---

## Local preview (optional, for the technically curious)

Requires Ruby (installed at `C:\Ruby33-x64`). In this folder:

```powershell
$env:Path = "C:\Ruby33-x64\bin;" + $env:Path
bundle exec jekyll serve --config _config.yml,_config.local.yml
```

Then open <http://localhost:4000>. `_config.local.yml` shows the Madelyn trial font – locally only.

The original full-size photos live in `Images/` (not published). `tools/prepare-images.ps1` was used
once to create the web versions, logo and favicons from them.
