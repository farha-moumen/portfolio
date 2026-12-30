/* ============================================================
   Farha Amin — site behaviour
   كل النصوص والبيانات من content.js. الملف ده للحركة والعرض.
   ============================================================ */
(function () {
  "use strict";

  var LANG = document.documentElement.lang === "ar" ? "ar" : "en";
  var C = (typeof CONTENT !== "undefined") ? CONTENT : {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var pick = function (v) { return v && typeof v === "object" ? (v[LANG] || v.ar || v.en || "") : (v || ""); };
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  };
  var isAr = LANG === "ar";
  /* صور content.js مكتوبة بمسار من جذر الموقع؛ صفحة /en/ محتاجة ../ قبلها */
  var ROOT = /\/en(\/(index\.html)?)?$/.test(location.pathname) ? "../" : "";
  var imgPath = function (src) {
    src = String(src == null ? "" : src);
    if (!src || /^(https?:|data:|\/)/.test(src)) return src;
    return ROOT + src.replace(/^\.\//, "");
  };

  var ICONS = {
    pen: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 20h4L19 9a2.5 2.5 0 10-3.5-3.5L4 16.5z"/><path d="M14.5 6.5L17.5 9.5"/></svg>',
    quote: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 7H5.5A1.5 1.5 0 004 8.5V12h5V8.5"/><path d="M9 12c0 3-1.5 4.5-4 5"/><path d="M20 7h-3.5A1.5 1.5 0 0015 8.5V12h5V8.5"/><path d="M20 12c0 3-1.5 4.5-4 5"/></svg>',
    palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3a9 9 0 100 18h1.5a2 2 0 002-2 2 2 0 012-2H19a2 2 0 002-2 9 9 0 00-9-12z"/><circle cx="8" cy="10" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="7.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="16" cy="10" r="1.2" fill="currentColor" stroke="none"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 4.5h9a3 3 0 013 3V20H8a3 3 0 01-3-3z"/><path d="M5 17a3 3 0 013-3h9"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 4l2.3 5 5.2.6-3.9 3.5 1.1 5.2L12 15.8 7.3 18.3l1.1-5.2L4.5 9.6 9.7 9z"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c0-3 2.5-4.8 5.5-4.8s5.5 1.8 5.5 4.8"/><path d="M16 5.4a3 3 0 010 5.6M17.5 14.6c2 .6 3 2.2 3 4.4"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3v5M12 16v5M4.5 12h5M14.5 12h5M6.7 6.7l3 3M14.3 14.3l3 3M17.3 6.7l-3 3M9.7 14.3l-3 3"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3h-2.4v11.2a2.6 2.6 0 11-2-2.5V9.2A5 5 0 1017 14V8.3a6 6 0 003.4 1V7a3.6 3.6 0 01-3.8-4z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.6 7.2a2.6 2.6 0 00-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 002.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 001.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 001.8-1.8C22 15.2 22 12 22 12s0-3.2-.4-4.8zM10 15.2V8.8L15.5 12 10 15.2z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1" fill="currentColor" stroke="none"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.2c0-.9.3-1.5 1.6-1.5H17V4c-.3 0-1.3-.1-2.5-.1-2.4 0-4 1.4-4 4V10H8v3h2.5v8h3z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6.9 8.5H4V20h2.9V8.5zM5.4 4a1.7 1.7 0 100 3.4 1.7 1.7 0 000-3.4zM20 13.6c0-3.1-1.6-4.5-3.8-4.5-1.7 0-2.5.9-2.9 1.6V8.5H10.4V20h2.9v-6.3c0-1.6.8-2.4 1.9-2.4 1 0 1.7.6 1.7 2.3V20H20v-6.4z"/></svg>',
    behance: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.2 11.4c.9-.4 1.4-1.1 1.4-2.2 0-2-1.5-2.7-3.3-2.7H2v11h4.5c2 0 3.7-1 3.7-3.2 0-1.4-.7-2.4-2-2.9zM4.4 8.5h1.8c.7 0 1.3.2 1.3 1s-.5 1.1-1.2 1.1H4.4V8.5zm2 6.9H4.4v-2.7h2c.9 0 1.5.4 1.5 1.3 0 1-.6 1.4-1.5 1.4zM18.4 9.2c-2.4 0-4 1.7-4 4.3 0 2.6 1.5 4.2 4.1 4.2 1.9 0 3.2-.9 3.6-2.5h-2c-.2.5-.7.8-1.5.8-1 0-1.6-.5-1.7-1.6h5.2c.2-2.9-1.2-5.2-3.7-5.2zm-1.5 3.6c.1-.9.7-1.5 1.5-1.5.9 0 1.4.6 1.4 1.5h-2.9zM15 6.6h4.6V8H15V6.6z"/></svg>',
    blog: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 3.5h8.5L19 8v12.5H6z"/><path d="M14 3.5V8h5M9 12h7M9 15.5h7M9 19h4"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.4 3.6 5.3 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.3-3.6-8.5S9.6 5.9 12 3.5z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 2a8 8 0 016.9 12.1l-.3.5.7 2.6-2.7-.7-.5.3A8 8 0 1112 4zm-3.3 4c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.7 2.8 4.2 3.7 2 .8 2.4.6 2.9.6.5 0 1.6-.6 1.8-1.3.2-.6.2-1.2.2-1.3-.1-.1-.3-.2-.6-.3l-1.6-.8c-.2-.1-.4-.1-.6.1l-.7.9c-.1.2-.3.2-.5.1a6.6 6.6 0 01-1.9-1.2 7.2 7.2 0 01-1.3-1.7c-.1-.2 0-.3.1-.4l.5-.6c.1-.2.1-.3 0-.5l-.7-1.7c-.2-.4-.3-.4-.5-.4z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="M3.8 6.8L12 13l8.2-6.2"/></svg>'
  };

  /* ---------- static text ---------- */
  var T = isAr ? {
    all: "الكل", read: "اقرأ النص كامل", less: "اقفل النص", open: "افتح التفاصيل", visit: "افتح",
    moreWritings: "شوف المزيد من الكتابات",
    more: "تفاصيل الخدمة", send: "ابعت الرسالة", sending: "بيتبعت…",
    required: "الخانة دي مطلوبة", email: "اكتبي إيميل صح", okMsg: "وصلت الرسالة. هرد عليك في أقرب وقت.",
    errMsg: "الرسالة مابعتتش. جربي تاني، أو ابعتيها من بريدك من اللينك اللي تحت.",
    fallback: "لو الفورم ماشتغلش، ابعتيلي على", readArticle: "اقرأ المقال", viewProject: "المشروع على بيهانس"
  } : {
    all: "All", read: "Read the full text", less: "Close", open: "View details", visit: "Open",
    moreWritings: "Show more writing",
    more: "Service details", send: "Send message", sending: "Sending…",
    required: "This field is required", email: "Enter a valid email", okMsg: "Your message went through. I'll reply soon.",
    errMsg: "The message did not send. Try again, or email me from the link below.",
    fallback: "If the form fails, email me at", readArticle: "Read the article", viewProject: "Project on Behance"
  };

  /* ---------- header, menu, nav ---------- */
  var menu = $("#menu"), burger = $("#burger");
  if (burger && menu) {
    burger.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
    $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { menu.classList.remove("is-open"); }); });
  }
  var navLinks = $$(".nav a");
  var sections = navLinks.map(function (a) { return $(a.getAttribute("href")); }).filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { navObs.observe(s); });
  }

  /* ---------- reveal ---------- */
  var rev = null;
  if ("IntersectionObserver" in window) {
    rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); rev.unobserve(e.target); } });
    }, { threshold: .08, rootMargin: "0px 0px -5% 0px" });
  }
  function watchReveal(root) {
    $$("[data-reveal]", root || document).forEach(function (el) {
      if (el.classList.contains("is-in")) return;
      if (rev) rev.observe(el); else el.classList.add("is-in");
    });
  }
  watchReveal(document);

  /* ---------- basics ---------- */
  $$("[data-edit]").forEach(function (el) {
    var key = el.getAttribute("data-edit");
    var v = C;
    key.split(".").forEach(function (p) { v = (v == null) ? undefined : v[p]; });
    var val = pick(v);
    if (val) el.textContent = val;
  });
  $$('a[href^="mailto:"]').forEach(function (a) { if (C.email) a.href = "mailto:" + C.email; });
  var yr = $("#year"); if (yr) yr.textContent = new Date().getFullYear();

  /* ---------- socials ---------- */
  function socialBtn(s, cls) {
    var a = document.createElement("a");
    a.href = s.url; a.target = "_blank"; a.rel = "noopener";
    a.className = cls || "icon-btn";
    var name = pick(s.label) || s.id;
    a.setAttribute("aria-label", name); a.title = name;
    a.innerHTML = ICONS[s.id] || ICONS.globe;
    return a;
  }
  var socialList = (C.socials || []).filter(function (s) { return s.url; });
  var seenId = {};
  var primary = socialList.filter(function (s) { if (seenId[s.id]) return false; seenId[s.id] = 1; return true; });
  $$("[data-socials]").forEach(function (box) { primary.forEach(function (s) { box.appendChild(socialBtn(s)); }); });

  /* ---------- services ---------- */
  var svcGrid = $("#servicesGrid");
  if (svcGrid) {
    var services = (C.services || []).filter(function (s) { return s && pick(s.title); });
    svcGrid.innerHTML = services.map(function (s) {
      return '<a class="svc" href="' + esc(s.href || "#contact") + '" data-reveal>' +
        '<span class="svc__icon">' + (ICONS[s.icon] || ICONS.spark) + '</span>' +
        '<h3>' + esc(pick(s.title)) + '</h3>' +
        '<p>' + esc(pick(s.detail) || pick(s.short)) + '</p>' +
        '<span class="svc__more">' + T.more + ' <span aria-hidden="true">↗</span></span>' +
        '</a>';
    }).join("");
    watchReveal(svcGrid);
  }

  /* ---------- work / portfolio ---------- */
  var workGrid = $("#workGrid"), workFilters = $("#filters");
  var projects = (C.projects || []).map(function (p, i) { return Object.assign({ _i: i }, p); });
  function projectCard(p) {
    var hasImg = !!p.image;
    var media = hasImg
      ? '<img src="' + esc(imgPath(p.image)) + '" alt="' + esc(pick(p.title)) + '" loading="lazy" decoding="async">'
      : '<span class="card__ph"><strong>' + esc(pick(p.title)) + '</strong><small>' + (isAr ? "صورة المشروع هتتحط هنا" : "Project image goes here") + '</small></span>';
    return '<article class="card' + (hasImg ? "" : " card--contain") + (p.fit === "cover" ? " card--cover" : "") + '" data-reveal data-i="' + p._i + '">' +
      '<div class="card__media" data-open="' + p._i + '" role="button" tabindex="0" aria-label="' + esc(pick(p.title)) + '">' +
        media + '<span class="card__cat">' + esc(pick(p.category)) + '</span>' +
      '</div>' +
      '<div class="card__body"><h3>' + esc(pick(p.title)) + '</h3>' +
        '<p>' + esc(pick(p.summary)) + '</p>' +
        '<span class="card__go">' + T.open + ' <span aria-hidden="true">↗</span></span>' +
      '</div></article>';
  }
  function renderWork(filter) {
    if (!workGrid) return;
    var list = projects.filter(function (p) { return filter === "all" || pick(p.category) === filter; });
    workGrid.innerHTML = list.map(projectCard).join("");
    var fc = $("#fCount");
    if (fc) { fc.textContent = list.length + (isAr ? " تصميم" : (list.length === 1 ? " design" : " designs")); }
  }
  if (workGrid) {
    renderWork("all");
    watchReveal(workGrid);
    var cats = [];
    projects.forEach(function (p) { var c = pick(p.category); if (c && cats.indexOf(c) < 0) cats.push(c); });
    if (workFilters && cats.length > 1) {
      workFilters.innerHTML = '<button class="chip" aria-pressed="true" data-filter="all">' + T.all + '</button>' +
        cats.map(function (c) { return '<button class="chip" aria-pressed="false" data-filter="' + esc(c) + '">' + esc(c) + '</button>'; }).join("");
      workFilters.addEventListener("click", function (e) {
        var b = e.target.closest("[data-filter]"); if (!b) return;
        $$(".chip", workFilters).forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        renderWork(b.getAttribute("data-filter"));
        revealAll(workGrid); watchReveal(workGrid);
      });
    } else if (workFilters) { workFilters.hidden = true; }
  }
  function revealAll(root) {
    $$("[data-reveal]", root).forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- modal ---------- */
  var modal = $("#modal");
  function openProject(i) {
    var p = projects[i]; if (!p || !modal) return;
    var img = p.image ? '<div class="modal__media"><img src="' + esc(imgPath(p.image)) + '" alt="' + esc(pick(p.title)) + '" decoding="async"></div>' : "";
    var body = pick(p.body);
    modal.innerHTML = '<div class="modal__box" role="dialog" aria-modal="true" aria-label="' + esc(pick(p.title)) + '">' +
      '<button class="modal__close" aria-label="close">×</button>' + img +
      '<div class="modal__body"><span class="card__cat" style="position:static;align-self:start">' + esc(pick(p.category)) + '</span>' +
      '<h3>' + esc(pick(p.title)) + '</h3>' +
      '<p>' + esc(body || pick(p.summary)) + '</p>' +
      (p.link ? '<a class="modal__link" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + T.viewProject + '</a>' : "") +
      '</div></div>';
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeModal() { if (!modal) return; modal.classList.remove("is-open"); document.body.style.overflow = ""; }
  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal || e.target.closest(".modal__close")) closeModal();
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });
  }
  if (workGrid) {
    workGrid.addEventListener("click", function (e) {
      var t = e.target.closest("[data-open]"); if (t) openProject(+t.getAttribute("data-open"));
    });
    workGrid.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var t = e.target.closest("[data-open]"); if (t) { e.preventDefault(); openProject(+t.getAttribute("data-open")); }
    });
  }

  /* ---------- writings ---------- */
  var writeGrid = $("#writingsGrid"), writeFilters = $("#wFilters");
  var writings = (C.writings || []).filter(function (w) { return w && (pick(w.title) || pick(w.text)); });
  var WRITE_STEP = 12, writeShown = WRITE_STEP, writeFilter = "all", writeList = [], wMore = null;
  function writeCard(w, idx) {
    var text = pick(w.text) || pick(w.excerpt) || "";
    var head = pick(w.title) || "";
    if (head && text.indexOf(head) === 0) {
      var rest = text.slice(head.length).replace(/^[\s"“”'«».،:·\-]+/, "");
      if (rest.trim().length > 0) { text = rest; }
    }
    /* كارت الكتابة نص بس: مفيش أي تصميم أو صورة في قسم كتاباتي */
    return '<article class="write" data-reveal data-w="' + idx + '">' +
      '<div class="write__body"><div class="write__meta">' +
        (pick(w.kind) ? '<span class="write__kind">' + esc(pick(w.kind)) + '</span>' : "") +
        (pick(w.brand) ? '<span>' + esc(pick(w.brand)) + '</span>' : "") +
        (pick(w.date) ? '<span>' + esc(pick(w.date)) + '</span>' : "") +
      '</div>' +
      '<h3>' + esc(pick(w.title)) + '</h3>' +
      '<p class="write__text">' + esc(text) + '</p>' +
      '<button class="write__more" type="button">' + T.read + ' <span aria-hidden="true">＋</span></button>' +
      '</div></article>';
  }
  function updateWriteMore() {
    if (!wMore) return;
    var left = writeList.length - writeShown;
    if (left <= 0) { wMore.hidden = true; return; }
    wMore.hidden = false;
    wMore.textContent = T.moreWritings;
  }
  function renderWritings(filter, keepShown) {
    if (!writeGrid) return;
    writeFilter = filter;
    if (!keepShown) { writeShown = WRITE_STEP; }
    writeList = writings.map(function (w, i) { return { w: w, i: i }; })
      .filter(function (o) { return filter === "all" || pick(o.w.kind) === filter; });
    writeGrid.innerHTML = writeList.slice(0, writeShown).map(function (o) { return writeCard(o.w, o.i); }).join("");
    var wc = $("#wCount");
    if (wc) {
      var shown = Math.min(writeShown, writeList.length);
      var total = writeList.length;
      wc.textContent = (shown < total)
        ? (shown + (isAr ? " من " : " of ") + total + (isAr ? " نص" : (total === 1 ? " piece" : " pieces")))
        : (total + (isAr ? " نص" : (total === 1 ? " piece" : " pieces")));
    }
    updateWriteMore();
  }
  if (writeGrid) {
    var wMoreWrap = document.createElement("div");
    wMoreWrap.className = "write-load";
    wMoreWrap.innerHTML = '<button class="btn btn--ghost" type="button" hidden></button>';
    writeGrid.parentNode.insertBefore(wMoreWrap, writeGrid.nextSibling);
    wMore = wMoreWrap.querySelector("button");
    wMore.addEventListener("click", function () {
      writeShown += WRITE_STEP;
      renderWritings(writeFilter, true);
      revealAll(writeGrid); watchReveal(writeGrid);
    });
    renderWritings("all");
    watchReveal(writeGrid);
    var kinds = [];
    writings.forEach(function (w) { var k = pick(w.kind); if (k && kinds.indexOf(k) < 0) kinds.push(k); });
    if (writeFilters && kinds.length > 1) {
      writeFilters.innerHTML = '<button class="chip" aria-pressed="true" data-wfilter="all">' + T.all + '</button>' +
        kinds.map(function (k) { return '<button class="chip" aria-pressed="false" data-wfilter="' + esc(k) + '">' + esc(k) + '</button>'; }).join("");
      writeFilters.addEventListener("click", function (e) {
        var b = e.target.closest("[data-wfilter]"); if (!b) return;
        $$(".chip", writeFilters).forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        renderWritings(b.getAttribute("data-wfilter"));
        revealAll(writeGrid); watchReveal(writeGrid);
      });
    } else if (writeFilters) { writeFilters.hidden = true; }
    writeGrid.addEventListener("click", function (e) {
      var b = e.target.closest(".write__more"); if (!b) return;
      var card = b.closest(".write"); var open = card.classList.toggle("is-open");
      b.innerHTML = (open ? T.less : T.read) + ' <span aria-hidden="true">' + (open ? "−" : "＋") + '</span>';
    });
  }

  /* ---------- blog ---------- */
  var blogList = $("#blogList");
  var posts = (C.blog || []).filter(function (p) { return p && pick(p.title) && p.url; });
  if (blogList) {
    if (!posts.length) { var bs = $("#blog"); if (bs) bs.hidden = true; }
    else {
      blogList.innerHTML = posts.map(function (p) {
        return '<a class="blog-item" href="' + esc(p.url) + '" target="_blank" rel="noopener" data-reveal>' +
          '<span class="blog-item__meta">' +
            (pick(p.series) ? '<span class="blog-item__series">' + esc(pick(p.series)) + '</span>' : "") +
            (pick(p.date) ? '<span>' + esc(pick(p.date)) + '</span>' : "") +
          '</span>' +
          '<h3>' + esc(pick(p.title)) + '</h3>' +
          '<p>' + esc(pick(p.excerpt)) + '</p>' +
          '<span class="blog-item__go">' + T.readArticle + ' <span aria-hidden="true">↗</span></span>' +
        '</a>';
      }).join("");
      watchReveal(blogList);
    }
  }

  /* ---------- achievements ---------- */
  var achGrid = $("#achGrid"), achFilters = $("#achFilters");
  var achs = (C.achievements || []).filter(function (a) { return a && pick(a.title); });
  function achCard(a) {
    return '<article class="ach" data-reveal>' +
      '<div class="ach__top">' +
        (pick(a.kind) ? '<span class="ach__kind">' + esc(pick(a.kind)) + '</span>' : "<span></span>") +
        (pick(a.year) ? '<span>' + esc(pick(a.year)) + '</span>' : "") +
      '</div>' +
      '<h3>' + esc(pick(a.title)) + '</h3>' +
      (pick(a.org) ? '<p style="color:var(--gold)">' + esc(pick(a.org)) + '</p>' : "") +
      (pick(a.note) ? '<p class="ach__text">' + esc(pick(a.note)) + '</p>' : "") +
      (pick(a.url) ? '<a class="ach__link" href="' + esc(pick(a.url)) + '" target="_blank" rel="noopener">' + T.readArticle + '</a>' : "") +
      (a.images && a.images.length ? '<div class="ach__gallery' + (a.images.length === 1 ? ' ach__gallery--single' : '') + '">' + a.images.map(function (src) {
        return '<img src="' + esc(imgPath(src)) + '" alt="' + esc(pick(a.title)) + '" loading="lazy" decoding="async">';
      }).join("") + '</div>' : "") +
    '</article>';
  }
  if (achGrid) {
    var section = $("#achievements");
    if (!achs.length) { if (section) section.hidden = true; }
    else {
      achGrid.innerHTML = achs.map(achCard).join("");
      watchReveal(achGrid);
      var akinds = [];
      achs.forEach(function (a) { var k = pick(a.kind); if (k && akinds.indexOf(k) < 0) akinds.push(k); });
      if (achFilters && akinds.length > 1) {
        achFilters.innerHTML = '<button class="chip" aria-pressed="true" data-afilter="all">' + T.all + '</button>' +
          akinds.map(function (k) { return '<button class="chip" aria-pressed="false" data-afilter="' + esc(k) + '">' + esc(k) + '</button>'; }).join("");
        achFilters.addEventListener("click", function (e) {
          var b = e.target.closest("[data-afilter]"); if (!b) return;
          $$(".chip", achFilters).forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
          b.setAttribute("aria-pressed", "true");
          var f = b.getAttribute("data-afilter");
          achGrid.innerHTML = achs.filter(function (a) { return f === "all" || pick(a.kind) === f; }).map(achCard).join("");
          watchReveal(achGrid);
          revealAll(achGrid);
        });
      } else if (achFilters) { achFilters.hidden = true; }
    }
  }

  /* ---------- testimonials ---------- */
  var testiGrid = $("#testiGrid");
  var testis = (C.testimonials || []).filter(function (t) { return t && pick(t.text); });
  if (testiGrid) {
    var tsec = $("#testimonials");
    if (!testis.length) { if (tsec) tsec.hidden = true; }
    else {
      testiGrid.innerHTML = testis.map(function (t) {
        var initial = (pick(t.name) || "?").trim().charAt(0);
        return '<figure class="testi" data-reveal><blockquote>' + esc(pick(t.text)) + '</blockquote>' +
          '<figcaption><span class="avatar" aria-hidden="true">' + esc(initial) + '</span><span>' +
          '<strong style="display:block;color:var(--ink)">' + esc(pick(t.name)) + '</strong>' + esc(pick(t.role)) +
          '</span></figcaption></figure>';
      }).join("");
    }
  }

  /* ---------- accounts ---------- */
  var accGrid = $("#accGrid");
  if (accGrid) {
    var accs = (C.accounts || []).filter(function (a) { return a && a.url; });
    accGrid.innerHTML = accs.map(function (a) {
      return '<a class="acc" href="' + esc(a.url) + '" target="_blank" rel="noopener" data-reveal>' +
        '<span class="acc__top"><span class="acc__icon">' + (ICONS[a.id] || ICONS.globe) + '</span>' +
        '<span class="acc__platform">' + esc(pick(a.platform)) + '</span></span>' +
        '<span class="acc__name">' + esc(pick(a.name)) + '</span>' +
        (a.handle ? '<span class="acc__handle" dir="ltr">' + esc(a.handle) + '</span>' : "") +
        (pick(a.line) ? '<span class="acc__line">' + esc(pick(a.line)) + '</span>' : "") +
        '<span class="acc__go">' + T.visit + ' <span aria-hidden="true">↗</span></span>' +
        '</a>';
    }).join("");
    watchReveal(accGrid);
  }

  /* ---------- creative projects ---------- */
  var crGrid = $("#crGrid");
  if (crGrid) {
    var crs = C.creative || [];
    crGrid.innerHTML = crs.map(function (c) {
      return '<article class="cr" data-reveal>' +
        (c.image ? '<div class="cr__media"><img src="' + esc(imgPath(c.image)) + '" alt="' + esc(pick(c.title)) + '" loading="lazy"></div>' : "") +
        '<div class="cr__body">' +
          (pick(c.kind) ? '<span class="cr__kind">' + esc(pick(c.kind)) + '</span>' : "") +
          '<h3>' + esc(pick(c.title)) + '</h3>' +
          (pick(c.line) ? '<p>' + esc(pick(c.line)) + '</p>' : "") +
          (c.links && c.links.length ? '<div class="cr__links">' + c.links.map(function (l) {
            return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(pick(l.label)) + ' <span aria-hidden="true">↗</span></a>';
          }).join("") + '</div>' : "") +
        '</div></article>';
    }).join("");
    watchReveal(crGrid);
  }

  /* ---------- about + hero copy ---------- */
  var AB = C.about || {};
  function setTxt(sel, val) { var el = $(sel); if (el && val) el.textContent = val; }
  var aboutQuote = $("#aboutQuote");
  if (aboutQuote) {
    if (AB.quote && pick(AB.quote)) {
      setTxt("#aboutQuoteText", "\u201C" + pick(AB.quote) + "\u201D");
      setTxt("#aboutQuoteAuthor", pick(AB.quote.author));
    } else { aboutQuote.hidden = true; }
  }
  setTxt("#aboutDifference", pick(AB.difference));
  var expBox = $("#aboutExpertise");
  if (expBox) {
    var exp = AB.expertise ? (AB.expertise[LANG] || AB.expertise.ar || []) : [];
    expBox.innerHTML = exp.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
    if (!exp.length) { var wrap = expBox.closest(".ablock"); if (wrap) wrap.hidden = true; }
  }
  var heroIntro = $(".hero__intro");
  if (heroIntro && C.bio) {
    var first = (C.bio[LANG] || C.bio.ar || [])[0];
    if (first) heroIntro.textContent = first;
  }

  /* ---------- whatsapp ---------- */
  var wa = $("#waLink");
  if (wa && C.whatsapp) {
    var wmsg = encodeURIComponent(isAr ? "مرحبا فرحة، وصلت لموقعك وحابة أتكلم معاكي عن مشروع." : "Hi Farha, I found your site and would like to talk about a project.");
    wa.href = "https://wa.me/" + String(C.whatsapp).replace(/[^0-9]/g, "") + "?text=" + wmsg;
    wa.hidden = false;
  }

  /* ---------- contact form ---------- */
  var form = $("#contactForm");
  if (form) {
    var msg = $("#formMsg");
    var mailFallback = $("#mailFallback");
    if (mailFallback && C.email) {
      mailFallback.innerHTML = T.fallback + ' <a href="mailto:' + C.email + '">' + C.email + "</a>";
    }
    function fieldOf(input) { return input.closest(".field"); }
    function setErr(input, text) {
      var f = fieldOf(input); if (!f) return;
      var e = f.querySelector(".field__err");
      if (text) { f.classList.add("has-error"); if (e) e.textContent = text; }
      else { f.classList.remove("has-error"); if (e) e.textContent = ""; }
    }
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var name = form.querySelector('[name="name"]');
      var email = form.querySelector('[name="email"]');
      var subject = form.querySelector('[name="subject"]');
      var message = form.querySelector('[name="message"]');
      var ok = true;
      [name, subject, message].forEach(function (el) {
        if (!el) return;
        if (!el.value.trim()) { setErr(el, T.required); ok = false; } else setErr(el, "");
      });
      if (email) {
        if (!email.value.trim()) { setErr(email, T.required); ok = false; }
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { setErr(email, T.email); ok = false; }
        else setErr(email, "");
      }
      if (!ok) return;

      var btn = form.querySelector('button[type="submit"]');
      var old = btn ? btn.textContent : "";
      if (btn) { btn.disabled = true; btn.textContent = T.sending; }
      if (msg) { msg.hidden = true; msg.className = "form__msg"; }

      var data = new FormData();
      data.append("access_key", C.formKey || "");
      data.append("name", name ? name.value.trim() : "");
      data.append("email", email ? email.value.trim() : "");
      data.append("subject", subject ? subject.value.trim() : "");
      data.append("message", message ? message.value.trim() : "");

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data
      }).then(function (r) { return r.json(); }).then(function (json) {
        if (json && json.success) {
          if (msg) { msg.textContent = T.okMsg; msg.className = "form__msg form__msg--ok"; msg.hidden = false; }
          form.reset();
        } else {
          throw new Error((json && json.message) || "failed");
        }
      }).catch(function () {
        if (msg) { msg.textContent = T.errMsg; msg.className = "form__msg form__msg--err"; msg.hidden = false; }
      }).then(function () {
        if (btn) { btn.disabled = false; btn.textContent = old; }
      });
    });
  }
})();
