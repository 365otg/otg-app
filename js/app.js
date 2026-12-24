(() => {
  "use strict";

  const LATEST_FEED_URL = "https://365otg.github.io/otg-index/latest.json";
  const POPULAR_FEED_URL = "https://365otg.github.io/otg-index/popular.json";
  const HOLIDAY50_END_MS = Date.parse("2026-12-31T23:59:59-05:00");

  const TABS = [
    {
      id: "home",
      label: "Home",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-6h5v6"/></svg>'
    },
    {
      id: "today",
      label: "Almanac",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/><path d="M8 14h3v3H8z"/></svg>'
    },
    {
      id: "vault",
      label: "Vault",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h5"/></svg>'
    },
    {
      id: "radio",
      label: "Watch",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>'
    },
    {
      id: "store",
      label: "Library",
      icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>'
    }
  ];

  const NETWORK_SITES = [
    { key: "all", name: "All Network", url: "https://www.theotgnetwork.com", desc: "Every story across the O.T.G Network" },
    { key: "net", name: "The O.T.G Network", url: "https://www.theotgnetwork.com", desc: "Flagship portal & network index" },
    { key: "dn", name: "O.T.G Daily News", url: "https://www.otgdailynews.com", desc: "Daily news, features & Wiki front door" },
    { key: "p80", name: "Paris Eighty", url: "https://www.pariseighty.blog", desc: "P80 flagship stories & music culture" },
    { key: "stw", name: "Supply The Work", url: "https://www.supplythework.xyz", desc: "Work ethic, tech & creator strategy" },
    { key: "music", name: "O.T.G Music", url: "https://music.theotgnetwork.com", desc: "Hip-hop, soul, albums & production" },
    { key: "history", name: "O.T.G History", url: "https://history.theotgnetwork.com", desc: "Historical milestones & Black history" },
    { key: "movies", name: "O.T.G Movies", url: "https://movies.theotgnetwork.com", desc: "Cinema, classics & screen culture" },
    { key: "sports", name: "O.T.G Sports", url: "https://sports.theotgnetwork.com", desc: "Legends, moments & sports history" },
    { key: "culture", name: "O.T.G Culture", url: "https://culture.theotgnetwork.com", desc: "Art, media & cultural commentary" },
    { key: "cars", name: "O.T.G Cars", url: "https://cars.theotgnetwork.com", desc: "Automotive culture & classic rides" },
    { key: "comics", name: "O.T.G Comics", url: "https://comics.theotgnetwork.com", desc: "Comics, graphic novels & lore" },
    { key: "games", name: "O.T.G Games", url: "https://games.theotgnetwork.com", desc: "Gaming history, consoles & releases" },
    { key: "gear", name: "O.T.G Gear", url: "https://gear.theotgnetwork.com", desc: "Studio hardware, synths & audio gear" },
    { key: "shoes", name: "O.T.G Shoes", url: "https://shoes.theotgnetwork.com", desc: "Sneaker history & iconic releases" },
    { key: "space", name: "O.T.G Space", url: "https://space.theotgnetwork.com", desc: "Astronomy, missions & sky lore" },
    { key: "travel", name: "O.T.G Travel", url: "https://travel.theotgnetwork.com", desc: "Landmarks, cities & destinations" },
    { key: "deals", name: "O.T.G Deals", url: "https://deals.theotgnetwork.com", desc: "Curated gear, books & store drops" },
    { key: "jg", name: "The Journeyman Guild", url: "https://thejourneymanguild.blogspot.com", desc: "Independent creators & producers guild" }
  ];

  const FALLBACK_VIDEOS = [
    { id: "MajXde8A3b0", title: "I checked out Doom OS for the Roland SP-404 MK2 & Made a beat", channel: "Paris Eighty", handle: "@ParisEighty", key: "p80" },
    { id: "cHIp6Bbgk0Y", title: "Nas Defends Kelis", channel: "Paris Eighty", handle: "@ParisEighty", key: "p80" },
    { id: "-n5PsfuqcQs", title: "T.I. — Talks About Church Being a Show", channel: "Supply The Work", handle: "@SupplyTheWorkTV", key: "stw" },
    { id: "DvfETXRyOqM", title: "Katt Williams — Explains Money Mike Role Truth", channel: "Supply The Work", handle: "@SupplyTheWorkTV", key: "stw" }
  ];

  const STORE_PRODUCTS = [
    { kind: "2027 Blueprint", name: "Blueprint of an Independent 2027", price: "$17", desc: "Build, own, and scale your independent career without waiting on gatekeepers.", url: "https://charlesparismusic.gumroad.com/l/jlgogj" },
    { kind: "2027 Blueprint", name: "Blueprint of an Entrepreneur 2027", price: "$17", desc: "Practical systems, offers, and execution discipline for modern builders.", url: "https://charlesparismusic.gumroad.com/l/yvkooe" },
    { kind: "2027 Blueprint", name: "Blueprint of a Faceless Media Network (2027)", price: "$17", desc: "How to architect and operate a multi-site faceless media network.", url: "https://charlesparismusic.gumroad.com/l/crwkhj" },
    { kind: "2027 Blueprint", name: "Blueprint of a Music Producer (2027)", price: "$17", desc: "Catalog strategy, studio workflow, licensing, and producer business fundamentals.", url: "https://charlesparismusic.gumroad.com/l/lzjegz" },
    { kind: "All-Access Bundle", name: "P80 Everything Bundle", price: "$99", desc: "The complete P80 catalog bundle across drum kits, books, and flagship resources.", url: "https://charlesparismusic.gumroad.com/l/nbneyq" },
    { kind: "2027 Reference", name: "The O.T.G Perpetual Almanac (2027)", price: "Official Edition", desc: "All 366 days of O.T.G history, zodiac, night sky, and People to Know.", url: "https://charlesparismusic.gumroad.com/l/zdqvkb" },
    { kind: "Collector Edition", name: "The O.T.G Archives Collector's Book", price: "Official Edition", desc: "The companion collector's volume to the O.T.G Archives Trading Card Vault.", url: "https://charlesparismusic.gumroad.com/l/sddmsl" },
    { kind: "Card Vault", name: "Complete Vault — 510 Cards", price: "Master Archive", desc: "All 510 O.T.G Archives trading cards across every cultural lane.", url: "https://charlesparismusic.gumroad.com/l/nbbeqr" },
    { kind: "Card Vault", name: "100-Card Legends Vault", price: "Collector Tier", desc: "100 iconic O.T.G Archives trading cards in full color.", url: "https://charlesparismusic.gumroad.com/l/wmobfb" },
    { kind: "Card Vault", name: "Complete Card Set — 26 Cards", price: "Foundational Set", desc: "The 26-card foundational set featured in the interactive showcase.", url: "https://charlesparismusic.gumroad.com/l/dwuauc" },
    { kind: "Card Vault", name: "Monthly Card Club", price: "Monthly Drop", desc: "Ongoing monthly O.T.G Archives trading card drops.", url: "https://charlesparismusic.gumroad.com/l/rtxaez" },
    { kind: "Free Starter", name: "Free 5-Card Pack", price: "Free", desc: "Start your O.T.G Archives trading card collection at no cost.", url: "https://charlesparismusic.gumroad.com/l/deigre" }
  ];

  const FOLLOW_GROUPS = [
    {
      title: "X (Twitter)",
      links: [
        { name: "Paris Eighty", handle: "@ParisEighty", url: "https://x.com/ParisEighty" },
        { name: "Supply The Work", handle: "@SupplyTheWork", url: "https://x.com/SupplyTheWork" }
      ]
    },
    {
      title: "YouTube",
      links: [
        { name: "Paris Eighty", handle: "@ParisEighty", url: "https://www.youtube.com/@ParisEighty" },
        { name: "Supply The Work TV", handle: "@SupplyTheWorkTV", url: "https://www.youtube.com/@SupplyTheWorkTV" }
      ]
    },
    {
      title: "News, Radio & Social",
      links: [
        { name: "O.T.G News on Substack", handle: "brotherotg.substack.com", url: "https://brotherotg.substack.com" },
        { name: "The O.T.G Network (Facebook)", handle: "facebook.com/theotgnetwork", url: "https://www.facebook.com/theotgnetwork" },
        { name: "Paris Eighty (Facebook)", handle: "facebook.com/pariseighty", url: "https://www.facebook.com/pariseighty" },
        { name: "Official Gumroad Store", handle: "charlesparismusic.gumroad.com", url: "https://charlesparismusic.gumroad.com" }
      ]
    }
  ];

  const MONTHS = [
    { num: 1, name: "January", days: 31 },
    { num: 2, name: "February", days: 29 },
    { num: 3, name: "March", days: 31 },
    { num: 4, name: "April", days: 30 },
    { num: 5, name: "May", days: 31 },
    { num: 6, name: "June", days: 30 },
    { num: 7, name: "July", days: 31 },
    { num: 8, name: "August", days: 31 },
    { num: 9, name: "September", days: 30 },
    { num: 10, name: "October", days: 31 },
    { num: 11, name: "November", days: 30 },
    { num: 12, name: "December", days: 31 }
  ];

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
  const pad2 = (n) => String(n).padStart(2, "0");

  // State
  const state = {
    tab: "home",
    feedItems: [],
    feedLoaded: false,
    feedSite: "all",
    feedQuery: "",
    feedLimit: 18,
    almanacCache: new Map(),
    almanacSearchIndex: null,
    almanacMonth: new Date().getMonth() + 1,
    almanacDay: new Date().getDate(),
    almanacCategory: "all",
    almanacShowAll: false,
    vaultLoaded: false,
    cards510: [],
    ownedSet: new Set(),
    checkLimit: 60,
    deferredPrompt: null
  };

  // Theme
  function getTheme() {
    return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  }

  function applyTheme(theme) {
    const t = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", t);
    try { localStorage.setItem("otg_theme", t); } catch (e) {}
    const meta = $("#themeColorMeta");
    if (meta) meta.setAttribute("content", t === "light" ? "#F5EFE0" : "#0A0A0A");
    const sunSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>';
    const moonSvg = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    $$(".theme-toggle").forEach((btn) => {
      const iconEl = $(".theme-icon", btn);
      const labelEl = $(".theme-label", btn);
      if (t === "dark") {
        if (iconEl) iconEl.innerHTML = sunSvg;
        if (labelEl) labelEl.textContent = btn.classList.contains("btn-block") ? "Light Mode" : "Light";
        btn.setAttribute("aria-label", "Switch to Light Mode");
      } else {
        if (iconEl) iconEl.innerHTML = moonSvg;
        if (labelEl) labelEl.textContent = btn.classList.contains("btn-block") ? "Dark Mode" : "Dark";
        btn.setAttribute("aria-label", "Switch to Dark Mode");
      }
    });
  }

  function initTheme() {
    applyTheme(getTheme());
    $$(".theme-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyTheme(getTheme() === "dark" ? "light" : "dark");
      });
    });
  }

  // Navigation & Routing
  function buildNav() {
    const html = TABS.map((t) =>
      `<button class="nav-item" type="button" data-tab="${t.id}" aria-controls="tab-${t.id}">${t.icon}<span>${t.label}</span></button>`
    ).join("");
    $("#sideNav").innerHTML = html;
    $("#bottomNav").innerHTML = html;

    const onNavClick = (e) => {
      const btn = e.target.closest("[data-tab]");
      if (!btn) return;
      e.preventDefault();
      switchTab(btn.dataset.tab, true);
    };
    $("#sideNav").addEventListener("click", onNavClick);
    $("#bottomNav").addEventListener("click", onNavClick);
    $(".brand").addEventListener("click", onNavClick);
  }

  function normalizeHash(raw) {
    const h = (raw || "").replace(/^#/, "").toLowerCase();
    if (h === "network") return "home";
    if (h === "watch") return "radio";
    if (h.startsWith("story=")) return "story";
    if (TABS.some((t) => t.id === h)) return h;
    return "home";
  }

  function storyUrlFromHash(raw) {
    const h = (raw || "").replace(/^#/, "");
    if (!h.toLowerCase().startsWith("story=")) return "";
    try { return decodeURIComponent(h.slice(6)); } catch (e) { return ""; }
  }

  function switchTab(id, pushHash = false) {
    const target = (id === "story" || TABS.some((t) => t.id === id)) ? id : "home";
    state.tab = target;
    $$(".tab").forEach((sec) => {
      sec.hidden = sec.id !== `tab-${target}`;
    });
    const navTarget = target === "story" ? "home" : target;
    $$(".nav-item").forEach((btn) => {
      const active = btn.dataset.tab === navTarget;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-current", active ? "page" : "false");
    });
    if (pushHash && target !== "story" && location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }
    window.scrollTo({ top: 0, behavior: "instant" });

    if (target === "home" && !state.feedLoaded) loadNetworkFeeds();
    if (target === "today") renderAlmanacDay(state.almanacMonth, state.almanacDay);
    if (target === "vault" && !state.vaultLoaded) loadVault();
    // Story deep links are opened by applyRoute()
  }

  // Format date
  function formatDateShort(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  // Home / Network Hub
  function initHomeStatic() {
    const now = new Date();
    const heroDate = $("#heroDate");
    if (heroDate) {
      heroDate.textContent = now.toLocaleDateString("en-US", {
        weekday: "long", month: "long", day: "numeric", year: "numeric"
      });
    }
    const yr = $("#year");
    if (yr) yr.textContent = String(now.getFullYear());

    // Render site pills
    const pillsEl = $("#sitePills");
    pillsEl.innerHTML = NETWORK_SITES.filter((s) => s.key !== "net" && s.key !== "jg").map((s) =>
      `<button class="site-pill${s.key === "all" ? " active" : ""}" type="button" role="tab" aria-selected="${s.key === "all"}" data-site="${s.key}">${esc(s.name)}</button>`
    ).join("");

    pillsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-site]");
      if (!btn) return;
      state.feedSavedOnly = false;
      state.feedSite = btn.dataset.site;
      state.feedLimit = 18;
      $$(".site-pill", pillsEl).forEach((b) => {
        const a = b.dataset.site === state.feedSite;
        b.classList.toggle("active", a);
        b.setAttribute("aria-selected", String(a));
      });
      const siteInfo = NETWORK_SITES.find((s) => s.key === state.feedSite) || NETWORK_SITES[0];
      const visit = $("#feedVisit");
      if (visit) {
        visit.href = siteInfo.url;
        visit.textContent = state.feedSite === "all" ? "Visit Network →" : `Visit ${siteInfo.name} →`;
      }
      renderFeed();
    });

    $("#feedSearch").addEventListener("input", (e) => {
      state.feedQuery = e.target.value.trim().toLowerCase();
      state.feedLimit = 18;
      renderFeed();
    });

    $("#feedMoreBtn").addEventListener("click", () => {
      state.feedLimit += 18;
      renderFeed();
    });

    // Render 18-site directory
    const dirSites = NETWORK_SITES.filter((s) => s.key !== "all");
    $("#directoryGrid").innerHTML = dirSites.map((s) => `
      <a class="dir-card" href="${s.url}" target="_blank" rel="noopener">
        <strong>${esc(s.name)}</strong>
        <span>${esc(s.desc)}</span>
      </a>
    `).join("");
  }

  async function loadNetworkFeeds() {
    state.feedLoaded = true;
    const [latestRes, popRes] = await Promise.allSettled([
      fetch(LATEST_FEED_URL, { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }),
      fetch(POPULAR_FEED_URL, { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    ]);

    if (popRes.status === "fulfilled" && Array.isArray(popRes.value?.items) && popRes.value.items.length) {
      const popGrid = $("#popularGrid");
      popGrid.innerHTML = popRes.value.items.slice(0, 4).map((it) => `
        <a class="pop-card" href="${esc(it.u || it.l)}" data-story="${esc(it.u || it.l)}" data-site="${esc(siteNameForUrl(it.u || it.l))}" data-title="${esc(it.t)}" data-img="${esc(it.i || it.th || "")}" data-date="${esc(it.d || "")}">
          <div class="pthumb">
            <img src="${esc(it.i || it.th || "assets/p80-logo.png")}" alt="" loading="lazy" onerror="this.src='assets/p80-logo.png';this.classList.add('logo-fallback')">
          </div>
          <div>
            <h4>${esc(it.t)}</h4>
            <div class="pd">${esc(formatDateShort(it.d))}</div>
          </div>
        </a>
      `).join("");
      $("#popularSection").hidden = false;
      decoratePopular();
    }

    if (latestRes.status === "fulfilled" && Array.isArray(latestRes.value?.items)) {
      state.feedItems = latestRes.value.items;
      renderFeed();
    } else {
      $("#feedStatus").textContent = "Live feed unavailable offline. Browse any of the 18 O.T.G Network sites below.";
      $("#postGrid").innerHTML = '<div class="card loading">Unable to reach live feed right now. Use the 18-site directory below to read directly.</div>';
    }
  }

  function renderFeed() {
    const q = state.feedQuery;
    const site = state.feedSite;
    const filtered = state.feedItems.filter((it) => {
      if (site !== "all" && it.k !== site) return false;
      if (!q) return true;
      const hay = `${it.t || ""} ${it.s || ""} ${(it.tags || []).join(" ")}`.toLowerCase();
      return hay.includes(q);
    });

    const total = filtered.length;
    const shown = filtered.slice(0, state.feedLimit);
    $("#feedStatus").textContent = total
      ? `Showing ${shown.length} of ${total} stories`
      : "No matching stories found.";

    if (!shown.length) {
      $("#postGrid").innerHTML = '<div class="card loading">No stories match this filter. Try another blog or search term.</div>';
      $("#feedMoreWrap").hidden = true;
      return;
    }

    $("#postGrid").innerHTML = shown.map((it) => {
      const hasImg = Boolean(it.th);
      return `
        <a class="post" href="${esc(it.l)}" data-story="${esc(it.l)}" data-site="${esc(it.s || siteNameForUrl(it.l))}" data-title="${esc(it.t)}" data-img="${esc(it.th || "")}" data-date="${esc(it.d || "")}" data-tags="${esc((it.tags || []).join("|"))}">
          <div class="pthumb">
            <img src="${esc(hasImg ? it.th : "assets/p80-logo.png")}" class="${hasImg ? "" : "logo-fallback"}" alt="" loading="lazy" onerror="this.src='assets/p80-logo.png';this.classList.add('logo-fallback')">
          </div>
          <div class="post-body">
            <span class="post-site">${esc(it.s || "O.T.G Network")}</span>
            <h4>${esc(it.t)}</h4>
            <span class="pd">${esc(formatDateShort(it.d))}</span>
          </div>
        </a>
      `;
    }).join("");

    $("#feedMoreWrap").hidden = shown.length >= total;
  }

  // Almanac (Today in History)
  function initAlmanacControls() {
    const monthPick = $("#monthPick");
    const dayPick = $("#dayPick");

    monthPick.innerHTML = MONTHS.map((m) => `<option value="${m.num}">${m.name}</option>`).join("");

    function fillDays(mNum, selectedDay) {
      const maxD = MONTHS[mNum - 1].days;
      const dVal = Math.min(selectedDay, maxD);
      let opts = "";
      for (let d = 1; d <= maxD; d++) opts += `<option value="${d}">${d}</option>`;
      dayPick.innerHTML = opts;
      dayPick.value = String(dVal);
      state.almanacDay = dVal;
    }

    monthPick.value = String(state.almanacMonth);
    fillDays(state.almanacMonth, state.almanacDay);

    monthPick.addEventListener("change", () => {
      state.almanacMonth = Number(monthPick.value);
      fillDays(state.almanacMonth, state.almanacDay);
      state.almanacCategory = "all";
      state.almanacShowAll = false;
      renderAlmanacDay(state.almanacMonth, state.almanacDay);
    });

    dayPick.addEventListener("change", () => {
      state.almanacDay = Number(dayPick.value);
      state.almanacCategory = "all";
      state.almanacShowAll = false;
      renderAlmanacDay(state.almanacMonth, state.almanacDay);
    });

    function shiftDay(delta) {
      let m = state.almanacMonth;
      let d = state.almanacDay + delta;
      if (d < 1) {
        m = m === 1 ? 12 : m - 1;
        d = MONTHS[m - 1].days;
      } else if (d > MONTHS[m - 1].days) {
        m = m === 12 ? 1 : m + 1;
        d = 1;
      }
      state.almanacMonth = m;
      state.almanacDay = d;
      monthPick.value = String(m);
      fillDays(m, d);
      state.almanacCategory = "all";
      state.almanacShowAll = false;
      renderAlmanacDay(m, d);
    }

    $("#prevDay").addEventListener("click", () => shiftDay(-1));
    $("#nextDay").addEventListener("click", () => shiftDay(1));
    $("#todayBtn").addEventListener("click", () => {
      const now = new Date();
      state.almanacMonth = now.getMonth() + 1;
      state.almanacDay = now.getDate();
      monthPick.value = String(state.almanacMonth);
      fillDays(state.almanacMonth, state.almanacDay);
      state.almanacCategory = "all";
      state.almanacShowAll = false;
      renderAlmanacDay(state.almanacMonth, state.almanacDay);
    });

    // Search
    const searchInput = $("#almSearch");
    const resultsBox = $("#almResults");

    async function ensureSearchIndex() {
      if (state.almanacSearchIndex) return state.almanacSearchIndex;
      const res = await fetch("data/almanac/search-index.json");
      if (!res.ok) throw new Error("search-index failed");
      state.almanacSearchIndex = await res.json();
      return state.almanacSearchIndex;
    }

    searchInput.addEventListener("input", async () => {
      const q = searchInput.value.trim().toLowerCase();
      if (q.length < 2) {
        resultsBox.hidden = true;
        return;
      }
      try {
        const idx = await ensureSearchIndex();
        const hits = [];
        for (const [md, entries] of Object.entries(idx)) {
          const matched = entries.filter((s) => s.toLowerCase().includes(q));
          if (matched.length) {
            hits.push({ md, matched: matched.slice(0, 3), count: matched.length });
          }
          if (hits.length >= 16) break;
        }
        if (!hits.length) {
          resultsBox.innerHTML = '<div class="sr-empty">No Almanac entries matched your search.</div>';
        } else {
          resultsBox.innerHTML = hits.map((h) => {
            const [mm, dd] = h.md.split("-").map(Number);
            const label = `${MONTHS[mm - 1].name.slice(0, 3)} ${dd}`;
            return `
              <button class="sr-item" type="button" data-md="${h.md}">
                <span class="sr-date">${esc(label)}</span>
                <span class="sr-text">${esc(h.matched.join(" · "))}${h.count > 3 ? ` <small>+${h.count - 3} more</small>` : ""}</span>
              </button>
            `;
          }).join("");
        }
        resultsBox.hidden = false;
      } catch (err) {
        resultsBox.innerHTML = '<div class="sr-empty">Search unavailable right now.</div>';
        resultsBox.hidden = false;
      }
    });

    resultsBox.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-md]");
      if (!btn) return;
      const [mm, dd] = btn.dataset.md.split("-").map(Number);
      state.almanacMonth = mm;
      state.almanacDay = dd;
      monthPick.value = String(mm);
      fillDays(mm, dd);
      state.almanacCategory = "all";
      state.almanacShowAll = false;
      resultsBox.hidden = true;
      searchInput.value = "";
      renderAlmanacDay(mm, dd);
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-wrap")) resultsBox.hidden = true;
    });
  }

  async function loadAlmanacMonth(mNum) {
    const key = pad2(mNum);
    if (state.almanacCache.has(key)) return state.almanacCache.get(key);
    const res = await fetch(`data/almanac/${key}.json`);
    if (!res.ok) throw new Error(`Month ${key} failed`);
    const data = await res.json();
    state.almanacCache.set(key, data);
    return data;
  }

  async function renderAlmanacDay(mNum, dNum) {
    const view = $("#dayView");
    syncTodayHash();
    try {
      const monthData = await loadAlmanacMonth(mNum);
      const dayKey = pad2(dNum);
      const mdKey = `${pad2(mNum)}-${dayKey}`;
      const day = monthData.days?.[dayKey] || monthData.days?.[mdKey];
      if (!day) {
        view.innerHTML = '<div class="card loading">No Almanac entry found for this date.</div>';
        return;
      }

      const dateHeading = `${MONTHS[mNum - 1].name} ${dNum}`;
      const events = Array.isArray(day.e) ? day.e : [];
      const people = Array.isArray(day.p) ? day.p : [];
      const spots = Array.isArray(day.sp) ? day.sp : [];
      const landmarks = Array.isArray(day.lm) ? day.lm : [];
      const questions = Array.isArray(day.q) ? day.q : [];

      const cats = Array.from(new Set(events.map((ev) => ev.c).filter(Boolean))).sort();
      const filteredEvents = state.almanacCategory === "all"
        ? events
        : events.filter((ev) => ev.c === state.almanacCategory);
      const visibleEvents = state.almanacShowAll ? filteredEvents : filteredEvents.slice(0, 18);

      view.innerHTML = `
        <div class="day-head">
          <h3>${esc(dateHeading)}</h3>
          <span class="count">${events.length} historical entries · ${people.length} People to Know</span>
        </div>

        <div class="sky-strip">
          <div class="sky-item">
            <div class="k">Zodiac</div>
            <div class="v">${esc(day.z || "—")}</div>
            <div class="s">${esc([day.ze, day.zm].filter(Boolean).join(" · "))}</div>
          </div>
          <div class="sky-item">
            <div class="k">Season</div>
            <div class="v">${esc(day.season || "—")}</div>
            <div class="s">${esc(day.solar || "")}</div>
          </div>
          <div class="sky-item sky-wide">
            <div class="k">Night Sky</div>
            <div class="v">${esc(day.sky || "—")}</div>
          </div>
        </div>

        <div class="card block">
          <h4>On This Day Timeline <span class="n">(${filteredEvents.length})</span></h4>
          <div class="cat-chips" id="almCatChips">
            <button class="chip${state.almanacCategory === "all" ? " active" : ""}" type="button" data-cat="all">All (${events.length})</button>
            ${cats.map((c) => {
              const cnt = events.filter((ev) => ev.c === c).length;
              return `<button class="chip${state.almanacCategory === c ? " active" : ""}" type="button" data-cat="${esc(c)}">${esc(c)} (${cnt})</button>`;
            }).join("")}
          </div>
          <ul class="timeline">
            ${visibleEvents.map((ev) => `
              <li>
                <span class="yr">${esc(ev.y)}</span>
                <span class="subj">${esc(ev.s)}</span>
                <span class="tag">${esc(ev.c || "")}</span>
              </li>
            `).join("")}
          </ul>
          ${filteredEvents.length > visibleEvents.length ? `
            <button class="btn btn-outline btn-sm more-btn" type="button" id="almShowAll">Show All ${filteredEvents.length} Entries</button>
          ` : ""}
        </div>

        ${people.length ? `
          <div class="card block">
            <h4>People to Know <span class="n">(${people.length})</span></h4>
            <div class="fig-grid">
              ${people.map((p) => `
                <div class="fig">
                  <div class="cat">${esc(p.cat || "Notable Figure")}</div>
                  <div class="name">${esc(p.name)}</div>
                  ${p.kf ? `<div class="kf">${esc(p.kf)}</div>` : ""}
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}

        ${(spots.length || landmarks.length) ? `
          <div class="card block">
            <h4>Notable Places &amp; Landmarks <span class="n">(${spots.length + landmarks.length})</span></h4>
            <div class="place-grid">
              ${[...spots, ...landmarks].map((pl) => `
                <div class="fig">
                  <div class="name">${esc(pl.name || pl.s || pl)}</div>
                  ${pl.desc || pl.kf ? `<div class="kf">${esc(pl.desc || pl.kf)}</div>` : ""}
                </div>
              `).join("")}
            </div>
          </div>
        ` : ""}

        ${questions.length ? `
          <div class="card block">
            <h4>Daily Discussion Questions</h4>
            <ol class="q-list">
              ${questions.map((q) => `<li><span>${esc(q)}</span></li>`).join("")}
            </ol>
          </div>
        ` : ""}
      `;

      const chips = $("#almCatChips", view);
      if (chips) {
        chips.addEventListener("click", (e) => {
          const btn = e.target.closest("[data-cat]");
          if (!btn) return;
          state.almanacCategory = btn.dataset.cat;
          state.almanacShowAll = false;
          renderAlmanacDay(mNum, dNum);
        });
      }
      const moreBtn = $("#almShowAll", view);
      if (moreBtn) {
        moreBtn.addEventListener("click", () => {
          state.almanacShowAll = true;
          renderAlmanacDay(mNum, dNum);
        });
      }
    } catch (err) {
      view.innerHTML = '<div class="card loading">Unable to load this Almanac date right now.</div>';
    }
  }

  // Card Vault
  function loadOwned() {
    try {
      const raw = localStorage.getItem("otg_owned_cards");
      if (raw) {
        const arr = JSON.parse(raw);
        if (Array.isArray(arr)) state.ownedSet = new Set(arr);
      }
    } catch (e) {}
  }

  function saveOwned() {
    try {
      localStorage.setItem("otg_owned_cards", JSON.stringify(Array.from(state.ownedSet)));
    } catch (e) {}
  }

  async function loadVault() {
    state.vaultLoaded = true;
    loadOwned();

    try {
      const [s26, c510] = await Promise.all([
        fetch("data/sample-cards-26.json").then((r) => r.json()),
        fetch("data/cards-510.json").then((r) => r.json())
      ]);

      const flipGrid = $("#flipGrid");
      flipGrid.innerHTML = s26.map((c, idx) => `
        <div class="flip-wrap">
          <div class="flip" tabindex="0" role="button" aria-label="Flip card ${esc(c.number)} ${esc(c.name)}" data-idx="${idx}">
            <div class="flip-inner">
              <div class="face front"><img src="${esc(c.front)}" alt="#${esc(c.number)} ${esc(c.name)} front" loading="lazy"></div>
              <div class="face back"><img src="${esc(c.back)}" alt="#${esc(c.number)} ${esc(c.name)} back" loading="lazy"></div>
            </div>
          </div>
          <div class="flip-meta">
            <span class="nm"><span class="no">#${esc(c.number)}</span> ${esc(c.name)}</span>
            <button class="expand" type="button" data-expand="${idx}">Expand</button>
          </div>
        </div>
      `).join("");

      flipGrid.addEventListener("click", (e) => {
        const exp = e.target.closest("[data-expand]");
        if (exp) {
          openCardModal(s26[Number(exp.dataset.expand)]);
          return;
        }
        const card = e.target.closest(".flip");
        if (card) card.classList.toggle("flipped");
      });

      flipGrid.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          const card = e.target.closest(".flip");
          if (card) {
            e.preventDefault();
            card.classList.toggle("flipped");
          }
        }
      });

      state.cards510 = c510;
      const lanes = Array.from(new Set(c510.map((c) => c.lane).filter(Boolean))).sort();
      const laneFilter = $("#laneFilter");
      laneFilter.innerHTML = '<option value="">All lanes</option>' + lanes.map((l) => `<option value="${esc(l)}">${esc(l)}</option>`).join("");

      $("#cardSearch").addEventListener("input", () => { state.checkLimit = 60; renderChecklist(); });
      laneFilter.addEventListener("change", () => { state.checkLimit = 60; renderChecklist(); });
      $("#ownedFilter").addEventListener("change", () => { state.checkLimit = 60; renderChecklist(); });
      $("#checkMoreBtn").addEventListener("click", () => { state.checkLimit += 80; renderChecklist(); });

      $("#checklist").addEventListener("change", (e) => {
        const inp = e.target.closest("input[data-card]");
        if (!inp) return;
        const num = inp.dataset.card;
        if (inp.checked) state.ownedSet.add(num);
        else state.ownedSet.delete(num);
        saveOwned();
        inp.closest(".ck").classList.toggle("owned", inp.checked);
        updateOwnedProgress();
      });

      updateOwnedProgress();
      renderChecklist();
    } catch (err) {
      $("#flipGrid").innerHTML = '<div class="card loading">Unable to load Card Vault data.</div>';
    }
  }

  function updateOwnedProgress() {
    const total = state.cards510.length || 510;
    const owned = state.ownedSet.size;
    const pct = Math.round((owned / total) * 100);
    $("#ownedCount").textContent = `${owned} / ${total} collected`;
    $("#ownedPct").textContent = `${pct}%`;
    $("#ownedBar").setAttribute("aria-valuenow", String(owned));
    $("#ownedFill").style.width = `${pct}%`;
  }

  function renderChecklist() {
    const q = ($("#cardSearch").value || "").trim().toLowerCase();
    const lane = $("#laneFilter").value;
    const ownMode = $("#ownedFilter").value;

    const filtered = state.cards510.filter((c) => {
      if (lane && c.lane !== lane) return false;
      const isOwned = state.ownedSet.has(c.number);
      if (ownMode === "owned" && !isOwned) return false;
      if (ownMode === "missing" && isOwned) return false;
      if (!q) return true;
      return `${c.number} ${c.subject} ${c.lane}`.toLowerCase().includes(q);
    });

    const shown = filtered.slice(0, state.checkLimit);
    $("#checkSummary").textContent = `Showing ${shown.length} of ${filtered.length} cards`;

    $("#checklist").innerHTML = shown.map((c) => {
      const checked = state.ownedSet.has(c.number);
      return `
        <li>
          <label class="ck${checked ? " owned" : ""}">
            <input type="checkbox" data-card="${esc(c.number)}" ${checked ? "checked" : ""}>
            <span class="box" aria-hidden="true"></span>
            <span class="no">#${esc(c.number)}</span>
            <span class="nm">${esc(c.subject)}</span>
            <span class="ln">${esc(c.lane || "")}</span>
          </label>
        </li>
      `;
    }).join("");

    $("#checkMoreWrap").hidden = shown.length >= filtered.length;
  }

  function openCardModal(card) {
    const modal = $("#cardModal");
    $("#modalTitle").textContent = `#${card.number} · ${card.name}`;
    $("#modalCard").innerHTML = `
      <div class="flip" id="modalFlipCard">
        <div class="flip-inner">
          <div class="face front"><img src="${esc(card.front)}" alt="#${esc(card.number)} ${esc(card.name)} front"></div>
          <div class="face back"><img src="${esc(card.back)}" alt="#${esc(card.number)} ${esc(card.name)} back"></div>
        </div>
      </div>
    `;
    modal.hidden = false;
  }

  // Watch (YouTube) & O.T.G Radio
  let allVideos = FALLBACK_VIDEOS;
  let activeVideoId = "";
  let activeVideoChannel = "all";

  function selectVideo(v) {
    if (!v) return;
    activeVideoId = v.id;
    $("#ytPlayer").src = `https://www.youtube-nocookie.com/embed/${v.id}?rel=0`;
    $("#playerTitle").textContent = v.title;
    const chEl = $("#playerChannel");
    if (chEl) chEl.textContent = `${v.channel} (${v.handle})`;
    const ytLink = $("#playerYtLink");
    if (ytLink) ytLink.href = `https://www.youtube.com/watch?v=${v.id}`;
    $$(".video", $("#videoGrid")).forEach((b) => {
      b.classList.toggle("active", b.dataset.vid === v.id);
    });
  }

  function renderVideos() {
    const grid = $("#videoGrid");
    const list = activeVideoChannel === "all"
      ? allVideos
      : allVideos.filter((v) => v.key === activeVideoChannel);
    grid.innerHTML = list.map((v) => `
      <button class="video${v.id === activeVideoId ? " active" : ""}" type="button" data-vid="${esc(v.id)}">
        <div class="thumb">
          <img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy">
          <div class="play"><span></span></div>
        </div>
        <span class="vt">${esc(v.title)}</span>
        <span class="vc">${esc(v.channel)} · ${esc(v.handle)}</span>
      </button>
    `).join("");
  }

  async function initVideos() {
    const grid = $("#videoGrid");
    const pills = $("#videoChannelPills");

    try {
      const res = await fetch("data/videos.json");
      if (res.ok) {
        const payload = await res.json();
        if (Array.isArray(payload.videos) && payload.videos.length) {
          allVideos = payload.videos;
        }
      }
    } catch (e) {}

    selectVideo(allVideos[0]);
    renderVideos();

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-vid]");
      if (!btn) return;
      const found = allVideos.find((v) => v.id === btn.dataset.vid);
      if (found) selectVideo(found);
    });

    if (pills) {
      pills.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-vch]");
        if (!btn) return;
        activeVideoChannel = btn.dataset.vch;
        $$("[data-vch]", pills).forEach((b) => {
          const a = b.dataset.vch === activeVideoChannel;
          b.classList.toggle("active", a);
          b.setAttribute("aria-selected", String(a));
        });
        renderVideos();
      });
    }
  }

  // Store & 2027 Library
  function initStore() {
    const promo = $("#holidayPromoBadge");
    if (promo && Date.now() <= HOLIDAY50_END_MS) {
      promo.hidden = false;
    }

    $("#storeGrid").innerHTML = STORE_PRODUCTS.map((p) => `
      <a class="product" href="${esc(p.url)}" target="_blank" rel="noopener">
        <span class="pk">${esc(p.kind)}</span>
        <strong>${esc(p.name)}</strong>
        <span class="pp">${esc(p.price)}</span>
        <span class="pdesc">${esc(p.desc)}</span>
        <span class="pg">Get it on Gumroad &rarr;</span>
      </a>
    `).join("");

    $("#followGrid").innerHTML = FOLLOW_GROUPS.map((g) => `
      <div class="follow-group">
        <h3>${esc(g.title)}</h3>
        ${g.links.map((l) => `
          <a class="follow-link" href="${esc(l.url)}" target="_blank" rel="noopener">
            <div>
              <div><strong>${esc(l.name)}</strong></div>
              <div class="fh">${esc(l.handle)}</div>
            </div>
            <span class="go">&rarr;</span>
          </a>
        `).join("")}
      </div>
    `).join("");
  }

  // Modals
  function initModals() {
    $$(".modal").forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target.hasAttribute("data-close")) modal.hidden = true;
      });
    });
    $("#modalFlip").addEventListener("click", () => {
      const fc = $("#modalFlipCard");
      if (fc) fc.classList.toggle("flipped");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        $$(".modal").forEach((m) => { m.hidden = true; });
      }
    });
  }

  // PWA Install & Service Worker
  function initPWA() {
    const triggers = $$(".install-trigger");
    const banner = $("#installBanner");
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;

    if (!isStandalone) {
      triggers.forEach((b) => { b.hidden = false; });
    }

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      state.deferredPrompt = e;
      triggers.forEach((b) => { b.hidden = false; });
      try {
        if (!localStorage.getItem("otg_install_dismissed")) banner.hidden = false;
      } catch (err) {}
    });

    async function handleInstall() {
      if (state.deferredPrompt) {
        state.deferredPrompt.prompt();
        await state.deferredPrompt.userChoice;
        state.deferredPrompt = null;
        banner.hidden = true;
        return;
      }
      $("#installSteps").innerHTML = `
        <h4>iPhone &amp; iPad (Safari)</h4>
        <ol class="install-steps">
          <li>Tap the <strong>Share</strong> button in Safari.</li>
          <li>Scroll and choose <strong>Add to Home Screen</strong>.</li>
          <li>Tap <strong>Add</strong> to install The O.T.G Network app.</li>
        </ol>
        <h4>Android &amp; Desktop (Chrome / Edge)</h4>
        <ol class="install-steps">
          <li>Open your browser menu or address bar install icon.</li>
          <li>Select <strong>Install App</strong> or <strong>Add to Home Screen</strong>.</li>
        </ol>
      `;
      $("#installModal").hidden = false;
    }

    triggers.forEach((b) => b.addEventListener("click", handleInstall));
    $("#installAction").addEventListener("click", handleInstall);
    $("#installDismiss").addEventListener("click", () => {
      banner.hidden = true;
      try { localStorage.setItem("otg_install_dismissed", "1"); } catch (e) {}
    });

    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      });
    }
  }


  // ---------- Native in-app story reader ----------
  const storyCache = new Map();
  let storyToken = 0;

  function siteNameForUrl(url) {
    try {
      const host = new URL(url).hostname.replace(/^www\./, "");
      const hit = NETWORK_SITES.find((s) => s.key !== "all" && new URL(s.url).hostname.replace(/^www\./, "") === host);
      return hit ? hit.name : "The O.T.G Network";
    } catch (e) { return "The O.T.G Network"; }
  }

  function isOtgStoryUrl(url) {
    try {
      const u = new URL(url);
      if (u.protocol !== "https:") return false;
      const host = u.hostname.replace(/^www\./, "");
      const known = NETWORK_SITES.some((s) => new URL(s.url).hostname.replace(/^www\./, "") === host);
      return known && /\/\d{4}\/\d{2}\/.+\.html$/.test(u.pathname);
    } catch (e) { return false; }
  }

  function jsonp(url, timeoutMs = 12000) {
    return new Promise((resolve, reject) => {
      const cb = "otgJsonp" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      const s = document.createElement("script");
      let done = false;
      const cleanup = () => { done = true; clearTimeout(timer); delete window[cb]; s.remove(); };
      const timer = setTimeout(() => { if (!done) { cleanup(); reject(new Error("timeout")); } }, timeoutMs);
      window[cb] = (data) => { cleanup(); resolve(data); };
      s.onerror = () => { if (!done) { cleanup(); reject(new Error("load failed")); } };
      s.src = url + (url.includes("?") ? "&" : "?") + "callback=" + cb;
      s.async = true;
      document.head.appendChild(s);
    });
  }

  async function fetchStory(url) {
    if (storyCache.has(url)) return storyCache.get(url);
    const u = new URL(url);
    const feed = `https://${u.hostname}/feeds/posts/default?alt=json-in-script&max-results=1&path=${encodeURIComponent(u.pathname)}`;
    const data = await jsonp(feed);
    const entry = data?.feed?.entry?.[0];
    if (!entry) throw new Error("not found");
    const story = {
      title: entry.title?.$t || "",
      html: entry.content?.$t || entry.summary?.$t || "",
      published: entry.published?.$t || "",
      tags: (entry.category || []).map((c) => c.term).filter(Boolean)
    };
    storyCache.set(url, story);
    return story;
  }

  // Allowlist sanitizer: keeps readable article markup, drops scripts, iframes, embeds, styles and handlers.
  const ALLOWED_TAGS = new Set(["P","H2","H3","H4","H5","H6","UL","OL","LI","A","IMG","STRONG","B","EM","I","U","BLOCKQUOTE","BR","HR","FIGURE","FIGCAPTION","TABLE","THEAD","TBODY","TR","TH","TD","DIV","SPAN","SUP","SUB","SMALL","DL","DT","DD","DETAILS","SUMMARY","TIME","MARK","CODE","PRE"]);
  const DROP_TAGS = new Set(["SCRIPT","STYLE","IFRAME","OBJECT","EMBED","FORM","INPUT","BUTTON","LINK","META","NOSCRIPT","SVG","CANVAS","VIDEO","AUDIO","SOURCE","TEMPLATE","BASE"]);

  function sanitizeStoryHtml(rawHtml, storyUrl) {
    const doc = new DOMParser().parseFromString(`<div id="otgRoot">${rawHtml}</div>`, "text/html");
    const root = doc.getElementById("otgRoot");
    const walk = (node) => {
      Array.from(node.children).forEach((el) => {
        const tag = el.tagName.toUpperCase();
        if (DROP_TAGS.has(tag)) { el.remove(); return; }
        walk(el);
        if (!ALLOWED_TAGS.has(tag)) { el.replaceWith(...Array.from(el.childNodes)); return; }
        Array.from(el.attributes).forEach((a) => {
          const n = a.name.toLowerCase();
          const keep = n === "href" || n === "src" || n === "alt" || n === "title" || n === "colspan" || n === "rowspan";
          if (!keep) el.removeAttribute(a.name);
        });
        if (tag === "A") {
          const href = el.getAttribute("href") || "";
          if (!/^https?:\/\//i.test(href) && !href.startsWith("#")) { el.removeAttribute("href"); }
          else { el.setAttribute("target", "_blank"); el.setAttribute("rel", "noopener"); }
        }
        if (tag === "IMG") {
          let src = el.getAttribute("src") || "";
          if (src.startsWith("//")) src = "https:" + src;
          if (!/^https?:\/\//i.test(src)) { el.remove(); return; }
          el.setAttribute("src", src.replace(/^http:\/\//i, "https://"));
          el.setAttribute("loading", "lazy");
          el.setAttribute("referrerpolicy", "no-referrer-when-downgrade");
        }
      });
    };
    walk(root);
    // Drop an opening image that just repeats the leader image (shown in the hero)
    return root.innerHTML;
  }

  function setReaderOpenLinks(url, site) {
    const label = `Open on ${site} \u2197`;
    ["#readerOpenTop", "#readerOpen"].forEach((sel) => {
      const a = $(sel);
      if (a) { a.href = url; a.textContent = label; }
    });
  }

  function renderReaderFallback(url, site, message) {
    $("#readerBody").innerHTML = `<div class="reader-note"><p>${esc(message)}</p><p><a class="btn btn-gold" href="${esc(url)}" target="_blank" rel="noopener">Open on ${esc(site)} \u2197</a></p></div>`;
  }

  async function openStory(meta, push) {
    const url = meta.url;
    if (!isOtgStoryUrl(url)) { window.open(url, "_blank", "noopener"); return; }
    const site = meta.site || siteNameForUrl(url);
    if (push) {
      history.pushState({ otgStory: true }, "", "#story=" + encodeURIComponent(url));
    }
    if (state.tab !== "story") switchTab("story", false);
    const token = ++storyToken;
    $("#readerSite").textContent = site;
    $("#readerTitle").textContent = meta.title || "Loading story\u2026";
    $("#readerMeta").textContent = meta.date ? formatDateShort(meta.date) : "";
    setReaderOpenLinks(url, site);
    const hero = $("#readerHero");
    const heroImg = $("#readerHeroImg");
    if (meta.img) { heroImg.src = meta.img; heroImg.alt = meta.title || ""; hero.hidden = false; }
    else { hero.hidden = true; heroImg.removeAttribute("src"); }
    const tagsEl = $("#readerTags");
    const showTags = (tags) => {
      tagsEl.innerHTML = (tags || []).slice(0, 12).map((t) => `<span class="tag">${esc(t)}</span>`).join("");
    };
    showTags(meta.tags || []);
    $("#readerBody").innerHTML = '<p class="muted">Loading the full story\u2026</p>';
    document.title = (meta.title ? meta.title + " | " : "") + "The O.T.G Network App";
    try {
      const story = await fetchStory(url);
      if (token !== storyToken) return;
      if (story.title) $("#readerTitle").textContent = story.title;
      if (story.published && !meta.date) $("#readerMeta").textContent = formatDateShort(story.published);
      if (story.tags && story.tags.length) showTags(story.tags);
      let clean = sanitizeStoryHtml(story.html, url);
      // Avoid showing the leader image twice (hero + first body image)
      const heroSrc = !hero.hidden ? (heroImg.getAttribute("src") || "") : "";
      const imgKey = (s) => { try { const p = new URL(s, location.href).pathname.split("/"); return p[p.length - 1] + "|" + p.slice(0, -2).join("/"); } catch (e) { return s; } };
      if (heroSrc) {
        const tmp = document.createElement("div");
        tmp.innerHTML = clean;
        const firstImg = tmp.querySelector("img");
        if (firstImg && imgKey(firstImg.getAttribute("src") || "") === imgKey(heroSrc)) {
          const parent = firstImg.parentElement;
          firstImg.remove();
          if (parent && parent !== tmp && !parent.textContent.trim() && !parent.querySelector("img")) parent.remove();
          clean = tmp.innerHTML;
        }
      } else {
        const tmp = document.createElement("div");
        tmp.innerHTML = clean;
        const firstImg = tmp.querySelector("img");
        if (firstImg) {
          heroImg.src = firstImg.getAttribute("src");
          heroImg.alt = firstImg.getAttribute("alt") || "";
          hero.hidden = false;
          const parent = firstImg.parentElement;
          firstImg.remove();
          if (parent && parent !== tmp && !parent.textContent.trim() && !parent.querySelector("img")) parent.remove();
          clean = tmp.innerHTML;
        }
      }
      if (clean.replace(/<[^>]+>/g, "").trim() || /<img/i.test(clean)) $("#readerBody").innerHTML = clean;
      else renderReaderFallback(url, site, "This story is best read on the original blog.");
    } catch (err) {
      if (token !== storyToken) return;
      renderReaderFallback(url, site, navigator.onLine === false
        ? "You appear to be offline. Reconnect to read this story here, or open it on the blog."
        : "The full story could not be loaded inside the app right now. You can read it directly on the blog.");
    }
  }

  function openStoryFromHash() {
    const url = storyUrlFromHash(location.hash);
    if (!url || !isOtgStoryUrl(url)) { switchTab("home", true); return; }
    const known = state.feedItems.find((it) => it.l === url);
    openStory({
      url,
      title: known?.t || "",
      site: known?.s || siteNameForUrl(url),
      img: known?.th || "",
      date: known?.d || "",
      tags: known?.tags || []
    }, false);
  }

  function readerBack() {
    if (history.state && history.state.otgStory) { history.back(); return; }
    switchTab("home", true);
  }

  function initStoryReader() {
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[data-story]");
      if (!a) return;
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const url = a.dataset.story;
      if (!isOtgStoryUrl(url)) return;
      e.preventDefault();
      openStory({
        url,
        title: a.dataset.title || "",
        site: a.dataset.site || "",
        img: a.dataset.img || "",
        date: a.dataset.date || "",
        tags: (a.dataset.tags || "").split("|").filter(Boolean)
      }, true);
    });
    $("#readerBack").addEventListener("click", readerBack);
    $("#readerBackBottom").addEventListener("click", readerBack);
    window.addEventListener("popstate", () => {
      applyRoute();
    });
  }

  // ---------- Explore Everything panel ----------
  function initExplore() {
    const panel = $("#explorePanel");
    if (!panel) return;
    const appItems = [
      { tab: "home", name: "Network Hub", desc: "Live stories from all 18 blogs" },
      { tab: "today", name: "Today in O.T.G History", desc: "Perpetual Almanac, all 366 days" },
      { tab: "vault", name: "O.T.G Archives Card Vault", desc: "26-card showcase & 510-card checklist" },
      { tab: "radio", name: "Watch & O.T.G Radio", desc: "Paris Eighty & Supply The Work videos" },
      { tab: "store", name: "2027 Library & Store", desc: "Blueprints, bundles, Almanac & cards" }
    ];
    const hubs = [
      { name: "O.T.G Radio", desc: "Live stream hub", url: "https://www.theotgnetwork.com/p/the-otg-radio.html" },
      { name: "O.T.G Wiki", desc: "Artist, history & culture profiles", url: "https://www.theotgnetwork.com/p/the-otg-wiki.html" },
      { name: "O.T.G News on Substack", desc: "Newsletter", url: "https://brotherotg.substack.com" },
      { name: "YouTube \u00b7 Paris Eighty", desc: "@ParisEighty", url: "https://www.youtube.com/@ParisEighty" },
      { name: "YouTube \u00b7 Supply The Work", desc: "@SupplyTheWorkTV", url: "https://www.youtube.com/@SupplyTheWorkTV" },
      { name: "The O.T.G Perpetual Almanac (2027)", desc: "Gumroad", url: "https://charlesparismusic.gumroad.com/l/zdqvkb" },
      { name: "O.T.G Archives Card Vault", desc: "Free 5-Card Pack on Gumroad", url: "https://charlesparismusic.gumroad.com/l/deigre" },
      { name: "Official Gumroad Store", desc: "All O.T.G products", url: "https://charlesparismusic.gumroad.com" }
    ];
    $("#exploreApp").innerHTML = appItems.map((i) => `
      <button class="explore-item" type="button" data-explore-tab="${i.tab}"><strong>${esc(i.name)}</strong><span>${esc(i.desc)}</span></button>
    `).join("");
    $("#exploreHubs").innerHTML = hubs.map((h) => `
      <a class="explore-item" href="${esc(h.url)}" target="_blank" rel="noopener"><strong>${esc(h.name)} \u2197</strong><span>${esc(h.desc)}</span></a>
    `).join("");
    $("#exploreBlogs").innerHTML = NETWORK_SITES.filter((s) => s.key !== "all").map((s) => `
      <a class="explore-item" href="${esc(s.url)}" target="_blank" rel="noopener"><strong>${esc(s.name)} \u2197</strong><span>${esc(s.desc)}</span></a>
    `).join("");

    const open = () => { panel.hidden = false; document.body.classList.add("no-scroll"); $(".explore-panel", panel)?.scrollTo(0, 0); };
    const close = () => { panel.hidden = true; document.body.classList.remove("no-scroll"); };
    $$(".explore-trigger").forEach((b) => b.addEventListener("click", open));
    panel.addEventListener("click", (e) => {
      if (e.target.closest("[data-explore-close]")) { close(); return; }
      const t = e.target.closest("[data-explore-tab]");
      if (t) { close(); switchTab(t.dataset.exploreTab, true); return; }
      if (e.target.closest("a.explore-item")) close();
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) close(); });
  }


  // =====================================================================
  // Upgrades: deep links, saved stories, share, global search, live player
  // =====================================================================
  const APP_BASE = "https://app.theotgnetwork.com/";
  const SAVED_KEY = "otg_saved_stories";
  const LIVE_CHANNELS = {
    p80: { id: "UCz4GDiCOWci-3ihX5ZyiXlA", name: "Paris Eighty" },
    stw: { id: "UC1P8gP58ncgN96QA28Buwug", name: "Supply The Work" }
  };
  let currentStory = null;
  let currentModalCard = null;
  let pendingCardId = "";
  let sampleCards = [];
  let routeReady = false;

  function appLink(hash) {
    return APP_BASE + (hash ? "#" + hash : "");
  }

  // ---------- Toast ----------
  let toastTimer = 0;
  function showToast(msg) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { t.hidden = true; }, 2200);
  }

  // ---------- Share ----------
  async function shareLink(title, text, url) {
    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(url);
        copied = true;
      }
    } catch (e) {}
    if (!copied) {
      try {
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        copied = document.execCommand("copy");
        ta.remove();
      } catch (e) {}
    }
    showToast(copied ? "Link copied" : url);
  }

  // ---------- Saved stories ----------
  function loadSaved() {
    try {
      const arr = JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
      return Array.isArray(arr) ? arr.filter((s) => s && s.url) : [];
    } catch (e) { return []; }
  }
  function storeSaved(list) {
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(list)); } catch (e) {}
  }
  function isSaved(url) {
    return loadSaved().some((s) => s.url === url);
  }
  function storyMetaForUrl(url) {
    const it = state.feedItems.find((x) => x.l === url);
    if (it) return { url, title: it.t || "", site: it.s || siteNameForUrl(url), img: it.th || "", date: it.d || "", tags: it.tags || [] };
    const sv = loadSaved().find((x) => x.url === url);
    if (sv) return sv;
    if (currentStory && currentStory.url === url) return currentStory;
    return { url, title: "", site: siteNameForUrl(url), img: "", date: "", tags: [] };
  }
  function toggleSaved(meta) {
    if (!meta || !meta.url) return false;
    const list = loadSaved();
    const idx = list.findIndex((s) => s.url === meta.url);
    let nowSaved;
    if (idx >= 0) { list.splice(idx, 1); nowSaved = false; }
    else {
      list.unshift({ url: meta.url, title: meta.title || "", site: meta.site || siteNameForUrl(meta.url), img: meta.img || "", date: meta.date || "", tags: meta.tags || [], savedAt: Date.now() });
      nowSaved = true;
    }
    storeSaved(list);
    refreshSavedUI();
    showToast(nowSaved ? "Saved to your stories" : "Removed from Saved");
    return nowSaved;
  }
  function saveBtnHtml(url, cls) {
    const on = isSaved(url);
    return '<button class="' + cls + (on ? " is-saved" : "") + '" type="button" data-save="' + esc(url) + '" aria-pressed="' + on + '" aria-label="' + (on ? "Remove from Saved" : "Save story") + '" title="' + (on ? "Saved" : "Save") + '">' + (on ? "&#9733;" : "&#9734;") + "</button>";
  }
  function refreshSavedUI() {
    const n = loadSaved().length;
    $$("[data-saved-count]").forEach((el) => { el.textContent = String(n); });
    $$("[data-save]").forEach((b) => {
      const on = isSaved(b.dataset.save);
      b.classList.toggle("is-saved", on);
      b.setAttribute("aria-pressed", String(on));
      b.setAttribute("aria-label", on ? "Remove from Saved" : "Save story");
      b.innerHTML = on ? "&#9733;" : "&#9734;";
    });
    $$(".save-toggle").forEach((b) => {
      const on = currentStory ? isSaved(currentStory.url) : false;
      b.classList.toggle("is-saved", on);
      b.setAttribute("aria-pressed", String(on));
      b.innerHTML = on ? "&#9733; Saved" : "&#9734; Save";
    });
    const pill = $("#savedPill");
    if (pill) {
      pill.classList.toggle("is-on", Boolean(state.feedSavedOnly));
      pill.setAttribute("aria-pressed", String(Boolean(state.feedSavedOnly)));
      pill.innerHTML = (state.feedSavedOnly ? "&#9733;" : "&#9734;") + ' Saved (<span data-saved-count>' + n + "</span>)";
    }
  }

  function renderSavedFeed() {
    const list = loadSaved();
    const q = state.feedQuery;
    const filtered = list.filter((s) => !q || ((s.title || "") + " " + (s.site || "")).toLowerCase().includes(q));
    $("#feedStatus").textContent = list.length
      ? "Saved stories: " + filtered.length + " of " + list.length + " (saved on this device)"
      : "No saved stories yet. Tap the star on any story to save it here.";
    $("#feedMoreWrap").hidden = true;
    if (!filtered.length) {
      $("#postGrid").innerHTML = '<div class="card loading">' + (list.length ? "No saved stories match this search." : "No saved stories yet. Tap &#9734; on any story card to save it for later. No login needed.") + "</div>";
      return;
    }
    $("#postGrid").innerHTML = filtered.map((s) => {
      const hasImg = Boolean(s.img);
      return '<div class="post-wrap">' +
        '<a class="post" href="' + esc(s.url) + '" data-story="' + esc(s.url) + '" data-site="' + esc(s.site || "") + '" data-title="' + esc(s.title || "") + '" data-img="' + esc(s.img || "") + '" data-date="' + esc(s.date || "") + '" data-tags="' + esc((s.tags || []).join("|")) + '">' +
          '<div class="pthumb"><img src="' + esc(hasImg ? s.img : "assets/p80-logo.png") + '" class="' + (hasImg ? "" : "logo-fallback") + '" alt="" loading="lazy" onerror="this.src=\'assets/p80-logo.png\';this.classList.add(\'logo-fallback\')"></div>' +
          '<div class="post-body"><span class="post-site">' + esc(s.site || "O.T.G Network") + "</span><h4>" + esc(s.title || s.url) + '</h4><span class="pd">' + esc(formatDateShort(s.date)) + "</span></div>" +
        "</a>" + saveBtnHtml(s.url, "save-btn") + "</div>";
    }).join("");
  }

  // Wrap rendered story cards with a Save button (runs after each renderFeed)
  const _renderFeedBase = renderFeed;
  renderFeed = function () {
    if (state.feedSavedOnly) { renderSavedFeed(); refreshSavedUI(); return; }
    _renderFeedBase();
    $$("#postGrid a.post").forEach((a) => {
      if (a.parentElement && a.parentElement.classList.contains("post-wrap")) return;
      const wrap = document.createElement("div");
      wrap.className = "post-wrap";
      a.replaceWith(wrap);
      wrap.appendChild(a);
      wrap.insertAdjacentHTML("beforeend", saveBtnHtml(a.dataset.story || a.getAttribute("href"), "save-btn"));
    });
    refreshSavedUI();
  };

  function decoratePopular() {
    $$("#popularGrid a.pop-card").forEach((a) => {
      if (a.parentElement && a.parentElement.classList.contains("pop-wrap")) return;
      const wrap = document.createElement("div");
      wrap.className = "post-wrap pop-wrap";
      a.replaceWith(wrap);
      wrap.appendChild(a);
      wrap.insertAdjacentHTML("beforeend", saveBtnHtml(a.dataset.story || a.getAttribute("href"), "save-btn"));
    });
    refreshSavedUI();
  }

  function initSaved() {
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-save]");
      if (!b) return;
      e.preventDefault();
      e.stopPropagation();
      toggleSaved(storyMetaForUrl(b.dataset.save));
      if (state.feedSavedOnly) renderFeed();
      if (!$("#searchPanel").hidden) runGlobalSearch();
    }, true);

    const pill = $("#savedPill");
    if (pill) pill.addEventListener("click", () => {
      state.feedSavedOnly = !state.feedSavedOnly;
      state.feedLimit = 18;
      renderFeed();
    });

    ["#readerSave", "#readerSaveBottom"].forEach((sel) => {
      const b = $(sel);
      if (b) b.addEventListener("click", () => {
        if (!currentStory) return;
        const title = $("#readerTitle").textContent.trim();
        toggleSaved(Object.assign({}, currentStory, { title: currentStory.title || title }));
      });
    });
    refreshSavedUI();
  }

  // ---------- Deep links ----------
  function parseRoute() {
    const rawHash = (location.hash || "").replace(/^#/, "");
    const lower = rawHash.toLowerCase();
    const q = new URLSearchParams(location.search || "");
    const hp = rawHash.includes("=") ? new URLSearchParams(rawHash) : new URLSearchParams();
    const get = (k) => (hp.has(k) ? hp.get(k) : (q.has(k) ? q.get(k) : null));
    const route = { tab: "home", story: "", today: "", card: "", live: false };
    const story = get("story");
    const today = get("today");
    const card = get("card");
    const tab = get("tab");
    if (story) { route.tab = "story"; route.story = story; }
    else if (today) { route.tab = "today"; route.today = today; }
    else if (card) { route.tab = "vault"; route.card = card; }
    else if (tab) {
      const t = tab.toLowerCase();
      route.tab = TABS.some((x) => x.id === t) ? t : (t === "watch" ? "radio" : "home");
    } else {
      route.tab = normalizeHash(location.hash);
    }
    if (get("live") === "1") route.live = true;
    if (lower === "story" ) route.tab = "home";
    return route;
  }

  function applyTodayParam(md) {
    const m = /^(\d{1,2})-(\d{1,2})$/.exec(String(md || "").trim());
    if (!m) return;
    const mm = Number(m[1]);
    const dd = Number(m[2]);
    if (mm < 1 || mm > 12 || dd < 1 || dd > MONTHS[mm - 1].days) return;
    state.almanacMonth = mm;
    state.almanacDay = dd;
    state.almanacCategory = "all";
    state.almanacShowAll = false;
    const mp = $("#monthPick");
    const dp = $("#dayPick");
    if (mp && dp) {
      mp.value = String(mm);
      let opts = "";
      for (let d = 1; d <= MONTHS[mm - 1].days; d++) opts += '<option value="' + d + '">' + d + "</option>";
      dp.innerHTML = opts;
      dp.value = String(dd);
    }
  }

  function applyRoute() {
    const route = parseRoute();
    if (route.today) applyTodayParam(route.today);
    pendingCardId = route.card || "";
    if (route.tab === "story") {
      const url = route.story;
      if (!url || !isOtgStoryUrl(url)) {
        if (url && /^https:\/\//i.test(url)) {
          switchTab("story", false);
          const site = siteNameForUrl(url);
          currentStory = { url, title: "", site, img: "", date: "", tags: [] };
          $("#readerSite").textContent = site;
          $("#readerTitle").textContent = "Story";
          $("#readerMeta").textContent = "";
          $("#readerHero").hidden = true;
          setReaderOpenLinks(url, site);
          renderReaderFallback(url, site, "This link opens on its original site.");
          return;
        }
        switchTab("home", false);
        return;
      }
      if (state.tab !== "story") switchTab("story", false);
      openStoryFromHashUrl(url);
    } else {
      switchTab(route.tab, false);
    }
    if (route.live) startLivePlayer();
    if (pendingCardId) openCardById(pendingCardId);
  }

  async function openStoryFromHashUrl(url) {
    if (!state.feedLoaded) {
      // Make sure the feed is available so deep-linked stories get their title/image
      try { await loadNetworkFeeds(); } catch (e) {}
    }
    if (storyUrlFromHash(location.hash) !== url && new URLSearchParams(location.search).get("story") !== url) return;
    const known = state.feedItems.find((it) => it.l === url) || loadSaved().find((s) => s.url === url);
    openStory({
      url,
      title: known ? (known.t || known.title || "") : "",
      site: known ? (known.s || known.site || siteNameForUrl(url)) : siteNameForUrl(url),
      img: known ? (known.th || known.img || "") : "",
      date: known ? (known.d || known.date || "") : "",
      tags: known ? (known.tags || []) : []
    }, false);
  }

  // Keep the Today hash in sync so "Share This Day" and the address bar match
  function syncTodayHash() {
    if (state.tab !== "today") return;
    const h = "#today=" + pad2(state.almanacMonth) + "-" + pad2(state.almanacDay);
    if (location.hash !== h) history.replaceState(null, "", h);
  }

  // ---------- Card deep links ----------
  function normCardId(id) {
    const digits = String(id || "").replace(/\D/g, "");
    if (!digits) return String(id || "").trim();
    return String(Number(digits)).padStart(3, "0");
  }

  async function ensureVaultData() {
    if (!state.vaultLoaded) await loadVault();
    if (!sampleCards.length) {
      try { sampleCards = await fetch("data/sample-cards-26.json").then((r) => r.json()); } catch (e) { sampleCards = []; }
    }
    if (!state.cards510.length) {
      try { state.cards510 = await fetch("data/cards-510.json").then((r) => r.json()); } catch (e) {}
    }
  }

  function findSampleCard(id) {
    const n = normCardId(id);
    return sampleCards.find((c) => normCardId(c.number) === n || c.folder === id) || null;
  }

  function openCardModalInfo(card) {
    const modal = $("#cardModal");
    $("#modalTitle").textContent = "#" + card.number + " · " + card.subject;
    $("#modalCard").innerHTML = '<div class="modal-info"><div class="mi-no">#' + esc(card.number) + '</div><div class="mi-name">' + esc(card.subject) + '</div><div class="mi-lane">' + esc(card.lane || "O.T.G Archives") + '</div><p class="muted small" style="margin-top:.6rem">From the 510-card O.T.G Archives Card Vault.</p></div>';
    $("#modalFlip").hidden = true;
    modal.hidden = false;
  }

  async function openCardById(id, push) {
    await ensureVaultData();
    const n = normCardId(id);
    const sample = findSampleCard(id);
    const cat = state.cards510.find((c) => normCardId(c.number) === n);
    if (!sample && !cat) { showToast("Card not found in the Vault"); return; }
    if (sample) { $("#modalFlip").hidden = false; openCardModal(sample); currentModalCard = { id: n, name: sample.name }; }
    else { openCardModalInfo(cat); currentModalCard = { id: n, name: cat.subject }; }
    if (push) history.replaceState(null, "", "#card=" + encodeURIComponent(n));
  }

  const _openCardModalBase = openCardModal;
  openCardModal = function (card) {
    $("#modalFlip").hidden = false;
    _openCardModalBase(card);
    currentModalCard = { id: normCardId(card.number), name: card.name };
  };

  function initCardDeepLinks() {
    // Checklist rows open the card (checkbox still toggles owned)
    $("#checklist").addEventListener("click", (e) => {
      if (e.target.closest("input")) return;
      const label = e.target.closest(".ck");
      if (!label) return;
      const inp = label.querySelector("input[data-card]");
      if (!inp) return;
      e.preventDefault();
      openCardById(inp.dataset.card, true);
    });
    $("#cardModal").addEventListener("click", (e) => {
      if (e.target.hasAttribute("data-close") && /^#card=/.test(location.hash)) {
        history.replaceState(null, "", "#vault");
      }
    });
    $("#modalShare").addEventListener("click", () => {
      if (!currentModalCard) return;
      shareLink(
        "#" + currentModalCard.id + " " + currentModalCard.name + " | O.T.G Archives Card Vault",
        currentModalCard.name + " — O.T.G Archives Card Vault on The O.T.G Network App",
        appLink("card=" + encodeURIComponent(currentModalCard.id))
      );
    });
  }

  // ---------- Share buttons ----------
  function initShareButtons() {
    const shareStory = () => {
      if (!currentStory) return;
      const title = ($("#readerTitle").textContent || currentStory.title || "O.T.G Network story").trim();
      shareLink(title, title + " — via The O.T.G Network App", appLink("story=" + encodeURIComponent(currentStory.url)));
    };
    ["#readerShare", "#readerShareBottom"].forEach((sel) => { const b = $(sel); if (b) b.addEventListener("click", shareStory); });
    const ts = $("#todayShare");
    if (ts) ts.addEventListener("click", () => {
      const md = pad2(state.almanacMonth) + "-" + pad2(state.almanacDay);
      const label = MONTHS[state.almanacMonth - 1].name + " " + state.almanacDay;
      shareLink("Today in O.T.G History · " + label, "Today in O.T.G History for " + label + " — The O.T.G Perpetual Almanac", appLink("today=" + md));
    });
  }

  // Track the story currently open in the reader
  const _openStoryBase = openStory;
  openStory = async function (meta, push) {
    if (isOtgStoryUrl(meta.url)) {
      currentStory = { url: meta.url, title: meta.title || "", site: meta.site || siteNameForUrl(meta.url), img: meta.img || "", date: meta.date || "", tags: meta.tags || [] };
      refreshSavedUI();
    }
    return _openStoryBase(meta, push);
  };

  // ---------- Global search ----------
  let searchScope = "all";
  let searchSeq = 0;

  async function ensureCards() {
    if (state.cards510.length) return state.cards510;
    try { state.cards510 = await fetch("data/cards-510.json").then((r) => r.json()); } catch (e) {}
    return state.cards510;
  }
  async function ensureAlmanacIndex() {
    if (state.almanacSearchIndex) return state.almanacSearchIndex;
    try {
      const res = await fetch("data/almanac/search-index.json");
      if (res.ok) state.almanacSearchIndex = await res.json();
    } catch (e) {}
    return state.almanacSearchIndex || {};
  }

  function openSearch(scope) {
    const panel = $("#searchPanel");
    panel.hidden = false;
    document.body.classList.add("no-scroll");
    if (scope) setSearchScope(scope);
    const inp = $("#globalSearch");
    setTimeout(() => inp.focus(), 30);
    if (!state.feedLoaded) loadNetworkFeeds().then(() => runGlobalSearch()).catch(() => {});
    ensureCards();
    ensureAlmanacIndex();
    runGlobalSearch();
  }
  function closeSearch() {
    $("#searchPanel").hidden = true;
    document.body.classList.remove("no-scroll");
  }
  function setSearchScope(scope) {
    searchScope = scope;
    $$("[data-scope]").forEach((b) => {
      const on = b.dataset.scope === scope;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }

  function storyResultHtml(s) {
    const url = s.url || s.l;
    const img = s.img || s.th || "";
    return '<div class="gr-item" role="button" tabindex="0" data-gr-story="' + esc(url) + '" data-title="' + esc(s.title || s.t || "") + '" data-site="' + esc(s.site || s.s || "") + '" data-img="' + esc(img) + '" data-date="' + esc(s.date || s.d || "") + '">' +
      '<span class="gr-thumb"><img src="' + esc(img || "assets/p80-logo.png") + '" alt="" loading="lazy" onerror="this.src=\'assets/p80-logo.png\'"></span>' +
      '<span class="gr-text"><strong>' + esc(s.title || s.t || url) + "</strong><span>" + esc(s.site || s.s || siteNameForUrl(url)) + (formatDateShort(s.date || s.d) ? " · " + esc(formatDateShort(s.date || s.d)) : "") + "</span></span>" +
      saveBtnHtml(url, "gr-save") + "</div>";
  }

  async function runGlobalSearch() {
    const seq = ++searchSeq;
    const q = ($("#globalSearch").value || "").trim().toLowerCase();
    const out = $("#globalResults");
    const status = $("#globalSearchStatus");

    if (searchScope === "saved") {
      const list = loadSaved().filter((s) => !q || ((s.title || "") + " " + (s.site || "")).toLowerCase().includes(q));
      status.textContent = list.length ? list.length + " saved " + (list.length === 1 ? "story" : "stories") : "No saved stories yet. Tap ☆ on any story to save it.";
      out.innerHTML = list.length ? '<div class="gr-group"><h3>Saved Stories</h3>' + list.map(storyResultHtml).join("") + "</div>" : '<div class="gr-empty">Nothing saved yet.</div>';
      return;
    }
    if (q.length < 2) {
      status.textContent = "Type at least 2 letters to search all 18 blogs, 366 days of history, and 510 cards.";
      out.innerHTML = "";
      return;
    }
    const terms = q.split(/\s+/).filter(Boolean);
    const match = (hay) => { const h = hay.toLowerCase(); return terms.every((t) => h.includes(t)); };
    let html = "";
    let counts = [];

    if (searchScope === "all" || searchScope === "stories") {
      const saved = loadSaved();
      const pool = state.feedItems.slice();
      saved.forEach((s) => { if (!pool.some((it) => it.l === s.url)) pool.push({ l: s.url, t: s.title, s: s.site, th: s.img, d: s.date, tags: s.tags }); });
      const hits = pool.filter((it) => match((it.t || "") + " " + (it.s || "") + " " + (it.tags || []).join(" "))).slice(0, searchScope === "stories" ? 40 : 12);
      counts.push(hits.length + " stories");
      if (hits.length) html += '<div class="gr-group"><h3>Stories</h3>' + hits.map(storyResultHtml).join("") + "</div>";
    }
    if (searchScope === "all" || searchScope === "today") {
      const idx = await ensureAlmanacIndex();
      if (seq !== searchSeq) return;
      const hits = [];
      for (const [md, entries] of Object.entries(idx)) {
        const matched = (entries || []).filter((s) => match(String(s)));
        if (matched.length) hits.push({ md, matched });
        if (hits.length >= (searchScope === "today" ? 40 : 10)) break;
      }
      counts.push(hits.length + " history days");
      if (hits.length) {
        html += '<div class="gr-group"><h3>Today in O.T.G History</h3>' + hits.map((h) => {
          const [mm, dd] = h.md.split("-").map(Number);
          const label = MONTHS[mm - 1].name + " " + dd;
          return '<button class="gr-item" type="button" data-gr-today="' + esc(h.md) + '"><span class="gr-thumb gr-badge">' + esc(MONTHS[mm - 1].name.slice(0, 3)) + " " + dd + '</span><span class="gr-text"><strong>' + esc(label) + "</strong><span>" + esc(h.matched.slice(0, 3).join(" · ")) + '</span></span><span class="gr-go">&rarr;</span></button>';
        }).join("") + "</div>";
      }
    }
    if (searchScope === "all" || searchScope === "cards") {
      const cards = await ensureCards();
      if (seq !== searchSeq) return;
      const hits = cards.filter((c) => match(c.number + " " + c.subject + " " + (c.lane || ""))).slice(0, searchScope === "cards" ? 60 : 12);
      counts.push(hits.length + " cards");
      if (hits.length) {
        html += '<div class="gr-group"><h3>O.T.G Archives Card Vault</h3>' + hits.map((c) =>
          '<button class="gr-item" type="button" data-gr-card="' + esc(c.number) + '"><span class="gr-thumb gr-badge">#' + esc(c.number) + '</span><span class="gr-text"><strong>' + esc(c.subject) + "</strong><span>" + esc(c.lane || "O.T.G Archives") + '</span></span><span class="gr-go">&rarr;</span></button>'
        ).join("") + "</div>";
      }
    }
    if (seq !== searchSeq) return;
    status.textContent = html ? "Results: " + counts.join(" · ") : "No matches for “" + q + "”.";
    out.innerHTML = html || '<div class="gr-empty">No matches. Try an artist, album, film, or card number.</div>';
  }

  function initGlobalSearch() {
    $$(".search-trigger").forEach((b) => b.addEventListener("click", () => openSearch()));
    const hs = $("#homeSearchBtn");
    if (hs) hs.addEventListener("click", () => openSearch());
    const panel = $("#searchPanel");
    $("#globalSearch").addEventListener("input", () => runGlobalSearch());
    panel.addEventListener("click", (e) => {
      if (e.target.closest("[data-search-close]")) { closeSearch(); return; }
      const sc = e.target.closest("[data-scope]");
      if (sc) { setSearchScope(sc.dataset.scope); runGlobalSearch(); return; }
      if (e.target.closest("[data-save]")) return;
      const st = e.target.closest("[data-gr-story]");
      if (st) {
        closeSearch();
        const url = st.dataset.grStory;
        if (!isOtgStoryUrl(url)) { window.open(url, "_blank", "noopener"); return; }
        openStory({ url, title: st.dataset.title || "", site: st.dataset.site || "", img: st.dataset.img || "", date: st.dataset.date || "", tags: [] }, true);
        return;
      }
      const td = e.target.closest("[data-gr-today]");
      if (td) {
        closeSearch();
        applyTodayParam(td.dataset.grToday);
        history.pushState(null, "", "#today=" + td.dataset.grToday);
        switchTab("today", false);
        return;
      }
      const cd = e.target.closest("[data-gr-card]");
      if (cd) {
        closeSearch();
        switchTab("vault", false);
        openCardById(cd.dataset.grCard, true);
      }
    });
    panel.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const st = e.target.closest("[data-gr-story]");
        if (st) st.click();
      }
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) closeSearch(); });
  }

  // ---------- Live mini-player ----------
  const liveState = { src: "p80", open: false, collapsed: false, clipIndex: 0 };

  function liveSourceInfo(src) {
    if (src === "clips") {
      const v = allVideos[liveState.clipIndex % Math.max(allVideos.length, 1)] || FALLBACK_VIDEOS[0];
      return {
        embed: "https://www.youtube.com/embed/" + v.id + "?autoplay=1&rel=0",
        title: "Latest Clips · " + v.title,
        yt: "https://www.youtube.com/watch?v=" + v.id
      };
    }
    const ch = LIVE_CHANNELS[src] || LIVE_CHANNELS.p80;
    return {
      embed: "https://www.youtube.com/embed/live_stream?channel=" + ch.id + "&autoplay=1&rel=0",
      title: "O.T.G Radio · " + ch.name + " Live",
      yt: "https://www.youtube.com/channel/" + ch.id + "/live"
    };
  }

  function updatePlayerSpace() {
    const mp = $("#miniPlayer");
    const h = mp.hidden ? 0 : mp.offsetHeight + 8;
    document.documentElement.style.setProperty("--player-space", h + "px");
    document.body.classList.toggle("player-open", !mp.hidden);
  }

  function setLiveSource(src, force) {
    if (!LIVE_CHANNELS[src] && src !== "clips") src = "p80";
    const frame = $("#mpFrame");
    if (liveState.src === src && frame.getAttribute("src") && !force) return;
    liveState.src = src;
    const info = liveSourceInfo(src);
    frame.src = info.embed;
    $("#mpTitle").textContent = info.title;
    $("#mpYtLink").href = info.yt;
    $$("[data-live-src]").forEach((b) => {
      const on = b.dataset.liveSrc === src;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }

  function startLivePlayer(src) {
    const mp = $("#miniPlayer");
    mp.hidden = false;
    liveState.open = true;
    if (src) setLiveSource(src);
    else if (!$("#mpFrame").getAttribute("src")) setLiveSource(liveState.src, true);
    $$(".onair-bar").forEach((b) => b.classList.add("is-playing"));
    $$("[data-live-start] .onair-cta").forEach((c) => { c.innerHTML = "&#9835; Playing"; });
    requestAnimationFrame(updatePlayerSpace);
  }

  function closeLivePlayer() {
    const mp = $("#miniPlayer");
    mp.hidden = true;
    liveState.open = false;
    $("#mpFrame").removeAttribute("src");
    $$(".onair-bar").forEach((b) => b.classList.remove("is-playing"));
    $$("[data-live-start] .onair-cta").forEach((c) => { c.innerHTML = "&#9654; Play Live"; });
    updatePlayerSpace();
  }

  function initLivePlayer() {
    $$("[data-live-start]").forEach((b) => b.addEventListener("click", () => {
      if (liveState.open) {
        // Already playing: bring the video view back
        if (liveState.collapsed) $("#mpCollapse").click();
        $("#miniPlayer").scrollIntoView?.({ block: "nearest" });
        return;
      }
      startLivePlayer();
    }));
    $$("[data-live-src]").forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.liveSrc === "clips" && liveState.src === "clips") {
        liveState.clipIndex = (liveState.clipIndex + 1) % Math.max(allVideos.length, 1);
        setLiveSource("clips", true);
        return;
      }
      setLiveSource(b.dataset.liveSrc);
    }));
    $("#mpCollapse").addEventListener("click", () => {
      liveState.collapsed = !liveState.collapsed;
      $("#miniPlayer").classList.toggle("collapsed", liveState.collapsed);
      const btn = $("#mpCollapse");
      btn.innerHTML = liveState.collapsed ? "&#9652;" : "&#9662;";
      btn.setAttribute("aria-expanded", String(!liveState.collapsed));
      btn.setAttribute("aria-label", liveState.collapsed ? "Expand video" : "Collapse video");
      requestAnimationFrame(updatePlayerSpace);
    });
    $("#mpClose").addEventListener("click", closeLivePlayer);
    window.addEventListener("resize", () => { if (liveState.open) updatePlayerSpace(); });
    // Pull real channel IDs from videos.json when present
    fetch("data/videos.json").then((r) => r.ok ? r.json() : null).then((p) => {
      if (p && Array.isArray(p.channels)) {
        p.channels.forEach((c) => { if (LIVE_CHANNELS[c.key] && c.id) LIVE_CHANNELS[c.key].id = c.id; });
      }
    }).catch(() => {});
  }

  // Explore panel shortcuts
  function initExploreExtras() {
    const grid = $("#exploreApp");
    if (!grid) return;
    grid.insertAdjacentHTML("beforeend",
      '<button class="explore-item" type="button" data-explore-search><strong>Search Everything</strong><span>Stories, Today in History &amp; Card Vault</span></button>' +
      '<button class="explore-item" type="button" data-explore-saved><strong>&#9734; Saved Stories (<span data-saved-count>0</span>)</strong><span>Your bookmarked stories on this device</span></button>' +
      '<button class="explore-item" type="button" data-explore-live><strong>ON AIR · O.T.G Radio</strong><span>Play the live stream in the mini-player</span></button>');
    grid.addEventListener("click", (e) => {
      const closeExplore = () => { $("#explorePanel").hidden = true; document.body.classList.remove("no-scroll"); };
      if (e.target.closest("[data-explore-search]")) { closeExplore(); openSearch(); }
      else if (e.target.closest("[data-explore-saved]")) {
        closeExplore();
        state.feedSavedOnly = true;
        switchTab("home", true);
        renderFeed();
        $("#postGrid").scrollIntoView({ block: "start" });
      } else if (e.target.closest("[data-explore-live]")) { closeExplore(); startLivePlayer(); }
    });
    refreshSavedUI();
  }

  // Boot
  initTheme();
  buildNav();
  initHomeStatic();
  initAlmanacControls();
  initVideos();
  initStore();
  initModals();
  initStoryReader();
  initExplore();
  initPWA();
  initSaved();
  initShareButtons();
  initCardDeepLinks();
  initGlobalSearch();
  initLivePlayer();
  initExploreExtras();

  window.addEventListener("hashchange", () => {
    applyRoute();
  });

  applyRoute();
})();
