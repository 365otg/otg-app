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
    if (meta) meta.setAttribute("content", t === "light" ? "#F7F4EC" : "#08111F");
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
    if (TABS.some((t) => t.id === h)) return h;
    return "home";
  }

  function switchTab(id, pushHash = false) {
    const target = TABS.some((t) => t.id === id) ? id : "home";
    state.tab = target;
    $$(".tab").forEach((sec) => {
      sec.hidden = sec.id !== `tab-${target}`;
    });
    $$(".nav-item").forEach((btn) => {
      const active = btn.dataset.tab === target;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-current", active ? "page" : "false");
    });
    if (pushHash && location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }
    window.scrollTo({ top: 0, behavior: "instant" });

    if (target === "home" && !state.feedLoaded) loadNetworkFeeds();
    if (target === "today") renderAlmanacDay(state.almanacMonth, state.almanacDay);
    if (target === "vault" && !state.vaultLoaded) loadVault();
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
        <a class="pop-card" href="${esc(it.u || it.l)}" target="_blank" rel="noopener">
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
        <a class="post" href="${esc(it.l)}" target="_blank" rel="noopener">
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

  // Boot
  initTheme();
  buildNav();
  initHomeStatic();
  initAlmanacControls();
  initVideos();
  initStore();
  initModals();
  initPWA();

  window.addEventListener("hashchange", () => {
    switchTab(normalizeHash(location.hash), false);
  });

  switchTab(normalizeHash(location.hash), false);
})();
