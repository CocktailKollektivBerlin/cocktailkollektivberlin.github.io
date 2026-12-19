/* Cocktail Kollektiv Berlin – small interactions. No libraries, no tracking. */
(function () {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Links to other websites always open in a new tab ---------- */
  document.querySelectorAll("a[href]").forEach(function (a) {
    if (/^https?:$/.test(a.protocol) && a.hostname !== location.hostname) {
      a.target = "_blank";
      a.rel = "noopener";
    }
  });

  /* ---------- Mobile menu ---------- */
  var burger = document.querySelector(".burger");
  function setMenu(open) {
    root.classList.toggle("menu-open", open);
    if (!burger) return;
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? burger.dataset.closeLabel : burger.dataset.openLabel);
  }
  if (burger) {
    burger.addEventListener("click", function () { setMenu(!root.classList.contains("menu-open")); });
    document.querySelectorAll(".menu a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  }

  /* ---------- Top bar background after scrolling ---------- */
  var topbar = document.querySelector("[data-topbar]");
  function onScroll() { if (topbar) topbar.classList.toggle("is-scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Language switch keeps the current #section ---------- */
  var langSwitch = document.querySelector("[data-lang-switch]");
  if (langSwitch) {
    langSwitch.addEventListener("click", function () {
      if (location.hash) langSwitch.href = langSwitch.href.split("#")[0] + location.hash;
    });
  }

  /* ---------- Text size switch in the menu (M / L / XL) ----------
     Nothing is stored on the visitor's device: the choice lives only in the web address
     (?text=l or ?text=xl), so reloads, bookmarks and shared links keep it. Every link to
     another page of this site gets the same ?text= added, so the choice follows the visitor. */
  var fsSwitch = document.querySelector("[data-fs-switch]");
  var withTextSize = function (href, size) {
    var u = new URL(href, location.href);
    if (size === "m") u.searchParams.delete("text"); else u.searchParams.set("text", size);
    return u.href;
  };
  var applyFsToLinks = function (size) {
    document.querySelectorAll("a[href]").forEach(function (a) {
      var raw = a.getAttribute("href");
      if (raw.charAt(0) === "#" || !/^https?:$/.test(a.protocol) || a.hostname !== location.hostname) return;
      a.href = withTextSize(a.href, size);
    });
  };
  var setFs = function (size, updateAddress) {
    if (size === "m") root.removeAttribute("data-fs"); else root.setAttribute("data-fs", size);
    if (fsSwitch) fsSwitch.querySelectorAll("button[data-fs]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.fs === size ? "true" : "false");
    });
    applyFsToLinks(size);
    if (updateAddress) history.replaceState(history.state, "", withTextSize(location.href, size));
  };
  setFs(root.getAttribute("data-fs") || "m", false);
  if (fsSwitch) fsSwitch.querySelectorAll("button[data-fs]").forEach(function (b) {
    b.addEventListener("click", function () { setFs(b.dataset.fs, true); });
  });

  /* ---------- Current section → menu highlight + #hash in the URL ---------- */
  var sections = document.querySelectorAll("[data-section]");
  var links = document.querySelectorAll(".menu__link[data-section]");
  if ("IntersectionObserver" in window && sections.length) {
    var userScrolled = false;
    window.addEventListener("scroll", function () { userScrolled = true; }, { passive: true, once: true });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        links.forEach(function (l) { l.classList.toggle("is-current", l.dataset.section === id); });
        if (userScrolled && location.hash !== "#" + id) {
          history.replaceState(null, "", id === "home" ? location.pathname + location.search : "#" + id);
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Events: past dates go to the archive, otherwise "TBA" ---------- */
  var d = new Date();
  var today = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  var upcoming = [];
  document.querySelectorAll("[data-event]").forEach(function (ev) {
    var future = ev.dataset.date >= today;
    ev.hidden = !future;
    ev.classList.remove("is-next");
    if (future) upcoming.push(ev);
  });
  if (upcoming.length) upcoming[0].classList.add("is-next");
  var pastCount = 0;
  document.querySelectorAll("[data-archive-item]").forEach(function (item) {
    item.hidden = item.dataset.date >= today;
    if (!item.hidden) pastCount++;
  });
  /* Archive: the 5 most recent past events stay visible, older ones go behind "Ältere Events anzeigen" */
  var archiveList = document.querySelector("[data-archive-list]");
  var older = document.querySelector("[data-archive-older]");
  var olderList = document.querySelector("[data-archive-older-list]");
  if (archiveList && older && olderList) {
    var shown = 0;
    document.querySelectorAll("[data-archive-item]").forEach(function (item) {
      if (!item.hidden) shown++;
      (shown > 5 && !item.hidden ? olderList : archiveList).appendChild(item);
    });
    older.hidden = shown <= 5;
  }
  var tba = document.querySelector("[data-tba]");
  if (tba) tba.hidden = upcoming.length > 0;
  var archive = document.querySelector("[data-archive]");
  if (archive) archive.hidden = pastCount === 0;
  var nextValue = document.querySelector("[data-next-value]");
  if (nextValue) nextValue.textContent = upcoming.length ? upcoming[0].dataset.label : nextValue.dataset.tbaText;

  /* ---------- Sliders: buttons, counter, active slide fades into colour ---------- */
  document.querySelectorAll("[data-carousel]").forEach(function (carousel) {
    var track = carousel.querySelector("[data-track]");
    var slides = Array.prototype.slice.call(carousel.querySelectorAll("[data-slide]"));
    var count = carousel.querySelector("[data-count]");
    var prev = carousel.querySelector("[data-prev]");
    var next = carousel.querySelector("[data-next]");
    var wide = window.matchMedia("(min-width: 64rem)");
    var current = 0;
    var byButton = false; // true while the arrows decide which slide is active, not the scroll position
    function pad(n) { return String(n).padStart(2, "0"); }
    function setActive(i) {
      current = i;
      slides.forEach(function (s, k) { s.classList.toggle("is-active", k === i); });
      if (count) count.textContent = pad(i + 1) + " / " + pad(slides.length);
      if (prev) prev.setAttribute("aria-disabled", i === 0 ? "true" : "false");
      if (next) next.setAttribute("aria-disabled", i === slides.length - 1 ? "true" : "false");
      carousel.dispatchEvent(new CustomEvent("slidechange"));
    }
    function startOf(slide) { return slide.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft); }
    function go(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      if (i === current) return;
      var slide = slides[i];
      var left = wide.matches ? startOf(slide) : slide.offsetLeft - (track.clientWidth - slide.clientWidth) / 2;
      // On wide screens several slides fit at once and the track may not be able to scroll
      // far enough, so the arrows set the active slide themselves, one at a time.
      byButton = wide.matches;
      if (byButton) setActive(i);
      track.scrollTo({ left: left, behavior: reduceMotion ? "auto" : "smooth" });
    }
    if (prev) prev.addEventListener("click", function () { go(current - 1); });
    if (next) next.addEventListener("click", function () { go(current + 1); });

    // scrolling by hand (trackpad, finger, keyboard): the scroll position decides again
    track.addEventListener("wheel", function (e) { if (e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) byButton = false; }, { passive: true });
    track.addEventListener("touchstart", function () { byButton = false; }, { passive: true });
    track.addEventListener("keydown", function (e) { if (/^(Arrow|Home|End)/.test(e.key)) byButton = false; });

    // which slide is closest to the focus point of the track?
    var ticking = false;
    function measure() {
      ticking = false;
      var max = track.scrollWidth - track.clientWidth;
      var last = startOf(slides[slides.length - 1]);
      // Wide screens: the last slides can't reach the left edge. Over the final stretch the
      // focus therefore moves on to the right, so every slide gets its turn up to the last one.
      var bend = wide.matches ? Math.max(0, 2 * max - last) : max;
      var short = wide.matches && last > 2 * max;
      track.style.scrollSnapType = short ? "none" : "";
      if (byButton) return;
      var pos = track.scrollLeft;
      if (wide.matches && last > max && pos > bend && max > bend) pos = bend + (pos - bend) * (last - bend) / (max - bend);
      var best = 0, bestDist = Infinity;
      slides.forEach(function (s, k) {
        var x = wide.matches ? startOf(s) : s.offsetLeft - (track.clientWidth - s.clientWidth) / 2;
        var dist = Math.abs(x - pos);
        if (dist < bestDist) { bestDist = dist; best = k; }
      });
      if (best !== current || !slides[best].classList.contains("is-active")) setActive(best);
    }
    track.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(measure); } }, { passive: true });
    window.addEventListener("resize", measure);
    setActive(0);
    measure();
  });

  /* ---------- Logos: grey, in colour on hover (CSS) or tap ----------
     The colour version only loads once the page itself has finished loading. */
  document.querySelectorAll("[data-logo]").forEach(function (logo) {
    var color = logo.querySelector("[data-logo-color]");
    function load() { if (!color.getAttribute("src")) color.src = color.dataset.logoColor; }
    logo.addEventListener("click", function () { load(); logo.classList.toggle("is-color"); });
    if (document.readyState === "complete") load(); else window.addEventListener("load", load);
  });

  /* ---------- Mixology clips: a drink with a video plays it (silent, looping)
     only while it is the drink in view; the file loads the first time. ---------- */
  document.querySelectorAll("[data-carousel]").forEach(function (carousel) {
    var videos = Array.prototype.slice.call(carousel.querySelectorAll("video[data-src]"));
    if (!videos.length) return;
    var visible = false;
    function update() {
      videos.forEach(function (v) {
        var slide = v.closest("[data-slide]");
        var on = visible && !reduceMotion && slide && slide.classList.contains("is-active");
        if (on) {
          if (!v.getAttribute("src")) v.src = v.dataset.src;
          var p = v.play();
          if (p && p.catch) p.catch(function () {});
        } else if (!v.paused) {
          v.pause();
        }
      });
    }
    carousel.addEventListener("slidechange", update);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; update(); }, { threshold: 0.4 })
        .observe(carousel.querySelector("[data-track]"));
    } else { visible = true; update(); }
  });

  /* ---------- Resident clips: tapping a DJ's photo plays a short silent clip
     plus their music. The music loops without a gap (Web Audio). Tapping again,
     scrolling the tile out of view or leaving the tab stops it. ---------- */
  (function () {
    var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-dj-play]"));
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!buttons.length || !AC) return;
    var ctx = null, playing = null, buffers = {};

    function load(url) {
      if (!buffers[url]) {
        buffers[url] = fetch(url)
          .then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
          .then(function (data) { return new Promise(function (ok, fail) { ctx.decodeAudioData(data, ok, fail); }); });
        buffers[url].catch(function () { delete buffers[url]; });
      }
      return buffers[url];
    }
    function label(btn, on) {
      var l = btn.querySelector(".dj__play-label");
      if (l) l.textContent = on ? l.dataset.on : l.dataset.off;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    }
    function stop(btn) {
      var tile = btn.closest(".dj"), video = tile.querySelector("[data-clip]");
      btn._run = null;
      label(btn, false);
      tile.classList.remove("is-playing", "is-loading", "has-clip");
      if (video && !video.paused) video.pause();
      var a = btn._audio;
      if (a) {
        var now = ctx.currentTime;
        a.gain.gain.cancelScheduledValues(now);
        a.gain.gain.setValueAtTime(a.gain.gain.value, now);
        a.gain.gain.linearRampToValueAtTime(0, now + 0.35);
        a.src.stop(now + 0.4);
        btn._audio = null;
      }
      if (playing === btn) playing = null;
    }
    function start(btn) {
      if (playing) stop(playing);
      playing = btn;
      var run = {};
      btn._run = run;
      var tile = btn.closest(".dj"), video = tile.querySelector("[data-clip]");
      if (!ctx) ctx = new AC();
      if (ctx.state === "suspended") ctx.resume();
      label(btn, true);
      tile.classList.add("is-playing", "is-loading");
      if (video && !reduceMotion) {
        if (!video.getAttribute("src")) video.src = video.dataset.clip;
        video.currentTime = 0;
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
      }
      load(btn.dataset.audio).then(function (buffer) {
        if (btn._run !== run) return;
        var src = ctx.createBufferSource(), gain = ctx.createGain(), now = ctx.currentTime;
        src.buffer = buffer;
        src.loop = true;
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(1, now + 0.6);
        src.connect(gain);
        gain.connect(ctx.destination);
        src.start(now);
        btn._audio = { src: src, gain: gain };
        tile.classList.remove("is-loading");
      }).catch(function () { if (btn._run === run) stop(btn); });
    }

    buttons.forEach(function (btn) {
      var tile = btn.closest(".dj"), video = tile.querySelector("[data-clip]");
      if (video) video.addEventListener("playing", function () { if (btn._run) tile.classList.add("has-clip"); });
      btn.addEventListener("click", function () { if (btn._run) stop(btn); else start(btn); });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (entries) {
          if (!entries[0].isIntersecting && btn._run) stop(btn);
        }, { threshold: 0.35 }).observe(tile);
      }
    });
    document.addEventListener("visibilitychange", function () { if (document.hidden && playing) stop(playing); });
  })();

  /* ---------- Mixology flip cards ----------
     One second after a drink is in view, a small prompt ("Was ist das?") appears
     in the corner of its photo. Tap / click / Enter turns the card over. */
  document.querySelectorAll("[data-carousel]").forEach(function (carousel) {
    var cards = Array.prototype.slice.call(carousel.querySelectorAll("[data-flip]"));
    if (!cards.length) return;
    var visible = false, timer = null;

    function flip(card, on) {
      card.classList.toggle("is-flipped", on);
      card.setAttribute("aria-pressed", on ? "true" : "false");
    }
    cards.forEach(function (card) {
      card.addEventListener("click", function () { flip(card, !card.classList.contains("is-flipped")); });
      card.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); card.click(); }
      });
    });

    function update() {
      clearTimeout(timer);
      var active = carousel.querySelector("[data-slide].is-active [data-flip]");
      cards.forEach(function (card) {
        if (card !== active) { card.classList.remove("is-cued"); flip(card, false); }
      });
      if (visible && active && !active.classList.contains("is-cued")) {
        timer = setTimeout(function () { active.classList.add("is-cued"); }, 1000);
      }
    }
    carousel.addEventListener("slidechange", update);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        update();
      }, { threshold: 0.6 }).observe(carousel.querySelector("[data-track]"));
    } else { visible = true; update(); }
  });


  /* ---------- Event videos ----------
     Nothing is downloaded until the video is on screen (e.g. an archive entry
     has been opened). Then only its first frame loads; it plays on tap. */
  var eventVideos = document.querySelectorAll("video[data-event-video]");
  if (eventVideos.length) {
    var loadPreview = function (v) { v.preload = "metadata"; v.src = v.getAttribute("data-src"); };
    if ("IntersectionObserver" in window) {
      var vio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { loadPreview(en.target); vio.unobserve(en.target); }
        });
      }, { rootMargin: "200px 0px" });
      eventVideos.forEach(function (v) { vio.observe(v); });
    } else {
      eventVideos.forEach(loadPreview);
    }
  }


  /* ---------- Manifesto video ----------
     Downloads nothing until the page has finished loading AND the visitor is
     close to the video. Then it plays silent in greyscale; a tap turns on
     sound + colour (tap again to mute). Pauses when scrolled out of view. */
  document.querySelectorAll("[data-video]").forEach(function (box) {
    var video = box.querySelector("video");
    var btn = box.querySelector("[data-video-toggle]");
    var label = box.querySelector("[data-video-label]");
    var loaded = false, visible = false;

    function load() {
      if (loaded) return;
      loaded = true;
      if (video.dataset.poster) video.poster = video.dataset.poster;
      video.src = video.dataset.src;
      video.muted = true;
      video.preload = "auto";
      if (video.textTracks && video.textTracks[0]) video.textTracks[0].mode = "showing"; /* subtitles on by default */
    }
    function play() {
      var p = video.play();
      if (p && p.catch) p.catch(function () {}); /* autoplay blocked → poster stays, tap starts it */
    }
    function setLive(live) {
      box.classList.toggle("is-live", live);
      video.muted = !live;
      btn.setAttribute("aria-pressed", live ? "true" : "false");
      label.textContent = live ? btn.dataset.off : btn.dataset.on;
    }
    function toggle() {
      load();
      var live = !box.classList.contains("is-live");
      setLive(live);
      if (live || video.paused) play();
    }
    btn.addEventListener("click", toggle);
    video.addEventListener("click", toggle);

    function watch() {
      if (!("IntersectionObserver" in window)) { load(); return; }
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) load(); });
      }, { rootMargin: "800px 0px" }).observe(box);
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          visible = e.isIntersecting;
          if (!loaded) return;
          if (visible && (!reduceMotion || box.classList.contains("is-live"))) play();
          if (!visible) video.pause();
        });
      }, { threshold: 0.35 }).observe(box);
      video.addEventListener("canplay", function () { if (visible && !reduceMotion) play(); }, { once: true });
    }
    if (document.readyState === "complete") watch();
    else window.addEventListener("load", watch);
  });
  /* ---------- Reveal elements when they scroll into view ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }
})();
