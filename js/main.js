/*
  MAIN SCRIPT
  ===========
  You shouldn't need to change this file. It:
  - turns the header solid when you scroll and opens the phone menu
  - fills in the next event, the season calendar and the results from data/events.js
  - fills in the partner cards from data/partners.js
  - swaps the photo when a big word is tapped at the top of the About page
  - builds the photo gallery on the Media page from data/gallery.js
*/

(function () {
  "use strict";

  /* ---------- Header: solid when scrolled, phone menu ---------- */

  var header = document.getElementById("site-header");
  var menuButton = document.getElementById("menu-button");
  var hasHero = document.body.classList.contains("has-hero");

  function updateHeader() {
    var solid = !hasHero || window.scrollY > 40 || document.body.classList.contains("menu-open");
    header.classList.toggle("is-solid", solid);
  }

  if (header) {
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  if (menuButton) {
    menuButton.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      menuButton.setAttribute("aria-expanded", open ? "true" : "false");
      updateHeader();
    });

    // Close the phone menu after a link is tapped
    document.querySelectorAll("#site-nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        document.body.classList.remove("menu-open");
        menuButton.setAttribute("aria-expanded", "false");
        updateHeader();
      });
    });
  }

  /* ---------- Small helpers ---------- */

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var DAY = 24 * 60 * 60 * 1000;

  // Turns "2027-03-20" into a date at midnight, local time
  function toDate(text) {
    var parts = String(text).split("-");
    return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  }

  // "20–22 Mar 2027", or "30 Mar – 2 Apr 2027", or "20 Mar 2027", or "2026 · Dates TBC"
  function formatDates(start, end, year) {
    if (!start) return year ? year + " · Dates TBC" : "Dates TBC";
    var s = toDate(start), e = toDate(end || start);
    if (s.getTime() === e.getTime()) {
      return s.getDate() + " " + MONTHS[s.getMonth()] + " " + s.getFullYear();
    }
    if (s.getMonth() === e.getMonth() && s.getFullYear() === e.getFullYear()) {
      return s.getDate() + "–" + e.getDate() + " " + MONTHS[e.getMonth()] + " " + e.getFullYear();
    }
    if (s.getFullYear() === e.getFullYear()) {
      return s.getDate() + " " + MONTHS[s.getMonth()] + " – " + e.getDate() + " " + MONTHS[e.getMonth()] + " " + e.getFullYear();
    }
    return formatDates(start, start) + " – " + formatDates(end, end);
  }

  // Makes an element with text. Any "[TO ADD: ...]" inside the text gets the yellow marker style.
  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) {
      String(text).split(/(\[TO ADD[^\]]*\])/).forEach(function (piece) {
        if (!piece) return;
        if (piece.indexOf("[TO ADD") === 0) {
          var marker = document.createElement("span");
          marker.className = "todo";
          marker.textContent = piece;
          node.appendChild(marker);
        } else {
          node.appendChild(document.createTextNode(piece));
        }
      });
    }
    return node;
  }

  // Turns a YouTube or Instagram link into an embedded player, or returns null.
  function embedFor(link, title) {
    var url = String(link || "");
    var src = "";
    var yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/);
    var ig = url.match(/instagram\.com\/(p|reel)\/([\w-]+)/);
    if (yt) src = "https://www.youtube-nocookie.com/embed/" + yt[1];
    else if (ig) src = "https://www.instagram.com/" + ig[1] + "/" + ig[2] + "/embed";
    if (!src) return null;
    var frame = document.createElement("iframe");
    frame.src = src;
    frame.title = title;
    frame.loading = "lazy";
    frame.allowFullscreen = true;
    frame.className = ig ? "embed embed--instagram" : "embed";
    return frame;
  }

  /* ---------- Events: next event, calendar, results ---------- */

  var today = new Date();
  today = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  // The last day an event could run: its end date, or 31 Dec of its year
  // if it only has a year. Events with neither count as "some time later".
  function lastDay(ev) {
    if (ev.start) return toDate(ev.end || ev.start);
    if (ev.year) return new Date(Number(ev.year), 11, 31);
    return null;
  }

  // Sort by date. Events with only a year go after the dated events of that
  // year; events with no date or year go last. Ties keep the listed order.
  var events = (typeof EVENTS !== "undefined" ? EVENTS : []).slice().sort(function (a, b) {
    var da = lastDay(a), db = lastDay(b);
    if (!da && !db) return 0;
    if (!da) return 1;
    if (!db) return -1;
    return da - db;
  });

  // Finished = it has a result, or its last day has passed
  function isFinished(ev) {
    if (ev.result) return true;
    var d = lastDay(ev);
    return d !== null && d < today;
  }

  var upcoming = events.filter(function (ev) { return !isFinished(ev); });
  var past = events.filter(isFinished).reverse();

  // Next event box
  var nextBox = document.getElementById("next-event-card");
  if (nextBox) {
    nextBox.innerHTML = "";
    if (upcoming.length === 0) {
      nextBox.appendChild(el("p", "next-event-name", "[TO ADD: next event]"));
    } else {
      var next = upcoming[0];

      var info = el("div", "next-event-info");
      info.appendChild(el("p", "next-event-dates", formatDates(next.start, next.end, next.year)));
      info.appendChild(el("h3", "next-event-name", next.name));
      info.appendChild(el("p", "next-event-place", next.place));
      nextBox.appendChild(info);

      // The "days to go" count only shows once the event has a start date
      if (next.start) {
        var startsIn = Math.round((toDate(next.start) - today) / DAY);
        var count = el("div", "next-event-count");
        if (startsIn > 0) {
          count.appendChild(el("span", "count-number", String(startsIn)));
          count.appendChild(el("span", "count-label", startsIn === 1 ? "day to go" : "days to go"));
        } else if (startsIn === 0) {
          count.appendChild(el("span", "count-label count-label--big", "Starts today"));
        } else {
          count.appendChild(el("span", "count-label count-label--big", "Racing now"));
        }
        nextBox.appendChild(count);
      }
    }
  }

  // Season calendar (upcoming events)
  var timeline = document.getElementById("event-timeline");
  if (timeline) {
    if (upcoming.length === 0) {
      timeline.appendChild(el("li", "timeline-empty", "No upcoming events yet."));
    }
    upcoming.forEach(function (ev, i) {
      var item = el("li", "timeline-item" + (i === 0 ? " timeline-item--next" : ""));
      item.appendChild(el("p", "timeline-dates", formatDates(ev.start, ev.end, ev.year)));
      item.appendChild(el("h3", "timeline-name", ev.name));
      item.appendChild(el("p", "timeline-place", ev.place));
      timeline.appendChild(item);
    });
  }

  // Results (finished events, newest first)
  var resultsBlock = document.getElementById("results-block");
  var resultsList = document.getElementById("results-list");
  if (resultsBlock && resultsList) {
    if (past.length === 0) {
      resultsBlock.hidden = true;
    }
    past.forEach(function (ev) {
      var row = el("li", "result-row");
      var left = el("div", "result-event");
      left.appendChild(el("p", "result-name", ev.name));
      // A finished event with only a year shows just the year
      var when = ev.start ? formatDates(ev.start, ev.end) : (ev.year || "");
      left.appendChild(el("p", "result-meta", ev.place ? when + " · " + ev.place : when));
      row.appendChild(left);
      row.appendChild(el("p", "result-place", ev.result ? ev.result : "[TO ADD: result]"));
      resultsList.appendChild(row);
    });
  }

  /* ---------- About page: the three big words swap the photo ---------- */

  var sides = document.getElementById("sides");
  if (sides) {
    var sideWords = sides.querySelectorAll(".side-word");
    var sidePhotos = sides.querySelectorAll(".side-photo");
    sideWords.forEach(function (word) {
      word.addEventListener("click", function () {
        var chosen = word.getAttribute("data-side");
        sideWords.forEach(function (other) {
          other.setAttribute("aria-pressed", other === word ? "true" : "false");
        });
        sidePhotos.forEach(function (photo) {
          photo.classList.toggle("is-on", photo.getAttribute("data-side") === chosen);
        });
      });
    });
  }

  /* ---------- About page: "Where I'm going" gets the upcoming events ---------- */

  var futureList = document.getElementById("future-list");
  if (futureList) {
    var firstGoal = futureList.firstElementChild;
    upcoming.forEach(function (ev) {
      var li = el("li", "milestone milestone--future");
      var card = el("div", "milestone-card");
      card.appendChild(el("p", "milestone-year", formatDates(ev.start, ev.end, ev.year)));
      card.appendChild(el("h3", "", ev.name));
      card.appendChild(el("p", "", ev.place));
      li.appendChild(card);
      futureList.insertBefore(li, firstGoal);
    });
  }

  /* ---------- About page: timeline line fills in and milestones fade in ---------- */

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var journey = document.getElementById("journey");
  var journeyFill = document.getElementById("journey-fill");

  if (journey && journeyFill && !reduceMotion) {
    var updateFill = function () {
      var box = journey.getBoundingClientRect();
      var reached = window.innerHeight * 0.6 - box.top;
      var amount = Math.max(0, Math.min(1, reached / box.height));
      journeyFill.style.setProperty("--fill", amount.toFixed(3));
    };
    updateFill();
    window.addEventListener("scroll", updateFill, { passive: true });
    window.addEventListener("resize", updateFill);
  }

  var milestones = document.querySelectorAll(".milestone");
  if (milestones.length && !reduceMotion && "IntersectionObserver" in window) {
    document.body.classList.add("js-reveal");
    var watcher = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          watcher.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    milestones.forEach(function (m) { watcher.observe(m); });
  }

  /* ---------- Partners ---------- */

  var partnerGrid = document.getElementById("partner-grid");
  if (partnerGrid && typeof PARTNERS !== "undefined") {
    PARTNERS.forEach(function (p) {
      var li = el("li");
      var card = el(p.website ? "a" : "div", "partner-card");
      if (p.website) card.href = p.website;

      if (p.logo) {
        var img = el("img", "partner-logo");
        img.src = p.logo;
        img.alt = p.name + " logo";
        card.appendChild(img);
      } else {
        card.appendChild(el("span", "partner-initials", p.initials));
      }
      card.appendChild(el("span", "partner-name", p.name));
      if (!p.confirmed) {
        card.appendChild(el("span", "partner-tag", "To confirm"));
      }
      li.appendChild(card);
      partnerGrid.appendChild(li);
    });
  }

  /* ---------- Partners page: one full card per partner ---------- */

  var partnerList = document.getElementById("partner-list");
  if (partnerList && typeof PARTNERS !== "undefined") {
    PARTNERS.forEach(function (p) {
      var card = el("article", "partner-full");

      var logoBox = el("div", "partner-full-logo");
      if (p.logo) {
        var img = el("img");
        img.src = p.logo;
        img.alt = p.name + " logo";
        logoBox.appendChild(img);
      } else {
        logoBox.appendChild(el("span", "partner-initials", p.initials));
      }
      card.appendChild(logoBox);

      var body = el("div", "partner-full-body");
      var title = el("div", "partner-full-title");
      title.appendChild(el("h3", "", p.name));
      if (p.category) title.appendChild(el("span", "tag", p.category));
      if (!p.confirmed) title.appendChild(el("span", "partner-tag", "To confirm"));
      body.appendChild(title);
      if (p.about) body.appendChild(el("p", "", p.about));
      if (p.together) {
        body.appendChild(el("p", "partner-full-label", "What we do together"));
        body.appendChild(el("p", "", p.together));
      }
      if (p.website) {
        var link = el("a", "text-link", "Visit website ");
        link.href = p.website;
        link.insertAdjacentHTML("beforeend", '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>');
        body.appendChild(link);
      }
      card.appendChild(body);

      var embed = embedFor(p.media, p.name + " video or post");
      if (embed) {
        var mediaBox = el("div", "partner-full-media");
        mediaBox.appendChild(embed);
        card.appendChild(mediaBox);
      } else {
        card.classList.add("partner-full--no-media");
      }

      partnerList.appendChild(card);
    });
  }

  /* ---------- Media page: press articles, newest first ---------- */

  var pressList = document.getElementById("press-list");
  if (pressList) {
    // A date can be "YYYY-MM-DD", or just "YYYY" when I only know the year.
    function pressDate(text) {
      text = String(text || "");
      return toDate(text.length === 4 ? text + "-01-01" : text || "1900-01-01");
    }
    var articles = (typeof PRESS !== "undefined" ? PRESS : []).slice().sort(function (a, b) {
      return pressDate(b.date) - pressDate(a.date);
    });
    if (articles.length === 0) {
      document.getElementById("press-empty").hidden = false;
    }
    articles.forEach(function (a) {
      var item = el("a", "press-item");
      item.href = a.url;
      var side = el("div", "press-side");
      side.appendChild(el("p", "press-outlet", a.outlet));
      if (a.date) {
        var d = pressDate(a.date);
        side.appendChild(el("p", "press-date", String(a.date).length === 4 ? String(d.getFullYear()) : MONTHS[d.getMonth()] + " " + d.getFullYear()));
      }
      var main = el("div", "press-main");
      main.appendChild(el("h3", "", a.title));
      if (a.summary) main.appendChild(el("p", "", a.summary));
      item.appendChild(side);
      item.appendChild(main);
      item.appendChild(el("span", "press-read", "Read"));
      pressList.appendChild(item);
    });
  }

  /* ---------- Media page: videos ---------- */

  var videoGrid = document.getElementById("video-grid");
  if (videoGrid) {
    var videos = typeof VIDEOS !== "undefined" ? VIDEOS : [];
    var shown = 0;
    videos.forEach(function (v) {
      var player = embedFor(v.url, v.title);
      if (!player) return;
      var box = el("figure", "video");
      box.appendChild(player);
      var caption = el("figcaption");
      caption.appendChild(el("strong", "", v.title));
      if (v.source) caption.appendChild(el("span", "", v.source));
      box.appendChild(caption);
      videoGrid.appendChild(box);
      shown++;
    });
    if (shown === 0) document.getElementById("videos-empty").hidden = false;
  }

  /* ---------- Media page: copy the press biography ---------- */

  var copyBio = document.getElementById("copy-bio");
  var bioText = document.getElementById("press-bio");
  if (copyBio && bioText && navigator.clipboard) {
    copyBio.addEventListener("click", function () {
      navigator.clipboard.writeText(bioText.textContent).then(function () {
        copyBio.textContent = "Copied!";
        setTimeout(function () { copyBio.textContent = "Copy biography"; }, 2000);
      });
    });
  } else if (copyBio) {
    copyBio.hidden = true;
  }

  /* ---------- Live Instagram feed (set up in data/instagram.js) ----------
     If the feed can't be reached, the page simply keeps its normal photos. */

  var feedUrl = typeof INSTAGRAM_FEED_URL !== "undefined" ? INSTAGRAM_FEED_URL : "";
  var igGrids = document.querySelectorAll("[data-instagram-grid]");
  var igFollowers = document.querySelectorAll("[data-instagram-followers]");

  // 12345 -> "12.3K", 1500000 -> "1.5M"
  function shortNumber(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, "") + "M";
    if (n >= 10000) return Math.round(n / 1000) + "K";
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, "") + "K";
    return String(n);
  }

  if (feedUrl && (igGrids.length || igFollowers.length) && window.fetch) {
    fetch(feedUrl)
      .then(function (response) { return response.json(); })
      .then(function (feed) {
        var posts = Array.isArray(feed) ? feed : (feed.posts || []);

        if (posts.length >= 6) igGrids.forEach(function (igGrid) {
          igGrid.innerHTML = "";
          posts.slice(0, 6).forEach(function (post) {
            var sizes = post.sizes || {};
            var picture = (sizes.medium && sizes.medium.mediaUrl) || post.thumbnailUrl || post.mediaUrl;
            var link = el("a");
            link.href = post.permalink || "https://www.instagram.com/charlespcullen/";
            var img = el("img");
            img.src = picture;
            img.loading = "lazy";
            var caption = post.prunedCaption || post.caption || "";
            img.alt = caption ? caption.slice(0, 120) : "One of my Instagram posts";
            link.appendChild(img);
            igGrid.appendChild(link);
          });
        });

        if (typeof feed.followersCount === "number") {
          igFollowers.forEach(function (node) {
            node.textContent = shortNumber(feed.followersCount);
          });
          document.querySelectorAll("[data-instagram-stat]").forEach(function (node) {
            node.hidden = false;
          });
        }
      })
      .catch(function () { /* keep the normal photos */ });
  }

  /* ---------- Writing page: latest Substack posts ----------
     Substack doesn't let other websites read its feed directly, so this
     goes through rss2json.com, a free converter. If it fails, the page
     shows a "Read my posts on Substack" link instead. */

  var postList = document.getElementById("post-list");
  var substack = typeof SUBSTACK_URL !== "undefined" ? SUBSTACK_URL.replace(/\/+$/, "") : "";
  if (substack) {
    document.querySelectorAll("[data-substack-link]").forEach(function (a) { a.href = substack; });
    document.querySelectorAll("[data-substack-subscribe]").forEach(function (a) { a.href = substack + "/subscribe"; });
  }
  if (postList) {
    var showNoPosts = function () { document.getElementById("posts-empty").hidden = false; };
    if (!substack || !window.fetch) {
      showNoPosts();
    } else {
      fetch("https://api.rss2json.com/v1/api.json?rss_url=" + encodeURIComponent(substack + "/feed"))
        .then(function (r) { return r.json(); })
        .then(function (data) {
          var items = (data && data.status === "ok" && data.items) || [];
          if (!items.length) return showNoPosts();
          items.slice(0, 10).forEach(function (post) {
            var link = el("a", "post");
            link.href = post.link;
            link.appendChild(el("span", "post-title", post.title));
            var when = String(post.pubDate || "").slice(0, 10);
            if (when) {
              var d = toDate(when);
              link.appendChild(el("span", "post-date", d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear()));
            }
            postList.appendChild(link);
          });
        })
        .catch(showNoPosts);
    }
  }

  /* ---------- Media page: photo gallery (from data/gallery.js) ----------
     One big photo at a time. Swipe on a phone; arrows or the arrow keys on
     a computer. It loops endlessly: after the last photo comes the first.
     After 5 seconds with no mouse, key or touch activity, it moves on to
     the next photo by itself (not if the visitor has asked their device
     for less motion). The place and photographer show in the bottom-left
     corner while the mouse is over the photo. */

  var galleryTrack = document.getElementById("gallery-track");
  var galleryPhotos = typeof GALLERY !== "undefined" ? GALLERY : [];
  var GALLERY_WAIT = 5000;   // 5 seconds, in thousandths of a second
  // How far a photo may zoom in to fill the screen. 1.1 means at most 10%
  // bigger than the size that shows the whole photo. Higher = fills more
  // of the screen but crops more; 1 = never crop (dark space around it).
  var GALLERY_MAX_ZOOM = 1;

  // Size one photo: as close to filling its slide as the zoom limit allows.
  function galleryFit(img) {
    var box = img.parentNode;
    var W = box.clientWidth, H = box.clientHeight;
    var w = img.naturalWidth, h = img.naturalHeight;
    if (!W || !H || !w || !h) return;
    var whole = Math.min(W / w, H / h);    // shows the whole photo
    var fill = Math.max(W / w, H / h);     // fills the slide completely
    var scale = Math.min(fill, whole * GALLERY_MAX_ZOOM);
    img.style.width = Math.round(w * scale) + "px";
    img.style.height = Math.round(h * scale) + "px";
  }

  if (galleryTrack && !galleryPhotos.length) {
    document.getElementById("gallery").hidden = true;
  }
  if (galleryTrack && galleryPhotos.length) {
    var gallery = galleryTrack.parentNode;
    var galleryPrev = document.getElementById("gallery-prev");
    var galleryNext = document.getElementById("gallery-next");
    var galleryTotal = galleryPhotos.length;

    function gallerySlide(photo, i, isCopy) {
      var slide = el("figure", "gallery-slide");
      var img = el("img");
      img.src = photo.src;
      if (i > 0 || isCopy) img.loading = "lazy";
      img.addEventListener("load", function () { galleryFit(img); });
      if (isCopy) {
        // A copy used only to make the loop seamless: hidden from screen readers.
        slide.setAttribute("aria-hidden", "true");
        img.alt = "";
      } else {
        slide.setAttribute("aria-label", "Photo " + (i + 1) + " of " + galleryTotal);
        img.alt = photo.alt || "";
      }
      slide.appendChild(img);
      var showCaptions = typeof GALLERY_SHOW_CAPTIONS === "undefined" || GALLERY_SHOW_CAPTIONS;
      if (showCaptions && (photo.location || photo.credit)) {
        var caption = el("figcaption", "gallery-caption");
        if (photo.location) caption.appendChild(el("span", "gallery-location", photo.location));
        if (photo.credit) caption.appendChild(el("span", "gallery-credit", "Photo: " + photo.credit));
        slide.appendChild(caption);
        slide.classList.add("has-caption");
      }
      return slide;
    }

    var loops = galleryTotal > 1;
    // For the loop, a copy of the last photo goes before the first,
    // and a copy of the first goes after the last.
    if (loops) galleryTrack.appendChild(gallerySlide(galleryPhotos[galleryTotal - 1], galleryTotal - 1, true));
    galleryPhotos.forEach(function (photo, i) { galleryTrack.appendChild(gallerySlide(photo, i, false)); });
    if (loops) galleryTrack.appendChild(gallerySlide(galleryPhotos[0], 0, true));

    // Position in the strip of slides. With the copies, the real photos
    // are at 1 to galleryTotal; 0 and galleryTotal + 1 are the copies.
    var galleryPos = loops ? 1 : 0;
    function galleryJump(pos) {
      galleryPos = pos;
      galleryTrack.scrollTo({ left: pos * galleryTrack.clientWidth, behavior: "auto" });
    }
    function galleryGo(pos) {
      if (reduceMotion) {
        // No sliding: go straight to the photo, wrapping round at the ends.
        galleryJump(((pos - 1 + galleryTotal) % galleryTotal) + 1);
        return;
      }
      galleryPos = Math.max(0, Math.min(galleryTotal + 1, pos));
      galleryTrack.scrollTo({ left: galleryPos * galleryTrack.clientWidth, behavior: "smooth" });
      // Backup in case the browser doesn't report when the sliding stops.
      clearTimeout(gallerySettleTimer);
      gallerySettleTimer = setTimeout(gallerySettle, 900);
    }
    var gallerySettleTimer;
    // Once the photos stop moving: if we're on a copy, swap to the real
    // photo it copies. They look the same, so nobody sees the jump.
    function gallerySettle() {
      var pos = Math.round(galleryTrack.scrollLeft / galleryTrack.clientWidth);
      if (pos === galleryTotal + 1) pos = 1;
      else if (pos === 0) pos = galleryTotal;
      galleryJump(pos);
    }

    if (!loops) {
      galleryPrev.hidden = true;
      galleryNext.hidden = true;
    } else {
      galleryJump(1);
      galleryPrev.addEventListener("click", function () { galleryGo(galleryPos - 1); });
      galleryNext.addEventListener("click", function () { galleryGo(galleryPos + 1); });
      galleryTrack.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") { e.preventDefault(); galleryGo(galleryPos - 1); }
        if (e.key === "ArrowRight") { e.preventDefault(); galleryGo(galleryPos + 1); }
      });
      galleryTrack.addEventListener("scrollend", gallerySettle);
      galleryTrack.addEventListener("scroll", function () {
        clearTimeout(gallerySettleTimer);
        gallerySettleTimer = setTimeout(gallerySettle, 150);
      }, { passive: true });
      // Keep the same photo in view if the window changes size.
      window.addEventListener("resize", function () {
        Array.prototype.forEach.call(galleryTrack.querySelectorAll("img"), function (im) {
          if (im.complete) galleryFit(im);
        });
        galleryJump(galleryPos);
      });

      // Move on by itself after 5 seconds with no activity, but only while
      // the gallery is on screen and the browser tab is open.
      var galleryOnScreen = true;
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (entries) {
          galleryOnScreen = entries[0].isIntersecting;
        }, { threshold: 0.5 }).observe(gallery);
      }
      var galleryIdleTimer;
      function galleryWait() {
        clearTimeout(galleryIdleTimer);
        if (reduceMotion) return;
        galleryIdleTimer = setTimeout(function () {
          if (galleryOnScreen && !document.hidden) galleryGo(galleryPos + 1);
          galleryWait();
        }, GALLERY_WAIT);
      }
      ["mousemove", "mousedown", "keydown", "touchstart", "wheel"].forEach(function (type) {
        window.addEventListener(type, galleryWait, { passive: true });
      });
      galleryWait();
    }

    // On touch screens there's no mouse, so a tap shows the captions for a few seconds.
    var galleryCaptionTimer;
    gallery.addEventListener("touchstart", function () {
      gallery.classList.add("show-captions");
      clearTimeout(galleryCaptionTimer);
      galleryCaptionTimer = setTimeout(function () { gallery.classList.remove("show-captions"); }, 3000);
    }, { passive: true });
  }

  /* ---------- Learning page: bookshelf ---------- */

  var bookList = document.getElementById("book-list");
  var books = typeof BOOKS !== "undefined" ? BOOKS : [];
  function bookCard(b) {
      // Each book links to its Goodreads page (found from the ISBN), or to "link" if you set one.
      var isbn = String(b.isbn || "").replace(/[^0-9X]/gi, "");
      var href = b.link || (isbn ? "https://www.goodreads.com/book/isbn/" + isbn : "");
      var card = el(href ? "a" : "article", "book");
      if (href) card.href = href;
      var src = b.cover || (b.isbn ? "https://covers.openlibrary.org/b/isbn/" + String(b.isbn).replace(/[^0-9X]/gi, "") + "-M.jpg" : "");
      if (src) {
        var cover = el("img", "book-cover");
        cover.src = src;
        cover.alt = "Cover of " + b.title;
        cover.loading = "lazy";
        card.appendChild(cover);
      } else {
        card.appendChild(el("div", "book-cover book-cover--blank", b.title));
      }
      card.appendChild(el("h5", "", b.title));
      card.appendChild(el("p", "book-author", b.author));
      if (b.why) card.appendChild(el("p", "book-why", b.why));
      return card;
  }

  // One shelf: a small heading, then a row of book cards.
  function addShelf(parent, heading, tag, list) {
    if (!list.length) return;
    var shelf = el("div", "shelf");
    shelf.appendChild(el(tag, "shelf-title", heading));
    var row = el("div", "books");
    list.forEach(function (b) { row.appendChild(bookCard(b)); });
    shelf.appendChild(row);
    parent.appendChild(shelf);
  }

  // A group of shelves (e.g. "Books I recommend"), with one shelf per genre.
  function addGenreGroup(heading, list) {
    if (!list.length) return;
    var group = el("div", "shelf-group");
    group.appendChild(el("h3", "shelf-group-title", heading));
    var genres = [];
    list.forEach(function (b) {
      var g = b.genre || "Other";
      if (genres.indexOf(g) === -1) genres.push(g);
    });
    genres.forEach(function (g) {
      addShelf(group, g, "h4", list.filter(function (b) { return (b.genre || "Other") === g; }));
    });
    bookList.appendChild(group);
  }

  if (bookList && books.length) {
    document.getElementById("bookshelf").hidden = false;
    // Each book goes on the first shelf it fits: reading, then recommended, then the rest.
    var readingGroup = el("div", "shelf-group");
    addShelf(readingGroup, "Currently reading", "h3", books.filter(function (b) { return b.reading; }));
    if (readingGroup.children.length) bookList.appendChild(readingGroup);
    addGenreGroup("Books I recommend", books.filter(function (b) { return !b.reading && b.recommended; }));
    addGenreGroup("Also on my shelf", books.filter(function (b) { return !b.reading && !b.recommended; }));
  }

  /* ---------- Learning page: poems, essays and videos I recommend ----------
     Rows of cards, like the bookshelf, from data/recommended.js. */

  var linkLists = document.getElementById("link-lists");

  // Finds the video's ID in a YouTube link, so the card can show its picture.
  function youTubeId(url) {
    var m = String(url || "").match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/)([\w-]{11})/);
    return m ? m[1] : "";
  }

  function pickCard(item, kind) {
    var card = el(item.url ? "a" : "article", "pick pick--" + kind);
    if (item.url) card.href = item.url;
    var top = el("div", "pick-top");
    var id = kind === "video" ? youTubeId(item.url) : "";
    if (id) {
      var img = el("img", "pick-thumb");
      img.src = "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg";
      img.alt = "";
      img.loading = "lazy";
      top.appendChild(img);
    }
    top.appendChild(el("span", "pick-badge", kind === "video" ? "▶" : kind === "poem" ? "❝" : "¶"));
    card.appendChild(top);
    var body = el("div", "pick-body");
    body.appendChild(el("h4", "pick-title", item.title));
    if (item.by) body.appendChild(el("p", "pick-by", item.by));
    if (item.why) body.appendChild(el("p", "pick-why", item.why));
    card.appendChild(body);
    return card;
  }

  function addLinkGroup(heading, kind, list) {
    if (!linkLists) return;
    document.getElementById("essays-videos").hidden = false;
    var group = el("div", "shelf-group");
    group.appendChild(el("h3", "shelf-group-title", heading));
    // While a list is empty, it shows a short "coming soon" note instead.
    if (!list.length) {
      group.appendChild(el("p", "picks-empty", "Coming soon."));
      linkLists.appendChild(group);
      return;
    }
    // Poems and essays are a simple list; videos are cards with their picture.
    if (kind !== "video") {
      var rows = el("div", "post-list pick-list");
      list.forEach(function (item) {
        var line = el(item.url ? "a" : "div", "post");
        if (item.url) line.href = item.url;
        line.appendChild(el("span", "post-title", item.title));
        if (item.by) line.appendChild(el("span", "post-date", item.by));
        if (item.why) line.appendChild(el("span", "post-why", item.why));
        rows.appendChild(line);
      });
      group.appendChild(rows);
      linkLists.appendChild(group);
      return;
    }
    var row = el("div", "picks");
    list.forEach(function (item) { row.appendChild(pickCard(item, kind)); });
    group.appendChild(row);
    linkLists.appendChild(group);
  }
  addLinkGroup("Poems", "poem", typeof RECOMMENDED_POEMS !== "undefined" ? RECOMMENDED_POEMS : []);
  addLinkGroup("Essays & articles", "essay", typeof RECOMMENDED_READING !== "undefined" ? RECOMMENDED_READING : []);
  addLinkGroup("Videos", "video", typeof RECOMMENDED_VIDEOS !== "undefined" ? RECOMMENDED_VIDEOS : []);

  /* ---------- Learning page: "Recommend something to me" (from data/site.js) ----------
     While RECOMMEND_EMAIL is "", the button keeps its LinkedIn link.
     Once it's set, the button opens an email with a short form already
     typed in, so people know what to send. */

  var recommendEmail = typeof RECOMMEND_EMAIL !== "undefined" ? String(RECOMMEND_EMAIL).trim() : "";
  var recommendBox = document.getElementById("recommend");
  if (recommendEmail && recommendBox) {
    var recommendBody =
      "Is it a book, essay or video?\n\n" +
      "Title:\n\n" +
      "By:\n\n" +
      "Link (if there is one):\n\n" +
      "Why you think I'd like it:\n\n" +
      "Your name:\n";
    recommendBox.querySelectorAll("[data-recommend-contact]").forEach(function (button) {
      button.href = "mailto:" + recommendEmail +
        "?subject=" + encodeURIComponent("A recommendation for you") +
        "&body=" + encodeURIComponent(recommendBody);
    });
    recommendBox.querySelectorAll("[data-recommend-email]").forEach(function (line) {
      line.textContent = "Or write to me at ";
      var link = el("a", "", recommendEmail);
      link.href = "mailto:" + recommendEmail;
      line.appendChild(link);
      line.hidden = false;
    });
    var recommendIntro = recommendBox.querySelector(".section-intro");
    if (recommendIntro) recommendIntro.textContent = "Come across a book, essay or video you think I'd like? Send it my way.";
  }

  /* ---------- Partner email (from data/site.js) ----------
     While PARTNER_EMAIL is "", the buttons keep their LinkedIn link. */

  var partnerEmail = typeof PARTNER_EMAIL !== "undefined" ? String(PARTNER_EMAIL).trim() : "";
  if (partnerEmail) {
    document.querySelectorAll("[data-partner-contact]").forEach(function (button) {
      button.href = "mailto:" + partnerEmail + "?subject=" + encodeURIComponent("Partnership");
    });
    document.querySelectorAll("[data-partner-email]").forEach(function (line) {
      line.textContent = "Or write to me at ";
      var link = el("a", "", partnerEmail);
      link.href = "mailto:" + partnerEmail;
      line.appendChild(link);
      line.hidden = false;
    });
  }

  /* ---------- Visitor stats (GoatCounter, from data/site.js) ----------
     Privacy-friendly: no cookies, nothing personal stored. Only runs on the
     live site (not when a file is double-clicked) and only once a code is set. */

  var statsCode = typeof GOATCOUNTER_CODE !== "undefined" ? String(GOATCOUNTER_CODE).trim() : "";
  if (statsCode && /^https?:$/.test(location.protocol) && location.hostname !== "localhost") {
    var counter = document.createElement("script");
    counter.async = true;
    counter.src = "https://gc.zgo.at/count.js";
    counter.setAttribute("data-goatcounter", "https://" + statsCode + ".goatcounter.com/count");
    document.body.appendChild(counter);
  }

  /* ---------- Links to other websites open in a new tab ----------
     Links between my own pages stay in the same tab. This also covers
     links added by the script (partner cards, Instagram posts, articles). */

  document.addEventListener("click", function (event) {
    var link = event.target.closest && event.target.closest("a[href]");
    if (!link) return;
    var isWeb = /^https?:\/\//i.test(link.getAttribute("href"));
    if (isWeb && link.hostname !== window.location.hostname) {
      link.target = "_blank";
      link.rel = "noopener";
    }
  });

  /* ---------- Footer year ---------- */

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
