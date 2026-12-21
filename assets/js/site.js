/* الموقع: حركة، أعمال، فورم. مش محتاج تعديل من هنا. */
(function () {
  "use strict";
  var LANG = document.documentElement.lang === "ar" ? "ar" : "en";
  var C = (typeof CONTENT !== "undefined") ? CONTENT : {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var BASE = document.documentElement.getAttribute("data-base") || "";
  var pick = function (v) { return v && typeof v === "object" ? (v[LANG] || v.ar || v.en || "") : (v || ""); };

  var T = {
    ar: {
      addProject: "هنا مكان المشروع الجاي",
      addHint: "ضيفي مشروعك من ملف content.js من غير ما تلمسي التصميم",
      photoHint: "ضعي صورة المشروع هنا",
      openProject: "افتح المشروع",
      sending: "جاري الإرسال...",
      sent: "وصلت رسالتك. هرد عليك في أقرب وقت.",
      failed: "الإرسال ماحصلش. ممكن تبعتيلي على الإيميل مباشرة:",
      handing: "بنجهّز رسالتك...",
      notActive: "الإرسال المباشر لسه مش متفعّل. فتحنالك بريدك برسالة جاهزة، اضغطي إرسال وهتوصلني.",
      required: "الخانة دي مطلوبة",
      badEmail: "اكتبي إيميل صحيح",
      shortMsg: "اكتبي رسالة أطول شوية"
    },
    en: {
      addProject: "Your next project goes here",
      addHint: "Add projects from content.js without touching the design",
      photoHint: "Drop your project image here",
      openProject: "Open project",
      sending: "Sending...",
      sent: "Your message is in. I will reply soon.",
      failed: "Sending did not work. You can email me directly:",
      handing: "Sending your message...",
      notActive: "Direct sending is not switched on yet. I opened your email app with the message ready, press send and it reaches me.",
      required: "This field is required",
      badEmail: "Enter a valid email",
      shortMsg: "Please write a little more"
    }
  }[LANG];

  /* ---------- apply editable content ---------- */
  function setText(el, val) { if (el && val) el.textContent = val; }
  $$("[data-edit]").forEach(function (el) {
    var key = el.getAttribute("data-edit");
    if (key === "email") { if (C.email) { el.textContent = C.email; if (el.tagName === "A") el.href = "mailto:" + C.email; } return; }
    var v = C;
    key.split(".").forEach(function (p) { v = (v == null) ? undefined : v[p]; });
    if (v && typeof v === "object") v = pick(v);
    if (v) el.textContent = v;
  });
  $$("[data-bio]").forEach(function (el) {
    var arr = (C.bio || {})[LANG] || (C.bio || {}).ar || [];
    var v = arr[Number(el.getAttribute("data-bio"))];
    if (v) el.textContent = v;
  });
  if (C.email) {
    $$('a[href^="mailto:"]').forEach(function (a) { a.href = "mailto:" + C.email; });
  }

  /* ---------- portrait ---------- */
  var portrait = $("[data-portrait]");
  if (portrait && C.photo) {
    portrait.innerHTML = '<img src="' + BASE + C.photo + '" alt="' + pick(C.name) + '" width="1000" height="1250" fetchpriority="high" decoding="async">';
  }

  var aboutFig = document.querySelector("[data-about-figure]");
  if (aboutFig && C.aboutPhoto) {
    aboutFig.innerHTML = '<img src="' + BASE + C.aboutPhoto + '" alt="' + (LANG === "ar" ? "من شغل " : "Work of ") + pick(C.name) + '" width="1600" height="900" loading="lazy" decoding="async">';
  }

  /* ---------- socials ---------- */
  var ICONS = {
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3h-2.4v11.2a2.6 2.6 0 11-2-2.5V9.2A5 5 0 1017 14V8.3a6 6 0 003.4 1V7a3.6 3.6 0 01-3.8-4z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.6 2.6 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 002.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 001.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 001.8-1.8C22 15.2 22 12 22 12s0-3.2-.4-4.8zM10 15.2V8.8L15.5 12 10 15.2z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.2c0-.9.3-1.5 1.6-1.5H17V4c-.3 0-1.3-.1-2.5-.1-2.4 0-4 1.4-4 4V10H8v3h2.5v8h3z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.9 8.5H4V20h2.9V8.5zM5.4 4a1.7 1.7 0 100 3.4 1.7 1.7 0 000-3.4zM20 13.6c0-3.1-1.6-4.5-3.8-4.5-1.7 0-2.5.9-2.9 1.6V8.5H10.4V20h2.9v-6.3c0-1.6.8-2.4 1.9-2.4 1 0 1.7.6 1.7 2.3V20H20v-6.4z"/></svg>',
    behance: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.2 11.4c.9-.4 1.4-1.1 1.4-2.2 0-2-1.5-2.7-3.3-2.7H2v11h4.5c2 0 3.7-1 3.7-3.2 0-1.4-.7-2.4-2-2.9zM4.4 8.5h1.8c.7 0 1.3.2 1.3 1s-.5 1.1-1.2 1.1H4.4V8.5zm2 6.9H4.4v-2.7h2c.9 0 1.5.4 1.5 1.3 0 1-.6 1.4-1.5 1.4zM18.4 9.2c-2.4 0-4 1.7-4 4.3 0 2.6 1.5 4.2 4.1 4.2 1.9 0 3.2-.9 3.6-2.5h-2c-.2.5-.7.8-1.5.8-1 0-1.6-.5-1.7-1.6h5.2c.2-2.9-1.2-5.2-3.7-5.2zm-1.5 3.6c.1-.9.7-1.5 1.5-1.5.9 0 1.4.6 1.4 1.5h-2.9zM15 6.6h4.6V8H15V6.6z"/></svg>',
    dribbble: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="8.5"/><path d="M5 8.5c4.5 1 9.5.6 12.8-1.4M4.2 14.6c3.6-1.4 8.4-1.4 11.6 2.6M9.5 4.2c3 3.4 5.2 8.4 5.6 13.4"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.9c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.8 1a9.5 9.5 0 015 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.4 4.8-4.6 5 .3.3.6 1 .6 2v3c0 .3.2.6.7.5A10 10 0 0012 2z"/></svg>',
    blog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 3.5h8.5L19 8v12.5H6z"/><path d="M14 3.5V8h5M9 12h7M9 15.5h7M9 19h4"/></svg>'
  };
  var allSocials = (C.socials || []).filter(function (s) { return s.url; });
  var seen = {};
  var socials = allSocials.filter(function (s) { if (seen[s.id]) return false; seen[s.id] = 1; return true; });
  function socialNode(s, cls) {
    var a = document.createElement("a");
    a.href = s.url; a.target = "_blank"; a.rel = "noopener";
    var name = pick(s.label) || s.id;
    a.className = cls; a.setAttribute("aria-label", name); a.title = name;
    a.innerHTML = (ICONS[s.id] || "");
    return a;
  }
  $$("[data-socials]").forEach(function (box) {
    socials.forEach(function (s) { box.appendChild(socialNode(s, "icon-btn")); });
  });
  $$("[data-socials-icons]").forEach(function (box) {
    socials.forEach(function (s) { box.appendChild(socialNode(s, "icon-btn")); });
  });
  $$("[data-socials-list]").forEach(function (box) {
    allSocials.forEach(function (s) {
      var a = document.createElement("a");
      var name = pick(s.label) || s.id;
      a.href = s.url; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("aria-label", name);
      a.innerHTML = (ICONS[s.id] || "") + "<span>" + name + "</span>";
      box.appendChild(a);
    });
  });

  /* ---------- accounts ---------- */
  var acctSection = $("#accounts");
  var acctGrid = $("#accountsGrid");
  if (acctSection && acctGrid) {
    var accounts = (C.accounts || []).filter(function (a) { return a && a.url; });
    if (accounts.length) {
      acctGrid.innerHTML = accounts.map(function (a) {
        var line = pick(a.line);
        return '<a class="acct" href="' + a.url + '" target="_blank" rel="noopener">' +
          '<span class="acct-top"><span class="acct-icon" aria-hidden="true">' + (ICONS[a.id] || "") + '</span>' +
          '<span class="acct-platform">' + esc(pick(a.platform)) + '</span></span>' +
          '<span class="acct-name">' + esc(pick(a.name)) + '</span>' +
          (a.handle ? '<span class="acct-handle" dir="ltr">' + esc(a.handle) + '</span>' : '') +
          (line ? '<span class="acct-line">' + esc(line) + '</span>' : '') +
          '<span class="acct-go">' + (LANG === "ar" ? "افتحي الحساب" : "Open account") + ' <span aria-hidden="true">↗</span></span>' +
          '</a>';
      }).join("");
      acctSection.hidden = false;
    } else {
      acctSection.hidden = true;
    }
  }

  /* ---------- whatsapp ---------- */
  var wa = $("#waBtn");
  if (wa && C.whatsapp) {
    var msg = encodeURIComponent(LANG === "ar" ? "مرحبا فرحة، وصلت لموقعك وحابة أتكلم معاكي عن مشروع." : "Hi Farha, I found your site and would like to talk about a project.");
    wa.href = "https://wa.me/" + String(C.whatsapp).replace(/[^0-9]/g, "") + "?text=" + msg;
    wa.hidden = false;
  }

  /* ---------- projects ---------- */
  var grid = $("#workGrid");
  var filters = $("#filters");
  var projects = (C.projects || []).map(function (p, i) {
    return {
      i: i,
      title: pick(p.title) || (LANG === "ar" ? "اسم المشروع" : "Project"),
      cat: pick(p.category) || (LANG === "ar" ? "مشروع" : "Project"),
      summary: pick(p.summary),
      body: pick(p.body),
      image: p.image || "",
      link: p.link || "",
      year: p.year || ""
    };
  });
  function cardHTML(p) {
    var media = p.image
      ? '<img src="' + BASE + p.image + '" alt="' + p.title + '" width="1000" height="750" loading="lazy" decoding="async">'
      : '<div class="ph"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><rect x="3" y="4.5" width="18" height="15" rx="3"/><path d="M3 15l5-4 4 3 3-2.5 6 4.5"/><circle cx="9" cy="9" r="1.4"/></svg><b>' + T.photoHint + '</b><small>' + p.cat + '</small></div>';
    return '<article class="card" data-cat="' + p.cat + '" data-index="' + p.i + '">' +
      '<button class="card-media" style="border:0;padding:0;width:100%;cursor:pointer" aria-label="' + T.openProject + ': ' + p.title + '">' + media + '</button>' +
      '<div class="card-body"><div><span class="cat">' + p.cat + '</span><h3>' + p.title + '</h3><p>' + p.summary + '</p></div>' +
      '<button class="card-open" aria-label="' + T.openProject + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div></article>';
  }
  function render(filter) {
    if (!grid) return;
    grid.innerHTML = projects.filter(function (p) { return filter === "all" || p.cat === filter; }).map(cardHTML).join("") +
      '<div class="card-add" data-edit="projects"><span><b>' + T.addProject + '</b><br>' + T.addHint + '</span><span aria-hidden="true">＋</span></div>';
  }
  if (filters) {
    var cats = [];
    projects.forEach(function (p) { if (cats.indexOf(p.cat) < 0) cats.push(p.cat); });
    cats.forEach(function (c) {
      var b = document.createElement("button");
      b.className = "chip"; b.setAttribute("aria-pressed", "false"); b.setAttribute("data-filter", c); b.textContent = c;
      filters.appendChild(b);
    });
    filters.addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      $$(".chip", filters).forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      b.setAttribute("aria-pressed", "true");
      render(b.getAttribute("data-filter"));
    });
  }
  render("all");

  /* ---------- writings ---------- */
  var wGrid = document.getElementById("writingGrid");
  var wSection = document.getElementById("writings");
  var wFilters = document.getElementById("wFilters");
  var writings = (C.writings || []).filter(function (w) { return w && (w.url || pick(w.text) || (w.items && w.items.length)); });
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function wKind(w) { return w.kind ? pick(w.kind) : ""; }
  function wCard(w, idx) {
    var title = pick(w.title);
    var brand = w.brand ? pick(w.brand) : "";
    var series = w.series ? pick(w.series) : "";
    var date = w.date ? pick(w.date) : "";
    var kind = wKind(w);
    var items = (w.items || []).filter(function (it) { return it && (pick(it.text) || it.image); });
    var excerpt = pick(w.excerpt) || (pick(w.text) || "").slice(0, 180) + "…";
    var more = LANG === "ar" ? "المشروع" : "View project";
    var readMore = LANG === "ar" ? "اقرأ النص كامل" : "Read the full text";
    var full = pick(w.text) || excerpt;
    var cover = w.image || (items[0] && items[0].image) || "";
    var media = cover
      ? '<figure class="w-media' + (w.fit === "contain" ? " is-contain" : "") + '">' +
        '<img src="' + BASE + cover + '" alt="' + esc(title) + '" loading="lazy" decoding="async">' +
        (items.length > 1 ? '<span class="w-count">' + (LANG === "ar" ? items.length + " تصميمات" : items.length + " designs") + '</span>' : '') +
        '</figure>'
      : "";
    var meta = (kind ? '<span class="w-kind">' + kind + '</span>' : '') +
               (series ? '<span class="w-brand">' + series + '</span>' : '') +
               (!series && brand ? '<span class="w-brand">' + brand + '</span>' : '');
    var sub = (series && brand ? '<span class="w-brand">' + brand + '</span>' : '') ||
              (date ? '<span class="w-brand">' + date + '</span>' : '');
    var hasText = !!(pick(w.text) || items.length);
    return '<article class="writing' + (media ? ' has-media' : '') + '" data-reveal>' + media +
      '<div class="w-body">' +
      (meta ? '<div class="w-meta">' + meta + '</div>' : '') +
      '<h3>' + title + '</h3>' +
      (sub ? '<span class="w-date">' + sub + '</span>' : '') +
      '<p>' + excerpt + '</p>' +
      '<div class="w-more">' +
      (hasText ? '<button class="link-arrow" data-wi="' + idx + '">' + readMore + '</button>' : '') +
      (w.url ? ' <a class="link-arrow" href="' + w.url + '" target="_blank" rel="noopener" style="margin-inline-start:1.2rem;opacity:.75">' +
        (pick(w.text) || items.length ? more : (LANG === "ar" ? "اقرأ المقال" : "Read the article")) +
        ' <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>' : '') +
      '</div>' +
      '<span class="w-full" hidden>' + full.replace(/</g, "&lt;") + '</span>' +
      '</div></article>';
  }
  function renderWritings(filter) {
    if (!wGrid) return;
    var list = writings.map(function (w, i) { return { w: w, i: i }; }).filter(function (o) {
      return filter === "all" || wKind(o.w) === filter;
    });
    wGrid.innerHTML = list.map(function (o) { return wCard(o.w, o.i); }).join("");
    observeReveals();
  }
  if (wGrid && wSection) {
    if (!writings.length) {
      wSection.hidden = true;
    } else {
      wSection.hidden = false;
      var kinds = [];
      writings.forEach(function (w) { var k = wKind(w); if (k && kinds.indexOf(k) < 0) kinds.push(k); });
      if (wFilters && kinds.length > 1) {
        var allLabel = LANG === "ar" ? "الكل" : "All";
        wFilters.innerHTML = [allLabel].concat(kinds).map(function (k, i) {
          return '<button class="chip" data-wfilter="' + (i === 0 ? "all" : k) + '" aria-pressed="' + (i === 0 ? "true" : "false") + '">' + k + '</button>';
        }).join("");
        wFilters.addEventListener("click", function (e) {
          var b = e.target.closest("[data-wfilter]"); if (!b) return;
          [].forEach.call(wFilters.querySelectorAll("[data-wfilter]"), function (x) { x.setAttribute("aria-pressed", "false"); });
          b.setAttribute("aria-pressed", "true");
          renderWritings(b.getAttribute("data-wfilter"));
        });
      } else if (wFilters) {
        wFilters.hidden = true;
      }
      renderWritings("all");
    }
  }

  if (wGrid) wGrid.addEventListener("click", function (e) {
    var b = e.target.closest("[data-wi]"); if (!b || !modal) return;
    var w = writings[Number(b.getAttribute("data-wi"))]; if (!w) return;
    var items = (w.items || []).filter(function (it) { return it && (pick(it.text) || it.image); });
    $("#modalCat").textContent = [wKind(w), w.series ? pick(w.series) : "", w.date ? pick(w.date) : "", w.brand ? pick(w.brand) : ""].filter(Boolean).join(" · ");
    $("#modalTitle").textContent = pick(w.title);
    $("#modalMedia").innerHTML = "";
    $("#modalMedia").style.display = "none";
    if (items.length) {
      var html = pick(w.text) ? '<p class="m-lead">' + esc(pick(w.text)) + '</p>' : "";
      items.forEach(function (it) {
        html += '<figure class="m-item">' +
          (it.image ? '<img src="' + BASE + it.image + '" alt="" loading="lazy">' : '') +
          '<figcaption>' + (it.date ? '<span class="w-brand">' + esc(pick(it.date)) + '</span>' : '') +
          (pick(it.text) ? '<p>' + esc(pick(it.text)) + '</p>' : '') + '</figcaption></figure>';
      });
      $("#modalBody").innerHTML = html;
      $("#modalBody").style.whiteSpace = "normal";
    } else {
      $("#modalBody").textContent = pick(w.text) || pick(w.excerpt);
      $("#modalBody").style.whiteSpace = "pre-line";
    }
    var lnk = $("#modalLink");
    if (w.url) { lnk.href = w.url; lnk.hidden = false; lnk.textContent = LANG === "ar" ? "المشروع" : "View project"; } else { lnk.hidden = true; }
    modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("#modalClose").focus();
  });

  /* ---------- blog ---------- */
  var bGrid = document.getElementById("blogGrid");
  var bSection = document.getElementById("blog");
  var posts = (C.blog || []).filter(function (p) { return p && pick(p.title) && p.url; });
  if (bGrid && bSection) {
    if (!posts.length) {
      bSection.hidden = true;
    } else {
      bSection.hidden = false;
      bGrid.innerHTML = posts.map(function (p) {
        var series = p.series ? pick(p.series) : "";
        return '<a class="blog-item" href="' + p.url + '" target="_blank" rel="noopener" data-reveal>' +
          '<span class="blog-meta">' +
            (series ? '<span class="blog-series">' + series + '</span>' : '') +
            (p.date ? '<span class="blog-date">' + pick(p.date) + '</span>' : '') +
          '</span>' +
          '<h3>' + pick(p.title) + '</h3>' +
          (p.excerpt ? '<p>' + pick(p.excerpt) + '</p>' : '') +
          '<span class="blog-go">' + (LANG === "ar" ? "اقرأ المقال" : "Read the article") +
            ' <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>' +
          '</a>';
      }).join("");
      observeReveals();
    }
  }

  /* ---------- testimonials ---------- */
  var tGrid = document.getElementById("testimonialGrid");
  var tSection = document.getElementById("testimonials");
  var testis = (C.testimonials || []).filter(function (t) { return t && (pick(t.text) || ""); });
  if (tGrid && tSection) {
    if (!testis.length) {
      tSection.hidden = true;
    } else {
      tSection.hidden = false;
      tGrid.innerHTML = testis.map(function (t) {
        var name = pick(t.name) || "";
        var initial = name.trim().charAt(0) || "•";
        var role = t.role ? pick(t.role) : "";
        return '<figure class="testi" data-reveal>' +
          '<blockquote>' + (pick(t.text) || "").replace(/</g, "&lt;") + '</blockquote>' +
          '<figcaption><span class="avatar" aria-hidden="true">' + initial + '</span>' +
          '<span><b>' + name + '</b>' + (role ? '<small>' + role + '</small>' : '') + '</span></figcaption>' +
          '</figure>';
      }).join("");
      observeReveals();
    }
  }

  /* ---------- achievements ---------- */
  var aGrid = document.getElementById("achievementGrid");
  var aSection = document.getElementById("achievements");
  var achs = (C.achievements || []).filter(function (a) { return a && pick(a.title); });
  if (aGrid && aSection) {
    if (!achs.length) {
      aSection.hidden = true;
    } else {
      aSection.hidden = false;
      aGrid.innerHTML = achs.map(function (a) {
        var media = a.image
          ? '<figure class="ach-media"><img src="' + BASE + a.image + '" alt="" loading="lazy" decoding="async"></figure>'
          : "";
        var meta = (a.kind ? '<span class="ach-kind">' + pick(a.kind) + '</span>' : '') +
                   (a.year ? '<span class="ach-year">' + pick(a.year) + '</span>' : '');
        return '<article class="ach' + (media ? ' has-media' : '') + '" data-reveal>' + media +
          '<div class="ach-body">' +
          (meta ? '<div class="ach-meta">' + meta + '</div>' : '') +
          (a.org ? '<span class="ach-org">' + pick(a.org) + '</span>' : '') +
          '<h3>' + pick(a.title) + '</h3>' +
          (a.note ? '<p>' + pick(a.note) + '</p>' : '') +
          '</div></article>';
      }).join("");
      observeReveals();
    }
  }

  /* ---------- modal ---------- */
  var modal = $("#projectModal");
  function openModal(i) {
    var p = projects[i]; if (!modal || !p) return;
    $("#modalCat").textContent = p.cat + (p.year ? " · " + p.year : "");
    $("#modalTitle").textContent = p.title;
    $("#modalBody").textContent = p.body || p.summary;
    $("#modalMedia").style.display = "";
    $("#modalBody").style.whiteSpace = "";
    $("#modalMedia").innerHTML = p.image ? '<img src="' + BASE + p.image + '" alt="' + p.title + '">' : '<span class="ph">' + T.photoHint + '</span>';
    var lnk = $("#modalLink");
    if (p.link) { lnk.href = p.link; lnk.hidden = false; } else { lnk.hidden = true; }
    modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $("#modalClose").focus();
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open"); modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }
  if (grid) grid.addEventListener("click", function (e) {
    var el = e.target.closest("[data-index]");
    if (el) openModal(Number(el.getAttribute("data-index")));
  });
  if (modal) {
    $("#modalClose").addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
  }

  /* ---------- contact form ---------- */
  var form = $("#contactForm");
  if (form) {
    var status = $("#formStatus");
    var btn = $("#submitBtn");
    var label = btn ? btn.querySelector("span") : null;
    var btnText = label ? label.textContent : "";
    function fieldOf(input) { return input.closest(".field"); }
    function err(input, msg) {
      var f = fieldOf(input); if (!f) return;
      f.classList.toggle("has-error", !!msg);
      var e = f.querySelector(".err"); if (e) e.textContent = msg || "";
    }
    function mailtoFallback(subject, message, name, email) {
      return "mailto:" + (C.email || "") + "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(message + "\n\n" + name + "\n" + email);
    }
    function showError(extra, link) {
      if (!status) return;
      status.className = "form-status is-err";
      status.innerHTML = "";
      status.appendChild(document.createTextNode(extra + " "));
      var a = document.createElement("a");
      a.href = link; a.style.textDecoration = "underline"; a.style.fontWeight = "500";
      a.textContent = LANG === "ar" ? "ابعتها من بريدك" : "send it from your email";
      status.appendChild(a);
    }
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var name = form.name, email = form.email, subject = form.subject, message = form.message;
      var ok = true;
      [name, subject, message].forEach(function (i) {
        if (!i.value.trim()) { err(i, T.required); ok = false; } else err(i, "");
      });
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) { err(email, T.badEmail); ok = false; } else err(email, "");
      if (message.value.trim().length < 10) { err(message, T.shortMsg); ok = false; }
      if (!ok) { var bad = form.querySelector(".has-error input,.has-error textarea"); if (bad) bad.focus(); return; }

      var link = mailtoFallback(subject.value.trim(), message.value.trim(), name.value.trim(), email.value.trim());
      var key = (C.formKey || "").trim();

      if (key && key !== "WEB3FORMS_KEY_HERE") {
        if (btn) btn.disabled = true;
        if (label) label.textContent = T.sending;
        if (status) { status.className = "form-status"; status.textContent = ""; }
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: key,
            name: name.value.trim(),
            email: email.value.trim(),
            replyto: email.value.trim(),
            subject: (LANG === "ar" ? "رسالة من موقع فرحة: " : "Message from the portfolio: ") + subject.value.trim(),
            from_name: (LANG === "ar" ? "موقع فرحة مؤمن" : "Farha Amin site"),
            message: message.value.trim()
          })
        }).then(function (r) { return r.json(); }).then(function (data) {
          if (data && (data.success === true || data.success === "true")) {
            if (status) { status.className = "form-status is-ok"; status.textContent = T.sent; }
            form.reset();
          } else {
            showError(T.failed, link);
          }
        }).catch(function () {
          showError(T.failed, link);
        }).then(function () {
          if (btn) btn.disabled = false;
          if (label) label.textContent = btnText;
        });
        return;
      }

      /* no Web3Forms key yet: never pretend it sent. Show the truth and
         open the visitor's mail app with the message ready to send. */
      if (status) {
        status.className = "form-status is-err";
        status.textContent = T.notActive;
      }
      window.setTimeout(function () { window.location.href = link; }, 400);
    });
    $$("input,textarea", form).forEach(function (i) {
      i.addEventListener("input", function () {
        var f = fieldOf(i);
        if (f && f.classList.contains("has-error")) err(i, "");
      });
    });
  }

  /* ---------- chrome: nav, menu, progress, reveal ---------- */
  var head = $(".site-head"), prog = $(".progress i");
  function onScroll() {
    var y = window.scrollY || 0;
    if (head) head.classList.toggle("is-stuck", y > 12);
    if (prog) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      prog.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  var burger = $("#burger");
  if (burger) burger.addEventListener("click", function () {
    var open = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
    $$("#mobileMenu a").forEach(function (a, i) { a.style.transitionDelay = (0.05 + i * 0.05) + "s"; });
  });
  $$("#mobileMenu a").forEach(function (a) {
    a.addEventListener("click", function () {
      document.body.classList.remove("menu-open");
      if (burger) burger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }) : null;
  function observeReveals() {
    $$("[data-reveal]").forEach(function (el) { if (io) io.observe(el); else el.classList.add("in"); });
  }
  $$(".section .h2, .about-body p, .strengths, .about-figure, .svc, .contact-direct a, .form, .social-band h2").forEach(function (el, i) {
    if (!el.hasAttribute("data-reveal")) { el.setAttribute("data-reveal", ""); el.style.transitionDelay = ((i % 4) * 0.06) + "s"; }
  });
  observeReveals();

  /* ---------- cursor ---------- */
  var fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
  if (fine) {
    var dot = document.createElement("div"); dot.className = "cursor";
    var ring = document.createElement("div"); ring.className = "cursor-ring";
    document.body.append(dot, ring);
    document.body.classList.add("cursor-on");
    var cx = window.innerWidth / 2, cy = window.innerHeight / 2, rx = cx, ry = cy;
    window.addEventListener("mousemove", function (e) {
      cx = e.clientX; cy = e.clientY;
      dot.style.transform = "translate(" + (cx - 3.5) + "px," + (cy - 3.5) + "px)";
    });
    (function loop() {
      rx += (cx - rx) * 0.16; ry += (cy - ry) * 0.16;
      ring.style.transform = "translate(" + (rx - 17) + "px," + (ry - 17) + "px)";
      requestAnimationFrame(loop);
    })();
    $$("a,button,.card,.svc").forEach(function (el) {
      el.addEventListener("mouseenter", function () { document.body.classList.add("cursor-grow"); });
      el.addEventListener("mouseleave", function () { document.body.classList.remove("cursor-grow"); });
    });
  }

  /* ---------- misc ---------- */
  var y = $("#year"); if (y) y.textContent = new Date().getFullYear();
  if (/[?&]edit=1/.test(location.search)) document.body.classList.add("edit");
})();
