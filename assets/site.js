/* ==========================================================================
   Ibrahim Enes Atac — Site Renderer (assets/site.js)
   Reads window.SITE_CONTENT from content.js and renders accessible HTML
   Supports instant EN / TR bilingual switching with graceful EN fallback
   ========================================================================== */

(function () {
  "use strict";

  const C = window.SITE_CONTENT;
  if (!C) return;

  // ------------------------------------------------------------------------
  // Inline SVG Icons (clean, lightweight, accessible aria-hidden="true")
  // ------------------------------------------------------------------------
  const ICONS = {
    email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    cv: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
    scholar: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3 1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/></svg>`,
    orcid: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zM8.36 16.84H6.82V9.79h1.54zm-.77-8.03a.92.92 0 1 1 .92-.92.92.92 0 0 1-.92.92zm6.05 8.03h-3.13V9.79h3.17c2.3 0 3.63 1.45 3.63 3.52s-1.35 3.53-3.67 3.53zm-.09-5.73h-1.5v4.41h1.52c1.43 0 2.17-.86 2.17-2.21s-.74-2.2-2.19-2.2z"/></svg>`,
    bluesky: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566.944 1.561 1.266.902 1.565.139 1.908 0 3.08 0 3.768c0 .69.378 5.65.624 6.479.815 2.736 3.713 3.66 6.383 3.364.136-.02.275-.039.415-.056-.138.022-.276.04-.415.056-3.912.58-7.387 2.005-2.83 7.078 5.013 5.19 6.87-1.113 7.823-4.308.953 3.195 2.05 9.271 7.733 4.308 4.267-4.308 1.172-6.498-2.74-7.078a8.741 8.741 0 0 1-.415-.056c.14.017.279.036.415.056 2.67.297 5.568-.628 6.383-3.364.246-.828.624-5.79.624-6.478 0-.69-.139-1.861-.902-2.206-.659-.298-1.664-.62-4.3 1.24C16.046 4.748 13.087 8.687 12 10.8z"/></svg>`,
    x: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
    sun: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    award: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    grant: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    search: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`
  };

  // ------------------------------------------------------------------------
  // UI Strings Dictionary (EN & TR)
  // ------------------------------------------------------------------------
  const UI = {
    en: {
      skipToMain: "Skip to main content",
      primaryNav: "Primary navigation",
      toggleMenu: "Toggle navigation menu",
      switchDark: "Switch to dark mode",
      switchLight: "Switch to light mode",
      switchLangLabel: "Türkçe sürüme geç",
      copy: "Copy",
      copied: "Copied",
      copyEmailAria: "Copy email address",
      socialLinksAria: "Academic and contact links",
      hostedOn: "Hosted on GitHub Pages",
      readMore: "Read more",
      seeAllNews: "See all news",
      publicationsHeading: "Publications",
      pubFiltersAria: "Publication search and filters",
      searchPlaceholder: "Search by keyword, method, journal, or co-author...",
      searchAria: "Search publications",
      clearSearchAria: "Clear search",
      filterBy: "Filter by",
      clearFilters: "Clear all",
      showingPapers: (shown, total) => `Showing ${shown} of ${total} papers`,
      noPapersMatch: "No papers match the current search and filters.",
      groupPublished: "Peer-Reviewed Journal Articles",
      groupForthcoming: "Forthcoming",
      groupUnderReview: "Under Review",
      abstractBtn: "Abstract",
      codeDataBtn: "Code & Data",
      syllabusBtn: "Syllabus (PDF)",
      watchVideo: "Watch video",
      hideVideo: "Hide video",
      cvHeading: "Curriculum Vitae",
      downloadCv: "Download CV (PDF)",
      openNewTab: "Open in New Tab",
      pdfFallback: "Your browser cannot display embedded PDFs."
    },
    tr: {
      skipToMain: "Ana içeriğe geç",
      primaryNav: "Ana menü",
      toggleMenu: "Menüyü aç/kapat",
      switchDark: "Karanlık moda geç",
      switchLight: "Aydınlık moda geç",
      switchLangLabel: "Switch to English version",
      copy: "Kopyala",
      copied: "Kopyalandı",
      copyEmailAria: "E-posta adresini kopyala",
      socialLinksAria: "Akademik profiller ve iletişim",
      hostedOn: "Altyapı: GitHub Pages",
      readMore: "İncele",
      seeAllNews: "Tüm haberler",
      publicationsHeading: "Yayınlar",
      pubFiltersAria: "Yayın arama ve filtreleri",
      searchPlaceholder: "Anahtar kelime, yöntem, dergi veya yazar ara...",
      searchAria: "Yayınlarda ara",
      clearSearchAria: "Aramayı temizle",
      filterBy: "Filtrele:",
      clearFilters: "Tümünü temizle",
      showingPapers: (shown, total) => `${total} çalışmadan ${shown} tanesi`,
      noPapersMatch: "Arama ve filtrelerle eşleşen çalışma bulunamadı.",
      groupPublished: "Hakemli Dergi Makaleleri",
      groupForthcoming: "Baskıda",
      groupUnderReview: "Hakem Değerlendirmesinde",
      abstractBtn: "Özet",
      codeDataBtn: "Kod ve Veri",
      syllabusBtn: "Ders İzlencesi (PDF)",
      watchVideo: "Yayını izle",
      hideVideo: "Videoyu kapat",
      cvHeading: "Özgeçmiş (CV)",
      downloadCv: "CV’yi İndir (PDF)",
      openNewTab: "Yeni Sekmede Aç",
      pdfFallback: "Tarayıcınız gömülü PDF görüntülemeyi desteklemiyor."
    }
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatAuthors(authorsStr) {
    const escaped = escapeHtml(authorsStr);
    const self = escapeHtml(C.profile.authorHighlight);
    if (!self) return escaped;
    return escaped.split(self).join(`<span class="pub-self">${self}</span>`);
  }

  // ------------------------------------------------------------------------
  // Language State (?lang=tr or localStorage)
  // ------------------------------------------------------------------------
  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = (params.get("lang") || "").toLowerCase();
      if (qLang === "tr" || qLang === "en") {
        try {
          localStorage.setItem("site-lang", qLang);
        } catch (_) {}
        return qLang;
      }
    } catch (_) {}
    try {
      const stored = localStorage.getItem("site-lang");
      if (stored === "tr" || stored === "en") return stored;
    } catch (_) {}
    return "en";
  }

  let currentLang = detectInitialLang();

  function isTr() {
    return currentLang === "tr";
  }

  function t() {
    return isTr() ? UI.tr : UI.en;
  }

  function pick(obj, field) {
    if (!obj) return "";
    if (isTr() && obj[field + "_tr"]) return obj[field + "_tr"];
    return obj[field] || "";
  }

  function withLangHref(href) {
    if (!href || /^https?:\/\//i.test(href) || /^mailto:/i.test(href) || /\.pdf$/i.test(href)) {
      return href;
    }
    return isTr() ? `${href}?lang=tr` : href;
  }

  function syncUrlAndDocumentMeta() {
    document.documentElement.setAttribute("lang", currentLang);

    const skipEl = document.querySelector(".skip-link");
    if (skipEl) skipEl.textContent = t().skipToMain;

    // Update page <title> cleanly
    const pageTitlesTr = {
      home: `${C.profile.name} — Sosyoloji ve Sosyal Veri Analitiği | Penn State`,
      publications: `Yayınlar — ${C.profile.name}`,
      teaching: `Öğretim — ${C.profile.name}`,
      "public-sociology": `Kamusal Sosyoloji — ${C.profile.name}`,
      highlights: `Haberler — ${C.profile.name}`,
      cv: `CV — ${C.profile.name}`
    };
    const pageTitlesEn = {
      home: `${C.profile.name} — Sociology & Social Data Analytics | Penn State`,
      publications: `Publications — ${C.profile.name}`,
      teaching: `Teaching — ${C.profile.name}`,
      "public-sociology": `Public Sociology — ${C.profile.name}`,
      highlights: `News & Highlights — ${C.profile.name}`,
      cv: `CV — ${C.profile.name}`
    };
    const currentPageId = document.body.getAttribute("data-page") || "home";
    document.title = isTr()
      ? pageTitlesTr[currentPageId] || C.profile.name
      : pageTitlesEn[currentPageId] || C.profile.name;

    // Keep ?lang=tr reflected in address bar when Turkish is active
    try {
      const url = new URL(window.location.href);
      if (isTr()) {
        url.searchParams.set("lang", "tr");
      } else {
        url.searchParams.delete("lang");
      }
      window.history.replaceState({}, "", url.toString());
    } catch (_) {}
  }

  function setLang(newLang) {
    currentLang = newLang === "tr" ? "tr" : "en";
    try {
      localStorage.setItem("site-lang", currentLang);
    } catch (_) {}
    renderAll();
  }

  // ------------------------------------------------------------------------
  // Theme Handling (Light default, persistent Dark toggle)
  // ------------------------------------------------------------------------
  function getCurrentTheme() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    if (theme === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("site-theme", theme);
    } catch (_) {}
    updateThemeButton();
  }

  function updateThemeButton() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    const isDark = getCurrentTheme() === "dark";
    const label = isDark ? t().switchLight : t().switchDark;
    btn.innerHTML = isDark ? ICONS.sun : ICONS.moon;
    btn.setAttribute("aria-label", label);
    btn.setAttribute("title", label);
  }

  // ------------------------------------------------------------------------
  // Render Header, Sidebar, and Footer
  // ------------------------------------------------------------------------
  const currentPage = document.body.getAttribute("data-page") || "home";

  function renderHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;

    const navItems = C.navigation
      .map((item) => {
        const currentAttr = item.id === currentPage ? ` aria-current="page"` : "";
        const label = pick(item, "label");
        return `<li><a class="nav-link" href="${escapeHtml(withLangHref(item.href))}"${currentAttr}>${escapeHtml(label)}</a></li>`;
      })
      .join("");

    const enClass = isTr() ? "lang-opt" : "lang-opt is-active";
    const trClass = isTr() ? "lang-opt is-active" : "lang-opt";

    header.innerHTML = `
      <div class="header-inner">
        <a class="site-brand" href="${escapeHtml(withLangHref("index.html"))}">${escapeHtml(C.profile.name)}</a>
        <div class="header-controls">
          <nav id="site-nav" class="site-nav" aria-label="${escapeHtml(t().primaryNav)}">
            <ul class="nav-list">${navItems}</ul>
          </nav>
          <button id="lang-toggle" class="lang-toggle-btn" type="button" aria-label="${escapeHtml(t().switchLangLabel)}" title="${escapeHtml(t().switchLangLabel)}">
            <span class="${enClass}">EN</span><span class="lang-sep">/</span><span class="${trClass}">TR</span>
          </button>
          <button id="theme-toggle" class="icon-btn" type="button" aria-label="${escapeHtml(t().switchDark)}"></button>
          <button id="menu-toggle" class="icon-btn menu-toggle" type="button" aria-label="${escapeHtml(t().toggleMenu)}" aria-expanded="false" aria-controls="site-nav">
            ${ICONS.menu}
          </button>
        </div>
      </div>
    `;

    updateThemeButton();

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        setLang(isTr() ? "en" : "tr");
      });
    }

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        applyTheme(getCurrentTheme() === "dark" ? "light" : "dark");
      });
    }

    const menuBtn = document.getElementById("menu-toggle");
    const nav = document.getElementById("site-nav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", function () {
        const open = nav.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
  }

  function renderSidebar() {
    const aside = document.getElementById("profile-sidebar");
    if (!aside) return;

    const p = C.profile;
    const linksHtml = p.social
      .map((item) => {
        const icon = ICONS[item.icon] || ICONS.cv;
        const isExternal = /^https?:\/\//i.test(item.url) || /\.pdf$/i.test(item.url);
        const extAttrs = isExternal ? ` target="_blank" rel="noopener"` : "";
        const text = escapeHtml(item.display || pick(item, "label"));

        if (item.icon === "email" && p.email) {
          return `
            <li class="profile-link-row">
              <a class="profile-link" href="${escapeHtml(item.url)}">${icon}<span>${text}</span></a>
              <button type="button" class="copy-email-btn" data-email="${escapeHtml(p.email)}" aria-label="${escapeHtml(t().copyEmailAria)} ${escapeHtml(p.email)}">${escapeHtml(t().copy)}</button>
            </li>
          `;
        }

        return `
          <li class="profile-link-row">
            <a class="profile-link" href="${escapeHtml(item.url)}"${extAttrs}>${icon}<span>${text}</span></a>
          </li>
        `;
      })
      .join("");

    aside.innerHTML = `
      <div class="profile-card-inner">
        <div class="avatar-wrap">
          <img class="profile-avatar" src="${escapeHtml(p.avatar)}" alt="${escapeHtml(pick(p, "avatarAlt"))}" width="164" height="164" />
        </div>
        <div>
          <h1 class="profile-name">${escapeHtml(p.name)}</h1>
          <p class="profile-role">${escapeHtml(pick(p, "role"))}</p>
          <p class="profile-affiliation">
            <a href="${escapeHtml(p.departmentUrl)}" target="_blank" rel="noopener">${escapeHtml(pick(p, "department"))}</a><br />
            <a href="${escapeHtml(p.institutionUrl)}" target="_blank" rel="noopener">${escapeHtml(pick(p, "institution"))}</a>
          </p>
        </div>
      </div>
      <ul class="profile-links" aria-label="${escapeHtml(t().socialLinksAria)}">
        ${linksHtml}
      </ul>
    `;

    const copyBtn = aside.querySelector(".copy-email-btn");
    if (copyBtn && navigator.clipboard) {
      copyBtn.addEventListener("click", function () {
        const email = copyBtn.getAttribute("data-email");
        navigator.clipboard.writeText(email).then(function () {
          copyBtn.textContent = t().copied;
          setTimeout(function () {
            copyBtn.textContent = t().copy;
          }, 1800);
        });
      });
    }
  }

  function renderFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const year = new Date().getFullYear();

    const disclaimerHtml = isTr()
      ? `
        <p class="footer-disclaimer">
          Bu sayfanın Türkçe çevirisi yapay zekâ desteğiyle hazırlanmıştır; kesin ifadeler için <button type="button" id="footer-switch-en" class="inline-link-btn">İngilizce aslına</button> bakabilirsiniz.
        </p>
      `
      : "";

    footer.innerHTML = `
      <div class="footer-inner-wrap">
        ${disclaimerHtml}
        <div class="footer-inner">
          <span>&copy; ${year} ${escapeHtml(C.profile.name)}</span>
          <span>${escapeHtml(t().hostedOn)}</span>
        </div>
      </div>
    `;

    const switchEnBtn = document.getElementById("footer-switch-en");
    if (switchEnBtn) {
      switchEnBtn.addEventListener("click", function () {
        setLang("en");
      });
    }
  }

  // ------------------------------------------------------------------------
  // News Item Formatter
  // ------------------------------------------------------------------------
  function renderNewsList(items) {
    return `
      <ul class="news-list">
        ${items
          .map((item) => {
            const dateStr = pick(item, "date");
            const bodyHtml = pick(item, "text");
            const moreLink = item.link
              ? ` <a class="news-more-link" href="${escapeHtml(item.link)}" target="_blank" rel="noopener">${escapeHtml(t().readMore)} &rarr;</a>`
              : "";
            return `
              <li class="news-item">
                <span class="news-date">${escapeHtml(dateStr)}</span>
                <div class="news-body">${bodyHtml}${moreLink}</div>
              </li>
            `;
          })
          .join("")}
      </ul>
    `;
  }

  // ------------------------------------------------------------------------
  // Page Renderers
  // ------------------------------------------------------------------------
  function renderHome(main) {
    const paragraphs = isTr() && Array.isArray(C.bioParagraphs_tr) ? C.bioParagraphs_tr : C.bioParagraphs;
    const bioHtml = paragraphs.map((p) => `<p>${p}</p>`).join("");
    const recentNews = C.news.slice(0, C.homeNewsCount || 5);

    main.innerHTML = `
      <section aria-labelledby="about-heading">
        <h2 id="about-heading" class="page-title">${escapeHtml(pick(C, "aboutHeading"))}</h2>
        <div class="bio-prose">${bioHtml}</div>
      </section>

      <section aria-labelledby="recent-news-heading">
        <h2 id="recent-news-heading" class="section-heading">${escapeHtml(pick(C, "homeNewsHeading"))}</h2>
        ${renderNewsList(recentNews)}
        <div class="see-all-wrap">
          <a class="see-all-link" href="${escapeHtml(withLangHref("highlights.html"))}">${escapeHtml(t().seeAllNews)} &rarr;</a>
        </div>
      </section>
    `;
  }

  const pubFilterState = {
    query: "",
    active: {}
  };

  function normalizeSearchText(str) {
    return String(str || "")
      .replace(/İ/g, "i")
      .replace(/I/g, "i")
      .replace(/ı/g, "i")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function buildPubSearchHaystack(pub, filterGroups) {
    const trOptionLabels = [];
    filterGroups.forEach((g) => {
      const vals = Array.isArray(pub[g.key]) ? pub[g.key] : [];
      vals.forEach((v) => {
        if (g.options_tr && g.options_tr[v]) {
          trOptionLabels.push(g.options_tr[v]);
        }
      });
    });

    const raw = [
      pub.title,
      pub.title_tr,
      pub.authors,
      pub.venue,
      pub.details,
      pub.year,
      pub.abstract,
      pub.abstract_tr,
      ...(pub.keywords || []),
      ...(pub.topics || []),
      ...(pub.methods || []),
      ...(pub.contexts || []),
      ...(pub.awards || []),
      ...(pub.awards_tr || []),
      ...(pub.grants || []),
      ...(pub.grants_tr || []),
      ...trOptionLabels
    ].join(" ");

    let hay = normalizeSearchText(raw);
    // Common dataset & method acronyms referenced by full name in abstracts
    if (hay.includes("international social survey programme")) hay += " issp";
    if (hay.includes("european social survey")) hay += " ess";
    if (hay.includes("general social survey")) hay += " gss";
    if (hay.includes("ethnic power relations")) hay += " epr";
    if (hay.includes("age-period-cohort")) hay += " apc";
    if (hay.includes("turkiye")) hay += " turkey";
    if (hay.includes("turkey")) hay += " turkiye";
    return hay;
  }

  function renderPublications(main) {
    main.classList.add("wide");
    const filterGroups = C.publicationFilterGroups || [];
    const totalCount = C.publications.length;

    filterGroups.forEach((g) => {
      if (!pubFilterState.active[g.key]) {
        pubFilterState.active[g.key] = new Set();
      }
    });
    const activeFilters = pubFilterState.active;

    const searchIndexMap = new Map();
    C.publications.forEach((pub) => {
      searchIndexMap.set(pub, buildPubSearchHaystack(pub, filterGroups));
    });

    const filterRowsHtml = filterGroups
      .map((group) => {
        const groupLabel = pick(group, "label");
        const pillsHtml = (group.options || [])
          .map((opt) => {
            const displayOpt =
              isTr() && group.options_tr && group.options_tr[opt]
                ? group.options_tr[opt]
                : opt;
            const optCount = C.publications.filter(
              (p) => Array.isArray(p[group.key]) && p[group.key].includes(opt)
            ).length;
            const isPressed = activeFilters[group.key].has(opt);
            return `<button type="button" class="filter-chip" data-group="${escapeHtml(group.key)}" data-value="${escapeHtml(opt)}" aria-pressed="${isPressed ? "true" : "false"}">${escapeHtml(displayOpt)} <span class="filter-chip-count">(${optCount})</span></button>`;
          })
          .join("");
        return `
          <div class="filter-group-row" role="group" aria-label="${escapeHtml(t().filterBy)} ${escapeHtml(groupLabel)}">
            <span class="filter-group-label">${escapeHtml(groupLabel)}:</span>
            ${pillsHtml}
          </div>
        `;
      })
      .join("");

    main.innerHTML = `
      <h2 class="page-title">${escapeHtml(t().publicationsHeading)}</h2>
      <div class="pub-filter-panel" aria-label="${escapeHtml(t().pubFiltersAria)}">
        <div class="pub-search-row">
          <div class="pub-search-wrap">
            <span class="pub-search-icon">${ICONS.search}</span>
            <input
              type="text"
              role="searchbox"
              id="pub-search-input"
              class="pub-search-input"
              value="${escapeHtml(pubFilterState.query)}"
              placeholder="${escapeHtml(t().searchPlaceholder)}"
              aria-label="${escapeHtml(t().searchAria)}"
              autocomplete="off"
              spellcheck="false"
            />
            <button
              type="button"
              id="pub-search-clear"
              class="pub-search-clear"
              aria-label="${escapeHtml(t().clearSearchAria)}"
              ${pubFilterState.query ? "" : "hidden"}
            >&times;</button>
          </div>
          <div class="pub-search-meta">
            <span id="pub-status-live" class="pub-status-count" role="status" aria-live="polite"></span>
            <button type="button" id="clear-filters-btn" class="clear-filters-btn" hidden>${escapeHtml(t().clearFilters)}</button>
          </div>
        </div>
        <div class="pub-filter-rows">
          ${filterRowsHtml}
        </div>
      </div>
      <div id="pub-groups-container"></div>
    `;

    const container = document.getElementById("pub-groups-container");
    const searchInput = document.getElementById("pub-search-input");
    const searchClearBtn = document.getElementById("pub-search-clear");
    const liveRegion = document.getElementById("pub-status-live");
    const clearBtn = document.getElementById("clear-filters-btn");

    function hasAnyActiveFilter() {
      return (
        pubFilterState.query.trim().length > 0 ||
        filterGroups.some((g) => activeFilters[g.key].size > 0)
      );
    }

    function matchesFilters(pub) {
      const q = normalizeSearchText(pubFilterState.query.trim());
      if (q) {
        const hay = searchIndexMap.get(pub) || "";
        const tokens = q.split(/\s+/).filter(Boolean);
        if (!tokens.every((tok) => hay.includes(tok))) return false;
      }

      return filterGroups.every((g) => {
        const selected = activeFilters[g.key];
        if (selected.size === 0) return true;
        const pubValues = Array.isArray(pub[g.key]) ? pub[g.key] : [];
        return pubValues.some((v) => selected.has(v));
      });
    }

    const allPublished = C.publications.filter((p) => p.status === "published");
    const pubNumberMap = new Map();
    allPublished.forEach((pub, idx) => {
      pubNumberMap.set(pub, allPublished.length - idx);
    });

    function renderFiltered() {
      const anyActive = hasAnyActiveFilter();
      const filtered = C.publications.filter(matchesFilters);

      const groups = [
        { key: "published", label: t().groupPublished },
        { key: "forthcoming", label: t().groupForthcoming },
        { key: "under_review", label: t().groupUnderReview }
      ];

      let absCounter = 0;

      function renderPubItem(pub, titleTag) {
        absCounter += 1;
        const absId = `pub-abs-${absCounter}`;
        const pubNum = pubNumberMap.get(pub);

        const venueParts = [];
        if (pub.venue) venueParts.push(`<em>${escapeHtml(pub.venue)}</em>`);
        if (pub.details) venueParts.push(escapeHtml(pub.details));
        if (pub.year) venueParts.push(escapeHtml(pub.year));
        const venueHtml = venueParts.length
          ? `<p class="pub-venue">${venueParts.join(", ")}</p>`
          : "";

        function formatBadgeLabel(raw) {
          const str = String(raw || "");
          const sepIdx = str.indexOf(" · ");
          if (sepIdx !== -1) {
            const namePart = escapeHtml(str.slice(0, sepIdx));
            const orgPart = escapeHtml(str.slice(sepIdx + 3));
            return `<strong class="badge-name">${namePart}</strong> <span class="badge-org">&middot; ${orgPart}</span>`;
          }
          return `<strong class="badge-name">${escapeHtml(str)}</strong>`;
        }

        const awardsSource = isTr() && Array.isArray(pub.awards_tr) ? pub.awards_tr : pub.awards;
        const grantsSource = isTr() && Array.isArray(pub.grants_tr) ? pub.grants_tr : pub.grants;

        const badgePills = [];
        if (Array.isArray(awardsSource)) {
          awardsSource.forEach((a) => {
            badgePills.push(`<span class="award-badge">${ICONS.award}<span>${formatBadgeLabel(a)}</span></span>`);
          });
        }
        if (Array.isArray(grantsSource)) {
          grantsSource.forEach((g) => {
            badgePills.push(`<span class="grant-badge">${ICONS.grant}<span>${formatBadgeLabel(g)}</span></span>`);
          });
        }
        const awardsHtml = badgePills.length
          ? `<div class="pub-awards">${badgePills.join("")}</div>`
          : "";

        const abstractSource = pick(pub, "abstract");

        const actions = [];
        if (abstractSource) {
          actions.push(
            `<button type="button" class="pub-btn abs-toggle" aria-expanded="false" aria-controls="${absId}">${escapeHtml(t().abstractBtn)} &#9656;</button>`
          );
        }
        if (pub.pdf) {
          actions.push(
            `<a class="pub-btn" href="${escapeHtml(pub.pdf)}" target="_blank" rel="noopener" aria-label="PDF: ${escapeHtml(pub.title)}">PDF</a>`
          );
        }
        if (pub.doi) {
          actions.push(
            `<a class="pub-btn" href="${escapeHtml(pub.doi)}" target="_blank" rel="noopener" aria-label="DOI: ${escapeHtml(pub.title)}">DOI</a>`
          );
        }
        if (pub.code) {
          actions.push(
            `<a class="pub-btn" href="${escapeHtml(pub.code)}" target="_blank" rel="noopener">${escapeHtml(t().codeDataBtn)}</a>`
          );
        }

        const actionsHtml = actions.length
          ? `<div class="pub-actions">${actions.join("")}</div>`
          : "";

        const abstractParagraphs = abstractSource
          ? abstractSource
              .split(/\n\s*\n/)
              .map((para) => `<p>${escapeHtml(para.trim())}</p>`)
              .join("")
          : "";

        const abstractHtml = abstractSource
          ? `<div id="${absId}" class="pub-abstract" hidden>${abstractParagraphs}</div>`
          : "";

        const primaryLink = pub.doi || pub.pdf || "";
        const displayTitle = isTr() && pub.title_tr ? pub.title_tr : pub.title;
        const origSubtitle =
          isTr() && pub.title_tr && pub.title_tr !== pub.title
            ? ` <span class="pub-orig-title">(${escapeHtml(pub.title)})</span>`
            : "";

        const linkedTitle = primaryLink
          ? `<a href="${escapeHtml(primaryLink)}" target="_blank" rel="noopener">${escapeHtml(displayTitle)}</a>${origSubtitle}`
          : `${escapeHtml(displayTitle)}${origSubtitle}`;

        if (pubNum) {
          return `
            <li class="pub-item is-numbered">
              <span class="pub-num">${pubNum}.</span>
              <div class="pub-item-body">
                <${titleTag} class="pub-title">${linkedTitle}</${titleTag}>
                <p class="pub-authors">${formatAuthors(pub.authors)}</p>
                ${venueHtml}
                ${awardsHtml}
                ${actionsHtml}
                ${abstractHtml}
              </div>
            </li>
          `;
        }

        return `
          <li class="pub-item">
            <${titleTag} class="pub-title">${linkedTitle}</${titleTag}>
            <p class="pub-authors">${formatAuthors(pub.authors)}</p>
            ${venueHtml}
            ${awardsHtml}
            ${actionsHtml}
            ${abstractHtml}
          </li>
        `;
      }

      const groupsHtml = groups
        .map((group) => {
          const items = filtered.filter((p) => p.status === group.key);
          if (!items.length) return "";

          if (group.key === "published") {
            const yearBuckets = [];
            const yearMap = new Map();
            items.forEach((pub) => {
              const yr = String(pub.year || "Other");
              if (!yearMap.has(yr)) {
                const bucket = { year: yr, items: [] };
                yearMap.set(yr, bucket);
                yearBuckets.push(bucket);
              }
              yearMap.get(yr).items.push(pub);
            });

            yearBuckets.sort((a, b) => Number(b.year || 0) - Number(a.year || 0));

            const yearsHtml = yearBuckets
              .map(
                (bucket) => `
                  <div class="pub-year-block">
                    <h4 class="pub-year-heading">${escapeHtml(bucket.year)}</h4>
                    <ul class="pub-list">
                      ${bucket.items.map((pub) => renderPubItem(pub, "h5")).join("")}
                    </ul>
                  </div>
                `
              )
              .join("");

            return `
              <section class="pub-group" aria-label="${escapeHtml(group.label)}">
                <h3 class="pub-group-heading">${escapeHtml(group.label)}</h3>
                ${yearsHtml}
              </section>
            `;
          }

          const listHtml = items.map((pub) => renderPubItem(pub, "h4")).join("");

          return `
            <section class="pub-group" aria-label="${escapeHtml(group.label)}">
              <h3 class="pub-group-heading">${escapeHtml(group.label)}</h3>
              <ul class="pub-list">${listHtml}</ul>
            </section>
          `;
        })
        .join("");

      container.innerHTML = groupsHtml || `<p class="pub-empty-msg">${escapeHtml(t().noPapersMatch)}</p>`;

      if (liveRegion) {
        liveRegion.textContent = t().showingPapers(filtered.length, totalCount);
      }
      if (clearBtn) {
        clearBtn.hidden = !anyActive;
      }
      if (searchClearBtn) {
        searchClearBtn.hidden = pubFilterState.query.length === 0;
      }

      container.querySelectorAll(".abs-toggle").forEach((btn) => {
        btn.addEventListener("click", function () {
          const targetId = btn.getAttribute("aria-controls");
          const panel = document.getElementById(targetId);
          if (!panel) return;
          const isOpen = btn.getAttribute("aria-expanded") === "true";
          btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
          btn.innerHTML = isOpen
            ? `${escapeHtml(t().abstractBtn)} &#9656;`
            : `${escapeHtml(t().abstractBtn)} &#9662;`;
          panel.hidden = isOpen;
        });
      });
    }

    renderFiltered();

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        pubFilterState.query = searchInput.value;
        renderFiltered();
      });
      searchInput.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && searchInput.value) {
          e.preventDefault();
          pubFilterState.query = "";
          searchInput.value = "";
          renderFiltered();
        }
      });
    }

    if (searchClearBtn && searchInput) {
      searchClearBtn.addEventListener("click", function () {
        pubFilterState.query = "";
        searchInput.value = "";
        searchInput.focus();
        renderFiltered();
      });
    }

    main.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.addEventListener("click", function () {
        const groupKey = chip.getAttribute("data-group");
        const val = chip.getAttribute("data-value");
        const set = activeFilters[groupKey];
        if (!set) return;

        if (set.has(val)) {
          set.delete(val);
          chip.setAttribute("aria-pressed", "false");
        } else {
          set.add(val);
          chip.setAttribute("aria-pressed", "true");
        }
        renderFiltered();
      });
    });

    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        pubFilterState.query = "";
        if (searchInput) searchInput.value = "";
        filterGroups.forEach((g) => activeFilters[g.key].clear());
        main.querySelectorAll(".filter-chip").forEach((chip) => {
          chip.setAttribute("aria-pressed", "false");
        });
        renderFiltered();
      });
    }
  }

  function renderTeaching(main) {
    const tData = C.teaching;
    const coursesHtml = (tData.courses || [])
      .map((course) => {
        const syllabusBtn = course.syllabus
          ? `<div class="pub-actions"><a class="pub-btn" href="${escapeHtml(course.syllabus)}" target="_blank" rel="noopener">${escapeHtml(t().syllabusBtn)}</a></div>`
          : "";

        const evalsSource =
          isTr() && Array.isArray(course.evaluations_tr)
            ? course.evaluations_tr
            : course.evaluations;

        const evalsHtml =
          Array.isArray(evalsSource) && evalsSource.length
            ? `
              <h4 class="eval-heading">${escapeHtml(pick(course, "evaluationsHeading") || "Student Evaluations")}</h4>
              <div class="eval-list">
                ${evalsSource
                  .map((quote) => `<blockquote class="eval-quote">“${escapeHtml(quote)}”</blockquote>`)
                  .join("")}
              </div>
            `
            : "";

        const inst = pick(course, "institution");

        return `
          <article class="course-card">
            <div class="course-header">
              <p class="course-role">${escapeHtml(pick(course, "role"))}</p>
              <h3 class="course-title">${escapeHtml(course.code)}: ${escapeHtml(pick(course, "title"))}</h3>
              <p class="course-meta">${escapeHtml(pick(course, "term"))}${inst ? ` &middot; ${escapeHtml(inst)}` : ""}</p>
              ${syllabusBtn}
            </div>
            ${evalsHtml}
          </article>
        `;
      })
      .join("");

    main.innerHTML = `
      <h2 class="page-title">${escapeHtml(pick(tData, "heading") || "Teaching")}</h2>
      ${coursesHtml}
    `;
  }

  function renderPublicSociology(main) {
    main.classList.add("wide");
    const ps = C.publicSociology;
    const introStr = pick(ps, "introHtml");
    const introHtml = introStr ? `<p class="media-intro">${introStr}</p>` : "";

    let vidCounter = 0;
    const itemsHtml = (ps.items || [])
      .map((item) => {
        const displayTitle = pick(item, "title");
        const titleHtml = item.articleUrl
          ? `<a href="${escapeHtml(item.articleUrl)}" target="_blank" rel="noopener">${escapeHtml(displayTitle)}</a>`
          : escapeHtml(displayTitle);

        const metaParts = [];
        if (item.outlet) metaParts.push(`<em class="media-outlet">${escapeHtml(item.outlet)}</em>`);
        const sub = pick(item, "subtitle");
        if (sub) metaParts.push(escapeHtml(sub));
        const dt = pick(item, "date");
        if (dt) metaParts.push(escapeHtml(dt));

        const synd = pick(item, "syndicationHtml");
        const syndication = synd ? ` ${synd}` : "";
        const metaHtml = metaParts.length
          ? `<p class="media-meta">${metaParts.join(" &middot; ")}${syndication}</p>`
          : "";

        const noteStr = pick(item, "noteHtml");
        const descStr = pick(item, "description");
        const noteText = noteStr ? noteStr : descStr ? escapeHtml(descStr) : "";
        const noteHtml = noteText ? `<p class="media-note">${noteText}</p>` : "";

        const rawFormat = String(item.format || "").trim();
        const displayFormat = String(pick(item, "format") || "").trim();
        const isPrimaryTag = /interview|podcast|op-ed|essay/i.test(rawFormat);
        const badgeHtml = displayFormat
          ? `<span class="media-format-badge${isPrimaryTag ? " is-highlight" : ""}">${escapeHtml(displayFormat)}</span>`
          : "";

        let videoActionHtml = "";
        let videoPanelHtml = "";
        if (item.youtubeEmbedUrl) {
          vidCounter += 1;
          const vidId = `media-vid-${vidCounter}`;
          videoActionHtml = `
            <div class="pub-actions">
              <button type="button" class="pub-btn video-toggle" aria-expanded="false" aria-controls="${vidId}" data-embed="${escapeHtml(item.youtubeEmbedUrl)}" data-title="${escapeHtml(item.youtubeTitle || displayTitle)}">
                ${escapeHtml(t().watchVideo)} &#9656;
              </button>
            </div>
          `;
          videoPanelHtml = `<div id="${vidId}" class="media-video-drawer" hidden></div>`;
        }

        return `
          <article class="media-card">
            <div class="media-card-row">
              <div class="media-card-body">
                <h3 class="media-title">${titleHtml}</h3>
                ${metaHtml}
                ${noteHtml}
                ${videoActionHtml}
              </div>
              ${badgeHtml}
            </div>
            ${videoPanelHtml}
          </article>
        `;
      })
      .join("");

    main.innerHTML = `
      <h2 class="page-title">${escapeHtml(pick(ps, "heading") || "Public Sociology")}</h2>
      ${introHtml}
      <div class="media-card-list">
        ${itemsHtml}
      </div>
    `;

    main.querySelectorAll(".video-toggle").forEach((btn) => {
      btn.addEventListener("click", function () {
        const targetId = btn.getAttribute("aria-controls");
        const panel = document.getElementById(targetId);
        if (!panel) return;
        const isOpen = btn.getAttribute("aria-expanded") === "true";
        if (isOpen) {
          btn.setAttribute("aria-expanded", "false");
          btn.innerHTML = `${escapeHtml(t().watchVideo)} &#9656;`;
          panel.hidden = true;
          panel.innerHTML = "";
        } else {
          const embedUrl = btn.getAttribute("data-embed");
          const embedTitle = btn.getAttribute("data-title");
          panel.innerHTML = `
            <div class="video-responsive">
              <iframe
                src="${escapeHtml(embedUrl)}"
                title="${escapeHtml(embedTitle)}"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerpolicy="strict-origin-when-cross-origin"
                allowfullscreen>
              </iframe>
            </div>
          `;
          btn.setAttribute("aria-expanded", "true");
          btn.innerHTML = `${escapeHtml(t().hideVideo)} &#9662;`;
          panel.hidden = false;
        }
      });
    });
  }

  function renderHighlights(main) {
    main.innerHTML = `
      <h2 class="page-title">${escapeHtml(pick(C, "newsHeading") || "News & Highlights")}</h2>
      ${renderNewsList(C.news)}
    `;
  }

  function renderCv(main) {
    main.classList.add("wide");
    const cvUrl = escapeHtml(C.profile.cvPdf);
    main.innerHTML = `
      <h2 class="page-title">${escapeHtml(t().cvHeading)}</h2>
      <div class="cv-toolbar">
        <a class="primary-btn" href="${cvUrl}" download="Ibrahim_Enes_Atac_CV.pdf">${escapeHtml(t().downloadCv)}</a>
        <a class="secondary-btn" href="${cvUrl}" target="_blank" rel="noopener">${escapeHtml(t().openNewTab)} &nearr;</a>
      </div>
      <div class="cv-frame-wrap">
        <iframe src="${cvUrl}#navpanes=0&amp;view=FitH" title="Curriculum Vitae of ${escapeHtml(C.profile.name)}">
          <p>${escapeHtml(t().pdfFallback)} <a href="${cvUrl}">${escapeHtml(t().downloadCv)}</a>.</p>
        </iframe>
      </div>
    `;
  }

  // ------------------------------------------------------------------------
  // Initialize & Full Re-render on Language Toggle
  // ------------------------------------------------------------------------
  function renderAll() {
    syncUrlAndDocumentMeta();
    renderHeader();
    renderSidebar();
    renderFooter();

    const mainEl = document.getElementById("main-content");
    if (mainEl) {
      mainEl.classList.remove("wide");
      if (currentPage === "home") renderHome(mainEl);
      else if (currentPage === "publications") renderPublications(mainEl);
      else if (currentPage === "teaching") renderTeaching(mainEl);
      else if (currentPage === "public-sociology") renderPublicSociology(mainEl);
      else if (currentPage === "highlights") renderHighlights(mainEl);
      else if (currentPage === "cv") renderCv(mainEl);
    }
  }

  renderAll();
})();
