/* Portfolio — rendering & small interactions. Content lives in js/content.js */
(function () {
  "use strict";
  var P = window.PORTFOLIO || { sections: [], social: {}, showreel: {} };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function pad(i) { return (i < 9 ? "0" : "") + (i + 1); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function ratioCss(r) { return (r || "4:5").replace(":", " / "); }

  /* ---------- 0. Video links: Facebook / Instagram / YouTube ---------- */
  // Turns a post link into an embeddable player (shown in the pop-up) + a "Watch on …" link.
  function videoInfo(url) {
    if (!url) return null;
    var m;
    if ((m = url.match(/instagram\.com\/(?:[^\/]+\/)?(?:reels?|p|tv)\/([A-Za-z0-9_-]+)/))) {
      var code = m[1];
      return { platform: "Instagram", name: "Instagram Reel", vertical: true, url: "https://www.instagram.com/reel/" + code + "/",
        embed: function () { return "https://www.instagram.com/reel/" + code + "/embed/"; } };
    }
    if ((m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/))) {
      var id = m[1], shorts = /\/shorts\//.test(url);
      return { platform: "YouTube", name: shorts ? "YouTube Short" : "YouTube video", vertical: shorts, url: url,
        embed: function () { return "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&playsinline=1"; } };
    }
    if (/(^|\.)facebook\.com\/|fb\.watch\//.test(url)) {
      var reel = /\/reel\/|\/share\/r\//.test(url);
      return { platform: "Facebook", name: reel ? "Facebook Reel" : "Facebook video", vertical: reel, url: url,
        embed: function (w, h) {
          return "https://www.facebook.com/plugins/video.php?href=" + encodeURIComponent(url) +
            "&show_text=false&autoplay=true&width=" + w + "&height=" + h;
        } };
    }
    return null;
  }

  /* ---------- 1. Render work sections ---------- */
  function start(sections) {
  var work = document.getElementById("work");
  var total = sections.length;
  sections.forEach(function (s, si) {
    var strip = el("div", "strip");
    strip.setAttribute("aria-hidden", "true");
    strip.appendChild(el("div", "marquee-track"));
    work.appendChild(strip);

    var cover = el("section", "cover");
    cover.id = s.id;
    cover.setAttribute("data-strip", s.strip);
    cover.setAttribute("data-bg", "assets/work/" + s.folder + "/cover.jpg");
    cover.setAttribute("aria-labelledby", s.id + "-title");
    cover.innerHTML =
      '<div class="cover-corners" aria-hidden="true">' +
        '<span class="tl">Portfolio of Sadab Zahin</span>' +
        '<span class="tr">' + pad(si) + " / " + (total < 10 ? "0" : "") + total + "<br>" + esc(s.strip) + "</span>" +
        '<span class="bl">23.8103° N, 90.4125° E</span>' +
        '<span class="br">2026 Portfolio</span>' +
      "</div>" +
      '<h2 class="cover-title" id="' + s.id + '-title"><span class="sel">' + s.title.map(esc).join("<br>") + "</span></h2>" +
      '<p class="cover-intro">' + esc(s.intro) + "</p>" +
      '<span class="cover-hint ph-hint">cover image: ' + esc(s.folder) + "/cover.jpg · 16:9</span>";
    work.appendChild(cover);

    var light = s.layout === "cells" || s.layout === "cells4" || s.layout === "vcells" || s.layout === "wide" || s.layout === "mosaic";
    var wrap = el("section", "gallery g-" + s.layout + (light ? " paper" : " dark-grid"));
    wrap.setAttribute("aria-label", s.strip + " gallery");
    var grid = el("div", "grid");
    s.items.forEach(function (it, i) {
      var ratio = it.ratio || s.ratio || "4:5";
      var n = it._n != null ? it._n : i; // file number stays the item's original position
      var base = "assets/work/" + s.folder + "/" + pad(n);
      var info = videoInfo(it.link);
      var vertical = it.vertical != null ? it.vertical : (info && info.vertical);
      var cell = el("figure", "cell");
      cell.innerHTML =
        '<div class="cell-top"><span>' + esc(it.label || "") + "</span><span>" + pad(i) + "</span></div>" +
        '<div class="tile ph' + (info ? " has-link" : "") + '" style="aspect-ratio:' + ratioCss(ratio) + '" data-src="' + base + '.jpg"' +
          (it.video ? ' data-video="' + base + '.mp4"' : "") +
          (it.link ? ' data-link="' + esc(it.link) + '"' : "") +
          (info ? ' data-platform="' + info.name + '" data-vertical="' + (vertical ? 1 : 0) + '"' +
            (it.embed === false
              ? ' data-embed="0" data-platform-short="' + info.platform + '" tabindex="0" role="link" aria-label="Watch on ' + info.platform + ": " + esc(it.title) + '"'
              : ' tabindex="0" role="button" aria-label="Play: ' + esc(it.title) + '"') : "") +
          ' data-hint="' + esc(s.folder) + "/" + pad(n) + ".jpg" + (it.video ? " (+ .mp4)" : "") + " · " + ratio + '"></div>' +
        "<figcaption><b>" + esc(it.title) + "</b><span>" + esc(it.meta) + "</span></figcaption>";
      grid.appendChild(cell);
    });
    // only 1–2 items (e.g. while a category is still filling up): centre them
    if (s.items.length < 3 && s.layout !== "vcells") {
      grid.style.gridTemplateColumns = "repeat(" + s.items.length + ", minmax(0, 380px))";
      grid.style.justifyContent = "center";
      grid.style.border = "0";
    }
    wrap.appendChild(grid);
    work.appendChild(wrap);
  });

  /* ---------- 2. Marquee strips ---------- */
  document.querySelectorAll(".strip").forEach(function (strip) {
    var next = strip.nextElementSibling;
    var word = (next && next.getAttribute("data-strip")) || "PORTFOLIO";
    var unit = "";
    for (var k = 0; k < 6; k++) unit += "<span>" + esc(word) + '</span><i aria-hidden="true">✷✦✣</i>';
    strip.querySelector(".marquee-track").innerHTML = '<div class="mq">' + unit + '</div><div class="mq">' + unit + "</div>";
  });

  /* ---------- 3. Load media into tiles (file present -> shown, else placeholder) ---------- */
  function hint(tile) {
    var h = tile.getAttribute("data-hint");
    if (!h || tile.querySelector(".ph-hint")) return;
    var plat = tile.getAttribute("data-platform");
    if (plat) { // video link without a cover image yet: show a play card
      var ext = tile.getAttribute("data-embed") === "0";
      tile.appendChild(el("span", "ph-hint", '<span class="play-btn" aria-hidden="true"></span><span class="plat">' + esc(plat) + "</span>" +
        (ext ? '<small class="ext">Opens on ' + esc(plat.split(" ")[0]) + "\u00a0↗</small>" : "") +
        "<small>cover (optional): " + esc(h.split(" · ")[0]) + "</small>"));
      return;
    }
    tile.appendChild(el("span", "ph-hint", '<span class="ph-icon" aria-hidden="true"></span>' + esc(h)));
  }
  // start loading a tile's files when it gets near the screen
  var lio = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { lio.unobserve(e.target); loadTile(e.target); } });
  }, { rootMargin: "800px 0px" }) : null;
  document.querySelectorAll(".tile[data-src]").forEach(function (tile) {
    hint(tile);
    if (lio) lio.observe(tile); else loadTile(tile);
  });
  function loadTile(tile) {
    var img = new Image();
    img.alt = "";
    img.decoding = "async";
    img.onload = function () {
      tile.classList.remove("ph");
      tile.classList.add("has-media");
      tile.insertBefore(img, tile.firstChild);
      var cap = tile.parentNode.querySelector("figcaption b");
      if (cap) img.alt = cap.textContent;
    };
    img.src = tile.getAttribute("data-src");

    var vsrc = tile.getAttribute("data-video");
    if (vsrc) {
      var v = document.createElement("video");
      v.muted = true; v.loop = true; v.playsInline = true; v.preload = "metadata";
      v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
      v.addEventListener("loadeddata", function () {
        tile.classList.remove("ph");
        tile.classList.add("has-media", "has-video");
        tile.appendChild(v);
        watchVideo(v);
      }, { once: true });
      v.src = vsrc;
    }
  }

  // play grid clips only while visible
  var vio = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && !reduceMotion) { var p = e.target.play(); if (p && p.catch) p.catch(function () {}); }
      else e.target.pause();
    });
  }, { threshold: 0.35 }) : null;
  function watchVideo(v) { if (vio) vio.observe(v); }

  // cover backgrounds
  document.querySelectorAll(".cover[data-bg]").forEach(function (c) {
    var src = new URL(c.getAttribute("data-bg"), location.href).href; // absolute, so CSS doesn't resolve it from css/
    var img = new Image();
    img.onload = function () { c.style.setProperty("--bg", 'url("' + src + '")'); c.classList.add("has-bg"); };
    img.src = src;
  });

  /* ---------- 4. Selection-box handles ---------- */
  document.querySelectorAll(".sel").forEach(function (s) {
    ["nw", "n", "ne", "e", "se", "s", "sw", "w"].forEach(function (p) {
      var h = el("i", "handle " + p); h.setAttribute("aria-hidden", "true"); s.appendChild(h);
    });
  });

  /* ---------- 5. Torn-paper edges ---------- */
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function tornEdge(node, top, seed) {
    var r = rng(seed), pts = [], x = 0, depth = 22;
    while (x < 100) {
      var y = (top ? 0 : 0) + Math.round(r() * depth);
      pts.push(x.toFixed(2) + "% " + (top ? y + "px" : "calc(100% - " + y + "px)"));
      x += 0.6 + r() * 2.2;
    }
    pts.push("100% " + (top ? Math.round(r() * depth) + "px" : "calc(100% - " + Math.round(r() * depth) + "px)"));
    var poly = top ? pts.concat(["100% 100%", "0% 100%"]) : ["0% 0%", "100% 0%"].concat(pts.reverse());
    node.style.clipPath = "polygon(" + poly.join(",") + ")";
  }
  document.querySelectorAll(".torn-bottom").forEach(function (n, i) { tornEdge(n, false, 97 + i * 13); });
  document.querySelectorAll(".torn-top").forEach(function (n, i) { tornEdge(n, true, 41 + i * 7); });

  /* ---------- 6. Showreel ---------- */
  var reel = document.getElementById("reel");
  var sr = P.showreel || {};
  if (reel) {
    if (sr.youtubeId) {
      reel.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(sr.youtubeId) +
        '?rel=0&modestbranding=1" title="Showreel" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe>';
      reel.classList.add("has-media");
    } else if (sr.file) {
      var rv = document.createElement("video");
      rv.controls = true; rv.preload = "metadata"; rv.playsInline = true;
      if (sr.poster) {
        var pimg = new Image();
        pimg.onload = function () { rv.poster = sr.poster; };
        pimg.src = sr.poster;
      }
      rv.addEventListener("loadedmetadata", function () {
        reel.innerHTML = ""; reel.appendChild(rv); reel.classList.add("has-media");
      }, { once: true });
      rv.src = sr.file;
    }
  }

  /* ---------- 7. Social links ---------- */
  document.querySelectorAll("[data-social]").forEach(function (a) {
    var url = (P.social || {})[a.getAttribute("data-social")];
    if (url) {
      a.href = url; a.target = "_blank"; a.rel = "noopener";
      a.classList.remove("social-ph");
      var label = a.querySelector("span");
      if (label) label.textContent = a.getAttribute("data-label") || label.textContent.replace(/ — link coming soon/, "");
    } else {
      a.setAttribute("aria-disabled", "true");
      a.title = "Link coming soon";
    }
  });

  /* ---------- 8. Lightbox ---------- */
  var lb = document.getElementById("lightbox");
  var lbMedia = lb.querySelector(".lb-media"), lbCap = lb.querySelector(".lb-cap");
  var lastFocus = null;
  function openLB(tile) {
    var cell = tile.closest(".cell");
    var link = tile.getAttribute("data-link");
    var info = videoInfo(link);
    // platform doesn't allow this video to play on other sites (e.g. licensed music): open it there
    if (info && tile.getAttribute("data-embed") === "0") { window.open(info.url, "_blank", "noopener"); return; }
    lbMedia.innerHTML = "";
    var vid = tile.querySelector("video");
    if (info) {
      // size the player to the screen: vertical (Reels/Shorts) or 16:9
      var vw = window.innerWidth - 32, vh = window.innerHeight * 0.78, w, h;
      if (info.platform === "Instagram") { w = Math.min(vw, 400); h = Math.min(window.innerHeight * 0.8, 720); }
      else if (tile.getAttribute("data-vertical") === "1") { h = Math.min(vh, 760); w = h * 9 / 16; if (w > vw) { w = vw; h = w * 16 / 9; } }
      else { w = Math.min(vw, 1200); h = w * 9 / 16; if (h > vh) { h = vh; w = h * 16 / 9; } }
      w = Math.round(w); h = Math.round(h);
      var fr = document.createElement("iframe");
      fr.src = info.embed(w, h);
      fr.width = w; fr.height = h;
      fr.style.width = w + "px"; fr.style.height = h + "px";
      fr.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write");
      fr.setAttribute("allowfullscreen", "");
      fr.setAttribute("scrolling", "no");
      fr.title = "Video player";
      lbMedia.appendChild(fr);
    } else if (vid) {
      var v = document.createElement("video");
      v.src = vid.currentSrc || vid.src; v.controls = true; v.autoplay = true; v.playsInline = true;
      lbMedia.appendChild(v);
    } else {
      var im = tile.querySelector("img");
      if (!im) return;
      var big = new Image(); big.src = im.src; big.alt = im.alt; lbMedia.appendChild(big);
    }
    var b = cell ? cell.querySelector("figcaption b") : null, m = cell ? cell.querySelector("figcaption span") : null;
    lbCap.innerHTML = (b ? "<b>" + esc(b.textContent) + "</b>" : "") + (m ? " · " + esc(m.textContent) : "") +
      (link ? ' · <a href="' + esc(info ? info.url : link) + '" target="_blank" rel="noopener">' +
        (info ? "Watch on " + info.platform : "Watch the full post") + " ↗</a>" : "");
    lastFocus = document.activeElement;
    lb.hidden = false;
    document.body.classList.add("lb-open");
    lb.querySelector(".lb-close").focus();
  }
  function closeLB() {
    lb.hidden = true; lbMedia.innerHTML = "";
    document.body.classList.remove("lb-open");
    if (lastFocus) lastFocus.focus();
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest(".gallery .tile.has-media, .gallery .tile.has-link");
    if (t) { openLB(t); return; }
    if (!lb.hidden && (e.target === lb || e.target.classList.contains("lb-close") || e.target === lbMedia)) closeLB();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !lb.hidden) closeLB();
    if ((e.key === "Enter" || e.key === " ") && e.target.classList && (e.target.classList.contains("has-media") || e.target.classList.contains("has-link")) && e.target.closest(".gallery")) {
      e.preventDefault(); openLB(e.target);
    }
  });
  // make loaded tiles keyboard-focusable
  var mo = new MutationObserver(function () {
    document.querySelectorAll(".gallery .tile.has-media:not([tabindex])").forEach(function (t) {
      t.tabIndex = 0; t.setAttribute("role", "button"); t.setAttribute("aria-label", "Open larger view");
    });
  });
  mo.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["class"] });

  /* ---------- 9. Reveal on scroll ---------- */
  if ("IntersectionObserver" in window && !reduceMotion) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); rio.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll(".cell, .polaroid, .cover-title, .client-cell, .stats li").forEach(function (n) {
      n.classList.add("reveal"); rio.observe(n);
    });
  }
  } // end start()

  /* ---------- Live mode: hide work that has no file or link yet ----------
     On the live site (http/https) an item shows only if it has a video link
     or its picture exists; a section with nothing to show is hidden, and so is
     the showreel until it has a video. Add the file later and it appears.
     Opened from disk (file://) everything shows, placeholders included.
     Set  hideEmpty: false  in js/content.js to always show placeholders. */
  var live = P.hideEmpty !== false && /^https?:$/.test(location.protocol);
  function exists(url) {
    return fetch(url, { method: "HEAD", cache: "no-cache" }).then(function (r) { return r.ok; }, function () { return true; });
  }
  if (!live) { start(P.sections); return; }
  document.body.classList.add("live");

  var sr = P.showreel || {};
  if (!sr.youtubeId) {
    exists(sr.file || "assets/video/showreel.mp4").then(function (ok) {
      if (ok) return;
      var cover = document.getElementById("showreel");
      [cover && cover.previousElementSibling, cover, document.querySelector(".reel-wrap"), document.querySelector('.nav-links a[href="#showreel"]')]
        .forEach(function (n) { if (n) n.style.display = "none"; });
    });
  }

  Promise.all(P.sections.map(function (s) {
    return Promise.all(s.items.map(function (it, i) {
      it._n = i;
      if (it.link) return true;
      var base = "assets/work/" + s.folder + "/" + pad(i);
      return exists(base + ".jpg").then(function (ok) { return ok || (it.video ? exists(base + ".mp4") : false); });
    })).then(function (flags) {
      var items = s.items.filter(function (_, i) { return flags[i]; });
      return items.length ? Object.assign({}, s, { items: items }) : null;
    });
  })).then(function (secs) { start(secs.filter(Boolean)); });
})();
