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
    grant: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`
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
      pubFiltersAria: "Publication filters",
      filterBy: "Filter by",
      clearFilters: "Clear filters",
      showingPapers: (shown, total) => `Showing ${shown} of ${total} papers`,
      noPapersMatch: "No papers match all selected filters.",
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
      pdfFallback: "Your browser cannot display embedded PDFs.",
      researchHeadingFallback: "Research Overview",
      atlasAriaLabel: "Interactive research themes and methods overview",
      atlasLegendPub: "Published / Forthcoming",
      atlasLegendRev: "Under review",
      atlasTabThemes: "Themes",
      atlasTabMethods: "Methods",
      atlasShowAll: "Show all",
      atlasFilteredStatus: (label, count) => `${label} · ${count} ${count === 1 ? "paper" : "papers"}`,
      atlasViewFiltered: "View on Publications",
      atlasViewPaper: "View on Publications",
      atlasCloseCard: "Close paper details",
      atlasMethodAiLines: ["AI & Computational", "Methods"],
      atlasMethodAiFull: "AI & Computational Methods",
      atlasMethodSurvLines: ["Survey & Statistical", "Analysis"],
      atlasMethodSurvFull: "Survey & Statistical Analysis",
      atlasThemeLines: {
        imm: ["Immigration,", "Race & Ethnicity"],
        rel: ["Religion &", "Politics"],
        sci: ["Science &", "Knowledge"]
      },
      atlasThemeNames: {
        imm: "Immigration, Race & Ethnicity",
        rel: "Religion & Politics",
        sci: "Science & Knowledge"
      }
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
      pubFiltersAria: "Yayın filtreleri",
      filterBy: "Filtrele:",
      clearFilters: "Filtreleri sıfırla",
      showingPapers: (shown, total) => `Toplam ${total} çalışmadan ${shown} tanesi gösteriliyor`,
      noPapersMatch: "Seçilen filtrelerle eşleşen çalışma bulunamadı.",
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
      pdfFallback: "Tarayıcınız gömülü PDF görüntülemeyi desteklemiyor.",
      researchHeadingFallback: "Araştırma Alanları",
      atlasAriaLabel: "Araştırma konuları ve yöntemleri etkileşimli görünümü",
      atlasLegendPub: "Yayımlanmış / Baskıda",
      atlasLegendRev: "Hakem değerlendirmesinde",
      atlasTabThemes: "Konular",
      atlasTabMethods: "Yöntemler",
      atlasShowAll: "Tümünü göster",
      atlasFilteredStatus: (label, count) => `${label} · ${count} çalışma`,
      atlasViewFiltered: "Yayınlar sayfasında gör",
      atlasViewPaper: "Yayınlar sayfasında gör",
      atlasCloseCard: "Pencereyi kapat",
      atlasMethodAiLines: ["Yapay Zekâ ve", "Hesaplamalı Yöntemler"],
      atlasMethodAiFull: "Yapay Zekâ ve Hesaplamalı Yöntemler",
      atlasMethodSurvLines: ["Anket ve İstatistiksel", "Analiz"],
      atlasMethodSurvFull: "Anket ve İstatistiksel Analiz",
      atlasThemeLines: {
        imm: ["Göç, Irk ve", "Etnisite"],
        rel: ["Din ve", "Siyaset"],
        sci: ["Bilim ve", "Bilgi Üretimi"]
      },
      atlasThemeNames: {
        imm: "Göç, Irk ve Etnisite",
        rel: "Din ve Siyaset",
        sci: "Bilim ve Bilgi Üretimi"
      }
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

  function pubSlug(pub) {
    return (
      "pub-" +
      String((pub && pub.title) || "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 56)
    );
  }

  function withLangHref(href) {
    if (!href || /^https?:\/\//i.test(href) || /^mailto:/i.test(href) || /\.pdf$/i.test(href)) {
      return href;
    }
    if (!isTr()) return href;
    const hashIdx = href.indexOf("#");
    const base = hashIdx !== -1 ? href.slice(0, hashIdx) : href;
    const hash = hashIdx !== -1 ? href.slice(hashIdx) : "";
    const sep = base.indexOf("?") !== -1 ? "&" : "?";
    return `${base}${sep}lang=tr${hash}`;
  }

  function syncUrlAndDocumentMeta() {
    document.documentElement.setAttribute("lang", currentLang);

    const skipEl = document.querySelector(".skip-link");
    if (skipEl) skipEl.textContent = t().skipToMain;

    // Update page <title> cleanly
    const pageTitlesTr = {
      home: `${C.profile.name} — Sosyoloji ve Sosyal Veri Analitiği | Penn State`,
      publications: `Yayınlar — ${C.profile.name}`,
      teaching: `Dersler — ${C.profile.name}`,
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
  // Interactive Research Overview Visualization (Home Page)
  // ------------------------------------------------------------------------
  function deriveShortTitle(pub) {
    const explicit = pick(pub, "shortTitle");
    if (explicit) return explicit;
    const raw = pick(pub, "title");
    const splitIdx = raw.search(/[:?]/);
    const head = splitIdx !== -1 ? raw.slice(0, splitIdx + (raw[splitIdx] === "?" ? 1 : 0)) : raw;
    return head.length > 46 ? head.slice(0, 44).trim() + "…" : head;
  }

  function deriveSummary(pub) {
    const explicit = pick(pub, "summary");
    if (explicit) return explicit;
    const abs = pick(pub, "abstract");
    if (!abs) return "";
    const cleaned = abs.replace(/^(Background|Objective|Introduction|Arka Plan|Amaç|Giriş):\s*/i, "").trim();
    const dotIdx = cleaned.indexOf(". ");
    return dotIdx !== -1 ? cleaned.slice(0, dotIdx + 1) : cleaned;
  }

  function mountResearchAtlas(rootEl) {
    if (!rootEl || !Array.isArray(C.publications) || !C.publications.length) return;

    const TOPIC_KEY_MAP = {
      "Immigration, Race & Ethnicity": "imm",
      "Religion & Politics": "rel",
      "Science & Knowledge": "sci"
    };

    const CIRCLES = {
      imm: {
        id: "imm",
        topicOption: "Immigration, Race & Ethnicity",
        cx: 216,
        cy: 174,
        r: 71,
        lx: 134,
        ly: 182,
        anchor: "end",
        colorVar: "var(--atlas-imm)"
      },
      rel: {
        id: "rel",
        topicOption: "Religion & Politics",
        cx: 252,
        cy: 84,
        r: 64,
        lx: 178,
        ly: 48,
        anchor: "end",
        colorVar: "var(--atlas-rel)"
      },
      sci: {
        id: "sci",
        topicOption: "Science & Knowledge",
        cx: 318,
        cy: 170,
        r: 65,
        lx: 380,
        ly: 106,
        anchor: "start",
        colorVar: "var(--atlas-sci)"
      }
    };

    const REGION_SLOTS = {
      imm: [[176, 150], [172, 188], [208, 214], [210, 176], [162, 168], [186, 206], [234, 214], [192, 158]],
      rel: [[248, 60], [282, 78], [220, 66], [264, 44], [294, 58], [260, 92]],
      sci: [[322, 146], [350, 176], [314, 198], [352, 148], [342, 204], [298, 174]],
      "imm+rel": [[231, 126], [213, 134], [248, 132]],
      "rel+sci": [[286, 124], [298, 114]],
      "imm+sci": [[268, 182], [266, 198]],
      "imm+rel+sci": [[264, 142]]
    };

    const METHOD_COLS = {
      ai: {
        id: "ai",
        x: 534,
        lines: t().atlasMethodAiLines,
        fullName: t().atlasMethodAiFull,
        methodOption: "Computational & Text"
      },
      surv: {
        id: "surv",
        x: 704,
        lines: t().atlasMethodSurvLines,
        fullName: t().atlasMethodSurvFull,
        methodOption: "Survey"
      }
    };

    const regionCounters = {};
    const methodStacks = { ai: [], surv: [] };

    const items = C.publications.map((pub, idx) => {
      const mappedThemes = [];
      (Array.isArray(pub.topics) ? pub.topics : []).forEach((tp) => {
        const k = TOPIC_KEY_MAP[tp];
        if (k && mappedThemes.indexOf(k) === -1) mappedThemes.push(k);
      });
      if (!mappedThemes.length) mappedThemes.push("imm");

      const primary = mappedThemes[0];
      const regionKey = mappedThemes.slice().sort().join("+");
      const slotIdx = regionCounters[regionKey] || 0;
      regionCounters[regionKey] = slotIdx + 1;

      const slots = REGION_SLOTS[regionKey] || REGION_SLOTS[primary];
      let vx, vy;
      if (slotIdx < slots.length) {
        vx = slots[slotIdx][0];
        vy = slots[slotIdx][1];
      } else {
        const angle = (slotIdx - slots.length) * 1.15;
        vx = CIRCLES[primary].cx + Math.cos(angle) * 26;
        vy = CIRCLES[primary].cy + Math.sin(angle) * 26;
      }

      const isAi = Array.isArray(pub.methods) && pub.methods.indexOf("Computational & Text") !== -1;
      const methodCol = isAi ? "ai" : "surv";
      const isPub = pub.status === "published" || pub.status === "forthcoming";

      const entry = {
        idx,
        pub,
        slug: pubSlug(pub),
        themes: mappedThemes,
        primary,
        methodCol,
        isPub,
        vx,
        vy,
        rx: METHOD_COLS[methodCol].x,
        ry: 0,
        shortTitle: deriveShortTitle(pub),
        summary: deriveSummary(pub)
      };
      methodStacks[methodCol].push(entry);
      return entry;
    });

    const THEME_ORDER = { imm: 1, rel: 2, sci: 3 };
    const baseY = 222;
    Object.keys(methodStacks).forEach((mKey) => {
      const list = methodStacks[mKey];
      list.sort((a, b) => {
        if (a.isPub !== b.isPub) return a.isPub ? -1 : 1;
        const oa = THEME_ORDER[a.primary] || 9;
        const ob = THEME_ORDER[b.primary] || 9;
        if (oa !== ob) return oa - ob;
        return a.idx - b.idx;
      });
      const step = list.length > 5 ? 23.5 : 27;
      list.forEach((entry, sIdx) => {
        entry.ry = baseY - 21 - sIdx * step;
      });
    });

    // Build static SVG markup once (hover updates CSS classes + overlay layer only)
    let circlesSvg = "";
    Object.keys(CIRCLES).forEach((k) => {
      const c = CIRCLES[k];
      const lines = t().atlasThemeLines[k];
      const fullName = t().atlasThemeNames[k];
      circlesSvg += `
        <circle class="atlas-circle" data-theme="${k}" cx="${c.cx}" cy="${c.cy}" r="${c.r}" style="fill:${c.colorVar};stroke:${c.colorVar}" />
        <g class="atlas-filter-label" data-filter-type="theme" data-filter-key="${k}" tabindex="0" role="button" aria-label="${escapeHtml(t().filterBy)} ${escapeHtml(fullName)}">
          <text x="${c.lx}" y="${c.ly}" text-anchor="${c.anchor}" style="fill:${c.colorVar}" font-size="15.2" font-weight="600">
            <tspan x="${c.lx}" dy="0">${escapeHtml(lines[0])}</tspan>
            <tspan x="${c.lx}" dy="18.5">${escapeHtml(lines[1])}</tspan>
          </text>
        </g>
      `;
    });

    let axesSvg = `<line class="atlas-axis-line" x1="454" y1="${baseY}" x2="784" y2="${baseY}" />`;
    Object.keys(METHOD_COLS).forEach((mKey) => {
      const mc = METHOD_COLS[mKey];
      axesSvg += `
        <line class="atlas-guide-line" x1="${mc.x}" y1="28" x2="${mc.x}" y2="${baseY}" />
        <g class="atlas-filter-label" data-filter-type="method" data-filter-key="${mKey}" tabindex="0" role="button" aria-label="${escapeHtml(t().filterBy)} ${escapeHtml(mc.fullName)}">
          <text class="atlas-axis-label" x="${mc.x}" y="${baseY + 23}" text-anchor="middle" font-size="15.2" font-weight="600">
            <tspan x="${mc.x}" dy="0">${escapeHtml(mc.lines[0])}</tspan>
            <tspan x="${mc.x}" dy="18.5">${escapeHtml(mc.lines[1])}</tspan>
          </text>
        </g>
      `;
    });

    let leftDotsSvg = "";
    let rightDotsSvg = "";
    items.forEach((item) => {
      const cVar = CIRCLES[item.primary].colorVar;
      const dotStyle = item.isPub
        ? `fill:${cVar};stroke:${cVar}`
        : `fill:var(--bg);stroke:${cVar}`;
      const displayTitle = isTr() && item.pub.title_tr ? item.pub.title_tr : item.pub.title;

      leftDotsSvg += `
        <g class="atlas-dot" data-idx="${item.idx}" data-side="left" tabindex="0" role="button" aria-label="${escapeHtml(displayTitle)}">
          <circle cx="${item.vx}" cy="${item.vy}" r="14" fill="transparent" />
          <circle class="atlas-dot-halo" cx="${item.vx}" cy="${item.vy}" r="14" style="fill:${cVar};stroke:${cVar}" />
          <circle class="atlas-dot-core" cx="${item.vx}" cy="${item.vy}" r="7.8" style="${dotStyle}" stroke-width="2.2" />
        </g>
      `;
      rightDotsSvg += `
        <g class="atlas-dot" data-idx="${item.idx}" data-side="right" tabindex="0" role="button" aria-label="${escapeHtml(displayTitle)}">
          <circle cx="${item.rx}" cy="${item.ry}" r="14" fill="transparent" />
          <circle class="atlas-dot-halo" cx="${item.rx}" cy="${item.ry}" r="14" style="fill:${cVar};stroke:${cVar}" />
          <circle class="atlas-dot-core" cx="${item.rx}" cy="${item.ry}" r="7.8" style="${dotStyle}" stroke-width="2.2" />
        </g>
      `;
    });

    rootEl.innerHTML = `
      <div class="atlas-header-bar">
        <div class="atlas-legend" aria-hidden="true">
          <span class="atlas-legend-item"><span class="atlas-swatch is-filled"></span>${escapeHtml(t().atlasLegendPub)}</span>
          <span class="atlas-legend-item"><span class="atlas-swatch is-hollow"></span>${escapeHtml(t().atlasLegendRev)}</span>
        </div>
        <div class="atlas-mobile-switch" role="tablist" aria-label="${escapeHtml(t().atlasAriaLabel)}">
          <button type="button" class="atlas-pane-btn is-active" data-pane="themes">${escapeHtml(t().atlasTabThemes)}</button>
          <button type="button" class="atlas-pane-btn" data-pane="methods">${escapeHtml(t().atlasTabMethods)}</button>
        </div>
      </div>

      <div class="atlas-stage-wrap">
        <svg id="research-atlas-svg" class="atlas-svg" viewBox="0 0 792 284" role="group" aria-label="${escapeHtml(t().atlasAriaLabel)}">
          ${circlesSvg}
          ${axesSvg}
          <g id="atlas-links-layer" pointer-events="none"></g>
          ${leftDotsSvg}
          ${rightDotsSvg}
          <g id="atlas-tip-layer" pointer-events="none"></g>
        </svg>

        <div id="atlas-detail-card" class="atlas-detail-card" role="dialog" aria-live="polite" hidden></div>
      </div>

      <div id="atlas-filter-bar" class="atlas-filter-bar" hidden>
        <span id="atlas-filter-text" class="atlas-filter-text"></span>
        <span class="atlas-filter-actions">
          <a id="atlas-filter-link" class="atlas-action-link" href="#"></a>
          <span class="atlas-sep" aria-hidden="true">&middot;</span>
          <button type="button" id="atlas-filter-reset" class="atlas-reset-btn">${escapeHtml(t().atlasShowAll)}</button>
        </span>
      </div>
    `;

    const svgEl = rootEl.querySelector("#research-atlas-svg");
    const linksLayer = rootEl.querySelector("#atlas-links-layer");
    const tipLayer = rootEl.querySelector("#atlas-tip-layer");
    const cardEl = rootEl.querySelector("#atlas-detail-card");
    const filterBarEl = rootEl.querySelector("#atlas-filter-bar");
    const filterTextEl = rootEl.querySelector("#atlas-filter-text");
    const filterLinkEl = rootEl.querySelector("#atlas-filter-link");
    const filterResetBtn = rootEl.querySelector("#atlas-filter-reset");
    const paneBtns = rootEl.querySelectorAll(".atlas-pane-btn");

    let hoveredIdx = null;
    let hoveredSide = "left";
    let activeFilter = null; // { type: "theme"|"method", key: string }
    let mobilePane = "themes"; // used only when <= 640px

    function isMobileViewport() {
      return window.matchMedia && window.matchMedia("(max-width: 640px)").matches;
    }

    function syncSvgViewBox() {
      if (isMobileViewport()) {
        svgEl.setAttribute("viewBox", mobilePane === "methods" ? "446 10 346 274" : "4 8 482 266");
      } else {
        svgEl.setAttribute("viewBox", "0 0 792 284");
      }
    }

    function matchesActiveFilter(item) {
      if (!activeFilter) return true;
      if (activeFilter.type === "theme") {
        return item.themes.indexOf(activeFilter.key) !== -1;
      }
      return item.methodCol === activeFilter.key;
    }

    function updateVisualState() {
      const hoveredItem = hoveredIdx !== null ? items[hoveredIdx] : null;
      const mobile = isMobileViewport();

      // 1. Update dots
      svgEl.querySelectorAll(".atlas-dot").forEach((dotEl) => {
        const idx = Number(dotEl.getAttribute("data-idx"));
        const entry = items[idx];
        const isCurrent = hoveredItem && hoveredItem.idx === idx;
        let dimmed = false;
        if (hoveredItem) {
          dimmed = !isCurrent && !entry.themes.some((th) => hoveredItem.themes.indexOf(th) !== -1);
        } else if (activeFilter) {
          dimmed = !matchesActiveFilter(entry);
        }
        dotEl.classList.toggle("is-active", Boolean(isCurrent));
        dotEl.classList.toggle("is-dimmed", dimmed);
      });

      // 2. Update circles & filter labels
      svgEl.querySelectorAll(".atlas-circle").forEach((circEl) => {
        const th = circEl.getAttribute("data-theme");
        const dimmed = Boolean(activeFilter && activeFilter.type === "theme" && activeFilter.key !== th);
        circEl.classList.toggle("is-dimmed", dimmed);
      });

      svgEl.querySelectorAll(".atlas-filter-label").forEach((lblEl) => {
        const fType = lblEl.getAttribute("data-filter-type");
        const fKey = lblEl.getAttribute("data-filter-key");
        const selected = Boolean(activeFilter && activeFilter.type === fType && activeFilter.key === fKey);
        const dimmed = Boolean(activeFilter && !selected);
        lblEl.classList.toggle("is-selected", selected);
        lblEl.classList.toggle("is-dimmed", dimmed);
      });

      // 3. Hover connecting web & tooltip
      if (hoveredItem) {
        const cVar = CIRCLES[hoveredItem.primary].colorVar;
        let paths = "";
        items.forEach((other) => {
          if (other.idx !== hoveredItem.idx && other.themes.some((th) => hoveredItem.themes.indexOf(th) !== -1)) {
            const mx = (hoveredItem.vx + other.vx) / 2;
            const my = (hoveredItem.vy + other.vy) / 2 + 6;
            paths += `<path d="M ${hoveredItem.vx} ${hoveredItem.vy} Q ${mx} ${my} ${other.vx} ${other.vy}" fill="none" style="stroke:${cVar}" stroke-opacity="0.34" stroke-width="1.35" />`;
          }
        });
        if (!mobile) {
          const midX = (hoveredItem.vx + hoveredItem.rx) / 2;
          const midY = Math.min(hoveredItem.vy, hoveredItem.ry) - 22;
          paths += `<path d="M ${hoveredItem.vx} ${hoveredItem.vy} Q ${midX} ${midY} ${hoveredItem.rx} ${hoveredItem.ry}" fill="none" style="stroke:${cVar}" stroke-opacity="0.3" stroke-dasharray="3.5 3.5" stroke-width="1.25" />`;
        }
        linksLayer.innerHTML = paths;

        const useRight = hoveredSide === "right";
        const rawX = useRight ? hoveredItem.rx : hoveredItem.vx;
        const rawY = (useRight ? hoveredItem.ry : hoveredItem.vy) - 16;
        const clampedX = useRight
          ? Math.max(545, Math.min(675, rawX))
          : Math.max(122, Math.min(358, rawX));
        tipLayer.innerHTML = `<text class="atlas-halo-tip" x="${clampedX}" y="${rawY}" text-anchor="middle" font-size="13.5" font-weight="600">${escapeHtml(hoveredItem.shortTitle)}</text>`;
      } else {
        linksLayer.innerHTML = "";
        tipLayer.innerHTML = "";
      }

      // 4. Filter status bar
      if (activeFilter) {
        const matchedCount = items.filter(matchesActiveFilter).length;
        let labelStr = "";
        let targetHref = "publications.html";
        if (activeFilter.type === "theme") {
          labelStr = t().atlasThemeNames[activeFilter.key];
          targetHref = `publications.html?topic=${encodeURIComponent(CIRCLES[activeFilter.key].topicOption)}`;
        } else {
          labelStr = METHOD_COLS[activeFilter.key].fullName;
          targetHref = `publications.html?method=${encodeURIComponent(METHOD_COLS[activeFilter.key].methodOption)}`;
        }
        filterTextEl.textContent = t().atlasFilteredStatus(labelStr, matchedCount);
        filterLinkEl.textContent = `${t().atlasViewFiltered} →`;
        filterLinkEl.setAttribute("href", withLangHref(targetHref));
        filterBarEl.hidden = false;
      } else {
        filterBarEl.hidden = true;
      }
    }

    function openDetailCard(idx) {
      const item = items[idx];
      if (!item) return;
      const pub = item.pub;
      const cVar = CIRCLES[item.primary].colorVar;

      const themeBreadcrumb = item.themes.map((th) => t().atlasThemeNames[th]).join(" · ");
      const methodLabel = METHOD_COLS[item.methodCol].fullName;
      const displayTitle = isTr() && pub.title_tr ? pub.title_tr : pub.title;
      const pubPageHref = withLangHref(`publications.html#${item.slug}`);
      const titleHref = pub.doi || pub.pdf || pubPageHref;
      const isExternalTitle = Boolean(pub.doi || pub.pdf);

      const venueParts = [];
      if (pub.venue) venueParts.push(`<em>${escapeHtml(pub.venue)}</em>`);
      if (pub.status === "forthcoming") venueParts.push(escapeHtml(t().groupForthcoming));
      else if (pub.status === "under_review") venueParts.push(escapeHtml(t().groupUnderReview));
      if (pub.year) venueParts.push(escapeHtml(pub.year));

      const awardsSource = isTr() && Array.isArray(pub.awards_tr) ? pub.awards_tr : pub.awards;
      const grantsSource = isTr() && Array.isArray(pub.grants_tr) ? pub.grants_tr : pub.grants;
      const miniBadges = [];
      if (Array.isArray(awardsSource)) {
        awardsSource.forEach((a) => {
          const shortAward = String(a).split(" · ")[0];
          miniBadges.push(`<span class="award-badge">${ICONS.award}<span><strong class="badge-name">${escapeHtml(shortAward)}</strong></span></span>`);
        });
      }
      if (Array.isArray(grantsSource)) {
        grantsSource.forEach((g) => {
          const shortGrant = String(g).split(" · ")[0];
          miniBadges.push(`<span class="grant-badge">${ICONS.grant}<span><strong class="badge-name">${escapeHtml(shortGrant)}</strong></span></span>`);
        });
      }

      const actions = [
        `<a class="pub-btn" href="${escapeHtml(pubPageHref)}">${escapeHtml(t().atlasViewPaper)} &rarr;</a>`
      ];
      if (pub.pdf) {
        actions.push(`<a class="pub-btn" href="${escapeHtml(pub.pdf)}" target="_blank" rel="noopener">PDF</a>`);
      }
      if (pub.doi) {
        actions.push(`<a class="pub-btn" href="${escapeHtml(pub.doi)}" target="_blank" rel="noopener">DOI</a>`);
      }

      cardEl.innerHTML = `
        <div class="atlas-card-top">
          <div class="atlas-card-crumb">
            <span style="color:${cVar}">${escapeHtml(themeBreadcrumb)}</span>
            <span class="atlas-sep">&middot;</span>
            <span>${escapeHtml(methodLabel)}</span>
          </div>
          <button type="button" class="atlas-card-close" aria-label="${escapeHtml(t().atlasCloseCard)}">&times;</button>
        </div>
        <h3 class="atlas-card-title">
          <a href="${escapeHtml(titleHref)}"${isExternalTitle ? ` target="_blank" rel="noopener"` : ""}>${escapeHtml(displayTitle)}</a>
        </h3>
        <p class="atlas-card-authors">${formatAuthors(pub.authors)}</p>
        ${venueParts.length ? `<p class="atlas-card-venue">${venueParts.join(" &middot; ")}</p>` : ""}
        ${miniBadges.length ? `<div class="atlas-card-badges">${miniBadges.join("")}</div>` : ""}
        ${item.summary ? `<p class="atlas-card-summary">${escapeHtml(item.summary)}</p>` : ""}
        <div class="pub-actions">${actions.join("")}</div>
      `;
      cardEl.hidden = false;

      const closeBtn = cardEl.querySelector(".atlas-card-close");
      if (closeBtn) {
        closeBtn.addEventListener("click", function () {
          cardEl.hidden = true;
        });
      }
    }

    // Dot listeners
    svgEl.querySelectorAll(".atlas-dot").forEach((dotEl) => {
      const idx = Number(dotEl.getAttribute("data-idx"));
      const side = dotEl.getAttribute("data-side") || "left";

      dotEl.addEventListener("mouseenter", function () {
        hoveredIdx = idx;
        hoveredSide = side;
        updateVisualState();
      });
      dotEl.addEventListener("mouseleave", function () {
        hoveredIdx = null;
        updateVisualState();
      });
      dotEl.addEventListener("focus", function () {
        hoveredIdx = idx;
        hoveredSide = side;
        updateVisualState();
      });
      dotEl.addEventListener("blur", function () {
        hoveredIdx = null;
        updateVisualState();
      });
      dotEl.addEventListener("click", function (e) {
        e.stopPropagation();
        openDetailCard(idx);
      });
      dotEl.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openDetailCard(idx);
        }
      });
    });

    // Theme & Method label filter listeners
    svgEl.querySelectorAll(".atlas-filter-label").forEach((lblEl) => {
      function toggleFilter() {
        const fType = lblEl.getAttribute("data-filter-type");
        const fKey = lblEl.getAttribute("data-filter-key");
        if (activeFilter && activeFilter.type === fType && activeFilter.key === fKey) {
          activeFilter = null;
        } else {
          activeFilter = { type: fType, key: fKey };
        }
        cardEl.hidden = true;
        updateVisualState();
      }
      lblEl.addEventListener("click", function (e) {
        e.stopPropagation();
        toggleFilter();
      });
      lblEl.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleFilter();
        }
      });
    });

    if (filterResetBtn) {
      filterResetBtn.addEventListener("click", function () {
        activeFilter = null;
        updateVisualState();
      });
    }

    // Dismiss floating card when clicking empty SVG area or pressing Escape
    svgEl.addEventListener("click", function () {
      if (!cardEl.hidden) cardEl.hidden = true;
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !cardEl.hidden) {
        cardEl.hidden = true;
      }
    });

    // Mobile Themes | Methods segmented switch
    paneBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        mobilePane = btn.getAttribute("data-pane") === "methods" ? "methods" : "themes";
        paneBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        cardEl.hidden = true;
        syncSvgViewBox();
        updateVisualState();
      });
    });

    if (window.matchMedia) {
      const mq = window.matchMedia("(max-width: 640px)");
      const onViewportChange = function () {
        syncSvgViewBox();
        updateVisualState();
      };
      if (mq.addEventListener) mq.addEventListener("change", onViewportChange);
    }

    syncSvgViewBox();
    updateVisualState();
  }

  // ------------------------------------------------------------------------
  // Page Renderers
  // ------------------------------------------------------------------------
  function renderHome(main) {
    const paragraphs = isTr() && Array.isArray(C.bioParagraphs_tr) ? C.bioParagraphs_tr : C.bioParagraphs;
    const bioHtml = paragraphs.map((p) => `<p>${p}</p>`).join("");
    const recentNews = C.news.slice(0, C.homeNewsCount || 5);
    const researchHeading = pick(C, "homeResearchHeading") || t().researchHeadingFallback;

    main.innerHTML = `
      <section aria-labelledby="about-heading">
        <h2 id="about-heading" class="page-title">${escapeHtml(pick(C, "aboutHeading"))}</h2>
        <div class="bio-prose">${bioHtml}</div>
      </section>

      <section aria-labelledby="research-overview-heading">
        <h2 id="research-overview-heading" class="section-heading">${escapeHtml(researchHeading)}</h2>
        <div id="research-atlas-root" class="research-atlas"></div>
      </section>

      <section aria-labelledby="recent-news-heading">
        <h2 id="recent-news-heading" class="section-heading">${escapeHtml(pick(C, "homeNewsHeading"))}</h2>
        ${renderNewsList(recentNews)}
        <div class="see-all-wrap">
          <a class="see-all-link" href="${escapeHtml(withLangHref("highlights.html"))}">${escapeHtml(t().seeAllNews)} &rarr;</a>
        </div>
      </section>
    `;

    mountResearchAtlas(document.getElementById("research-atlas-root"));
  }

  const pubActiveFilters = {};
  let pubUrlSeeded = false;
  let pubHashHandled = false;

  function renderPublications(main) {
    main.classList.add("wide");
    const filterGroups = C.publicationFilterGroups || [];
    const totalCount = C.publications.length;

    filterGroups.forEach((g) => {
      if (!pubActiveFilters[g.key]) {
        pubActiveFilters[g.key] = new Set();
      }
    });

    if (!pubUrlSeeded) {
      pubUrlSeeded = true;
      try {
        const params = new URLSearchParams(window.location.search);
        const qTopic = params.get("topic");
        const qMethod = params.get("method");
        const qContext = params.get("context");
        if (qTopic && pubActiveFilters.topics) pubActiveFilters.topics.add(qTopic);
        if (qMethod && pubActiveFilters.methods) pubActiveFilters.methods.add(qMethod);
        if (qContext && pubActiveFilters.contexts) pubActiveFilters.contexts.add(qContext);
      } catch (_) {}
    }

    const activeFilters = pubActiveFilters;

    const filterRowsHtml = filterGroups
      .map((group) => {
        const groupLabel = pick(group, "label");
        const pillsHtml = (group.options || [])
          .map((opt) => {
            const displayOpt =
              isTr() && group.options_tr && group.options_tr[opt]
                ? group.options_tr[opt]
                : opt;
            const isPressed = activeFilters[group.key].has(opt);
            return `<button type="button" class="filter-chip" data-group="${escapeHtml(group.key)}" data-value="${escapeHtml(opt)}" aria-pressed="${isPressed ? "true" : "false"}">${escapeHtml(displayOpt)}</button>`;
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
        ${filterRowsHtml}
        <div id="filter-status-bar" class="filter-status-bar" hidden>
          <span id="pub-status-live" role="status" aria-live="polite"></span>
          <button type="button" id="clear-filters-btn" class="clear-filters-btn">${escapeHtml(t().clearFilters)}</button>
        </div>
      </div>
      <div id="pub-groups-container"></div>
    `;

    const container = document.getElementById("pub-groups-container");
    const statusBar = document.getElementById("filter-status-bar");
    const liveRegion = document.getElementById("pub-status-live");
    const clearBtn = document.getElementById("clear-filters-btn");

    function hasAnyActiveFilter() {
      return filterGroups.some((g) => activeFilters[g.key].size > 0);
    }

    function matchesFilters(pub) {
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

        const itemSlug = pubSlug(pub);

        if (pubNum) {
          return `
            <li id="${escapeHtml(itemSlug)}" class="pub-item is-numbered">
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
          <li id="${escapeHtml(itemSlug)}" class="pub-item">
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

      container.innerHTML = groupsHtml || `<p>${escapeHtml(t().noPapersMatch)}</p>`;

      if (statusBar && liveRegion) {
        if (anyActive) {
          statusBar.hidden = false;
          liveRegion.textContent = t().showingPapers(filtered.length, totalCount);
        } else {
          statusBar.hidden = true;
          liveRegion.textContent = "";
        }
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

    if (!pubHashHandled && window.location.hash && window.location.hash.indexOf("#pub-") === 0) {
      pubHashHandled = true;
      const targetEl = document.getElementById(window.location.hash.slice(1));
      if (targetEl) {
        targetEl.classList.add("is-targeted");
        const absBtn = targetEl.querySelector(".abs-toggle");
        if (absBtn && absBtn.getAttribute("aria-expanded") === "false") {
          absBtn.click();
        }
        setTimeout(function () {
          targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 60);
      }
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
