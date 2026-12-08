(() => {
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;

  const THEMES = ["siang", "senja", "malam"];
  const THEME_LABELS = { siang: "Siang", senja: "Senja", malam: "Malam" };

  const CAT_DOTS = {
    "Dongeng": "#2e6b53",
    "Fantasi": "#7a4e8d",
    "Fabel": "#b27622",
    "Cerita Kocak": "#c95b2b",
    "Cerpen": "#a64a35",
    "Petualangan": "#2f648e",
    "Misteri": "#43536b",
    "Alam & Sains": "#3a7846",
    "Pengantar Tidur": "#5e5086",
  };

  const RIBBON_OUTLINE = '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>';
  const RIBBON_FILLED = '<svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>';

  const BATCH_SIZE = 24;

  function loadStorage(key, fallback = null) {
    try {
      const val = localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch {
      // Abaikan jika localStorage tidak tersedia
    }
  }

  function loadSet(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? new Set(JSON.parse(raw)) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveSet(key, set) {
    saveStorage(key, JSON.stringify([...set]));
  }

  const state = {
    theme: loadStorage("rc_theme", loadStorage("t", "siang")),
    fs: parseInt(loadStorage("rc_fs", loadStorage("fs", "19")), 10) || 19,
    font: loadStorage("rc_font", "buku"),
    spacing: loadStorage("rc_spacing", "normal"),
    guide: loadStorage("rc_guide", "off") === "on",
    cat: "Semua",
    statusFilter: "all", // all | unread | fav | quick
    query: "",
    visibleLimit: BATCH_SIZE,
    curIndex: 0,
    queue: S.map((_, i) => i),
    queueLabel: "",
    focusedPara: 0,
    favorites: loadSet("rc_favs"),
    readSet: loadSet("rc_read"),
    lastRead: (() => {
      const idx = parseInt(loadStorage("rc_last", ""), 10);
      return Number.isInteger(idx) && idx >= 0 && idx < S.length ? idx : null;
    })(),
  };

  if (!THEMES.includes(state.theme)) state.theme = "siang";

  function storyKey(s, idx) {
    return `${idx}:${s.t}`;
  }

  function padNum(n) {
    return String(n).padStart(3, "0");
  }

  function applyTheme(theme) {
    if (!THEMES.includes(theme)) return;
    state.theme = theme;
    root.dataset.theme = theme;
    $("libThemeLabel").textContent = THEME_LABELS[theme];
    saveStorage("rc_theme", theme);

    document.querySelectorAll(".theme-pick").forEach((btn) => {
      const active = btn.dataset.pickTheme === theme;
      btn.classList.toggle("ring-2", active);
      btn.classList.toggle("ring-[var(--accent)]", active);
      btn.classList.toggle("font-semibold", active);
    });

    document.querySelectorAll(".swatch-dot").forEach((dot) => {
      dot.classList.toggle("is-active", dot.dataset.pickTheme === theme);
    });
  }

  function cycleTheme() {
    const next = THEMES[(THEMES.indexOf(state.theme) + 1) % THEMES.length];
    applyTheme(next);
  }

  function applyFontSize(n) {
    state.fs = Math.min(28, Math.max(15, n));
    root.style.setProperty("--reader-fs", `${state.fs}px`);
    $("fsLabel").textContent = `${state.fs}px`;
    saveStorage("rc_fs", String(state.fs));
  }

  function applyFontFamily(font) {
    state.font = font === "bulat" ? "bulat" : "buku";
    root.dataset.font = state.font;
    $("fontBukuBtn").classList.toggle("is-active", state.font === "buku");
    $("fontBulatBtn").classList.toggle("is-active", state.font === "bulat");
    saveStorage("rc_font", state.font);
  }

  function applySpacing(spacing) {
    state.spacing = spacing === "lega" ? "lega" : "normal";
    root.dataset.spacing = state.spacing;
    $("spaceNormalBtn").classList.toggle("is-active", state.spacing === "normal");
    $("spaceLegaBtn").classList.toggle("is-active", state.spacing === "lega");
    saveStorage("rc_spacing", state.spacing);
  }

  function applyGuide(on) {
    state.guide = Boolean(on);
    $("guideBtn").textContent = state.guide ? "Aktif" : "Mati";
    $("guideBtn").classList.toggle("is-active", state.guide);
    $("articleBody").classList.toggle("guide-on", state.guide);
    const inReader = !$("readerView").classList.contains("hidden");
    $("guideStepper").classList.toggle("hidden", !(state.guide && inReader));
    saveStorage("rc_guide", state.guide ? "on" : "off");
    syncParaHighlight();
  }

  function syncParaHighlight() {
    const paras = $("articleBody").querySelectorAll(".story-para");
    paras.forEach((p, i) => {
      p.classList.toggle("is-focused", state.guide && i === state.focusedPara);
    });
    if (paras.length > 0) {
      $("guidePosLabel").textContent = `${state.focusedPara + 1}/${paras.length}`;
    }
  }

  function moveParaFocus(delta) {
    const paras = $("articleBody").querySelectorAll(".story-para");
    if (!paras.length) return;
    state.focusedPara = Math.min(paras.length - 1, Math.max(0, state.focusedPara + delta));
    syncParaHighlight();
    paras[state.focusedPara].scrollIntoView({ block: "center", behavior: "smooth" });
  }

  function renderCollectionMeta() {
    const readCount = S.filter((s, i) => state.readSet.has(storyKey(s, i))).length;
    const favCount = S.filter((s, i) => state.favorites.has(storyKey(s, i))).length;
    const parts = [`${S.length} Cerita`];
    if (readCount > 0) parts.push(`${readCount} Dibaca`);
    if (favCount > 0) parts.push(`${favCount} Tersimpan`);
    $("collectionMeta").textContent = parts.join(" · ");

    const pct = S.length > 0 ? Math.round((readCount / S.length) * 100) : 0;
    $("libProgressLine").style.width = `${pct}%`;
  }

  function getDailyPickIndex() {
    const now = new Date();
    const seed = now.getFullYear() * 372 + (now.getMonth() + 1) * 31 + now.getDate();
    return seed % S.length;
  }

  function renderSpotlight() {
    const box = $("spotlightBox");
    box.innerHTML = "";

    const isResume = state.lastRead !== null && Boolean(S[state.lastRead]);
    const idx = isResume ? state.lastRead : getDailyPickIndex();
    const s = S[idx];
    if (!s) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "w-full text-left border border-dashed border-[var(--rule-strong)] bg-[var(--paper-hover)]/65 hover:bg-[var(--paper-hover)] px-4 sm:px-5 py-4 rounded-sm transition-colors cursor-pointer group";
    btn.onclick = () => openStory(idx, S.map((_, i) => i), "");

    const top = document.createElement("div");
    top.className = "flex items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-[var(--accent)] font-semibold";
    top.textContent = isResume ? "Lanjutkan Membaca" : "Pilihan Hari Ini";

    const metaRight = document.createElement("span");
    metaRight.className = "font-normal text-[var(--muted)]";
    metaRight.textContent = `${s.k} · ${s.m} menit`;
    top.appendChild(metaRight);

    const title = document.createElement("div");
    title.className = "font-book font-bold text-lg sm:text-xl text-[var(--ink)] mt-1 group-hover:text-[var(--accent)] transition-colors";
    title.textContent = s.t;

    const excerpt = document.createElement("p");
    excerpt.className = "text-sm text-[var(--muted)] mt-1 line-clamp-2 leading-relaxed";
    excerpt.textContent = s.p[0] || "";

    btn.append(top, title, excerpt);
    box.appendChild(btn);
  }

  function renderFilters() {
    const cats = ["Semua", ...new Set(S.map((s) => s.k))];
    const catBar = $("catBar");
    catBar.innerHTML = "";

    cats.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `genre-chip px-3 py-1.5 rounded-sm text-xs sm:text-sm whitespace-nowrap cursor-pointer shrink-0${c === state.cat ? " is-active" : ""}`;
      btn.textContent = c;
      btn.onclick = () => {
        state.cat = c;
        state.visibleLimit = BATCH_SIZE;
        renderFilters();
        renderList();
        const activeBtn = catBar.querySelector(".is-active");
        if (activeBtn && window.innerWidth < 640) {
          activeBtn.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
        }
      };
      catBar.appendChild(btn);
    });

    $("statusSelect").value = state.statusFilter;
  }

  function getFilteredStories() {
    const q = state.query.trim().toLowerCase();
    return S.map((s, idx) => ({ s, idx })).filter(({ s, idx }) => {
      if (state.cat !== "Semua" && s.k !== state.cat) return false;
      const key = storyKey(s, idx);
      if (state.statusFilter === "fav" && !state.favorites.has(key)) return false;
      if (state.statusFilter === "unread" && state.readSet.has(key)) return false;
      if (state.statusFilter === "quick" && s.m > 3) return false;
      if (q) {
        const hay = `${s.t} ${s.k} ${s.p.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function toggleFavorite(idx) {
    const s = S[idx];
    const key = storyKey(s, idx);
    if (state.favorites.has(key)) {
      state.favorites.delete(key);
    } else {
      state.favorites.add(key);
    }
    saveSet("rc_favs", state.favorites);
    renderCollectionMeta();
  }

  function toggleRead(idx) {
    const s = S[idx];
    const key = storyKey(s, idx);
    if (state.readSet.has(key)) {
      state.readSet.delete(key);
    } else {
      state.readSet.add(key);
    }
    saveSet("rc_read", state.readSet);
    renderCollectionMeta();
  }

  function resetAllFilters() {
    state.cat = "Semua";
    state.statusFilter = "all";
    state.query = "";
    $("searchInput").value = "";
    $("clearSearch").classList.add("hidden");
    state.visibleLimit = BATCH_SIZE;
    renderFilters();
    renderList();
  }

  function renderList() {
    const filtered = getFilteredStories();
    const listEl = $("storyList");
    const emptyEl = $("emptyState");
    const loadWrap = $("loadMoreWrap");
    const infoEl = $("resultInfo");
    const inlineReset = $("inlineResetBtn");

    listEl.innerHTML = "";

    const hasFilter = state.cat !== "Semua" || state.statusFilter !== "all" || state.query.trim() !== "";
    inlineReset.classList.toggle("hidden", !hasFilter);

    if (filtered.length === 0) {
      emptyEl.classList.remove("hidden");
      loadWrap.classList.add("hidden");
      infoEl.textContent = "0 cerita ditemukan";
      return;
    }

    emptyEl.classList.add("hidden");

    const isSearchingOrFiltered = state.query.trim() !== "" || state.statusFilter !== "all";
    const toShow = isSearchingOrFiltered ? filtered : filtered.slice(0, state.visibleLimit);

    if (state.query.trim() !== "") {
      infoEl.textContent = `Ditemukan ${filtered.length} cerita untuk "${state.query.trim()}"`;
    } else if (filtered.length === S.length) {
      infoEl.textContent = `Menampilkan ${toShow.length} dari ${filtered.length} judul`;
    } else {
      infoEl.textContent = `Menampilkan ${toShow.length} dari ${filtered.length} judul`;
    }

    const activeQueue = filtered.map((item) => item.idx);
    const activeLabel = state.cat !== "Semua" ? state.cat : "";

    toShow.forEach(({ s, idx }) => {
      const key = storyKey(s, idx);
      const isFav = state.favorites.has(key);
      const isRead = state.readSet.has(key);

      const row = document.createElement("div");
      row.className = "toc-row py-3.5 px-2 -mx-2 flex items-start gap-3 sm:gap-4 cursor-pointer group";
      row.tabIndex = 0;
      row.setAttribute("role", "button");
      row.setAttribute("aria-label", `Baca ${s.t}`);
      row.onclick = () => openStory(idx, activeQueue, activeLabel);
      row.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openStory(idx, activeQueue, activeLabel);
        }
      };

      const num = document.createElement("span");
      num.className = "hidden sm:inline-block font-book text-sm tabular-nums text-[var(--faint)] pt-1 shrink-0 select-none";
      num.textContent = padNum(idx + 1);

      const body = document.createElement("div");
      body.className = "flex-1 min-w-0";

      const title = document.createElement("h2");
      title.className = "font-book font-bold text-base sm:text-lg leading-snug text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors";
      title.textContent = s.t;

      const preview = document.createElement("p");
      preview.className = "text-xs sm:text-sm text-[var(--muted)] mt-1 line-clamp-2 sm:line-clamp-1 leading-relaxed";
      preview.textContent = s.p[0] || "";

      const meta = document.createElement("div");
      meta.className = "text-[11px] text-[var(--faint)] mt-1.5 flex flex-wrap items-center gap-1.5";

      const dot = document.createElement("span");
      dot.className = "w-1.5 h-1.5 rounded-full inline-block shrink-0";
      dot.style.backgroundColor = CAT_DOTS[s.k] || "var(--accent)";

      const metaText = document.createElement("span");
      metaText.textContent = isRead
        ? `${s.k} · ${s.m} menit · sudah dibaca`
        : `${s.k} · ${s.m} menit`;

      meta.append(dot, metaText);
      body.append(title, preview, meta);

      const favBtn = document.createElement("button");
      favBtn.type = "button";
      const syncCardFav = (nowFav) => {
        favBtn.innerHTML = nowFav ? RIBBON_FILLED : RIBBON_OUTLINE;
        favBtn.className = `p-2 -mr-2 -mt-0.5 shrink-0 cursor-pointer transition-colors ${nowFav ? "text-[var(--accent)]" : "text-[var(--faint)] hover:text-[var(--accent)]"}`;
        favBtn.setAttribute("aria-label", nowFav ? `Hapus ${s.t} dari simpanan` : `Simpan ${s.t}`);
      };
      syncCardFav(isFav);
      favBtn.onclick = (e) => {
        e.stopPropagation();
        toggleFavorite(idx);
        syncCardFav(state.favorites.has(key));
        if (state.statusFilter === "fav") renderList();
      };

      row.append(num, body, favBtn);
      listEl.appendChild(row);
    });

    if (!isSearchingOrFiltered && toShow.length < filtered.length) {
      const remaining = filtered.length - toShow.length;
      loadWrap.classList.remove("hidden");
      $("loadMoreBtn").textContent = `Buka ${Math.min(BATCH_SIZE, remaining)} judul berikutnya`;
    } else {
      loadWrap.classList.add("hidden");
    }
  }

  function updateReaderFavButton() {
    const s = S[state.curIndex];
    const isFav = state.favorites.has(storyKey(s, state.curIndex));
    const btn = $("favBtn");
    $("favIcon").innerHTML = isFav ? RIBBON_FILLED : RIBBON_OUTLINE;
    $("favText").textContent = isFav ? "Tersimpan" : "Simpan";
    btn.classList.toggle("text-[var(--accent)]", isFav);
  }

  function syncReadButtonState(btn, isRead) {
    if (!btn) return;
    btn.className = `book-btn px-3.5 py-1.5 rounded-sm text-xs sm:text-sm cursor-pointer${isRead ? " is-active" : ""}`;
    btn.textContent = isRead ? "✓ Sudah dibaca" : "Tandai sudah dibaca";
  }

  function closeSettingsPopover() {
    $("settingsPopover").classList.add("hidden");
    $("settingsBtn").setAttribute("aria-expanded", "false");
  }

  function openStory(idx, queue = null, queueLabel = null) {
    if (idx < 0 || idx >= S.length) return;
    closeSettingsPopover();
    if (Array.isArray(queue) && queue.includes(idx)) {
      state.queue = queue;
      state.queueLabel = queueLabel || "";
    } else if (!state.queue.includes(idx)) {
      state.queue = S.map((_, i) => i);
      state.queueLabel = "";
    }

    state.curIndex = idx;
    state.focusedPara = 0;
    state.lastRead = idx;
    saveStorage("rc_last", String(idx));

    const s = S[idx];
    const key = storyKey(s, idx);
    const art = $("articleBody");
    art.innerHTML = "";

    $("toolbarTitle").textContent = s.t;
    updateReaderFavButton();

    // Kepala bab cerita
    const header = document.createElement("header");
    header.className = "mb-8";

    const kicker = document.createElement("div");
    kicker.className = "text-[11px] uppercase tracking-[0.14em] text-[var(--accent)] font-semibold mb-2 flex items-center gap-2";

    const dot = document.createElement("span");
    dot.className = "w-1.5 h-1.5 rounded-full inline-block";
    dot.style.backgroundColor = CAT_DOTS[s.k] || "var(--accent)";

    const kickerText = document.createElement("span");
    kickerText.textContent = `Cerita ${padNum(idx + 1)} · ${s.k} · ${s.m} menit baca`;
    kicker.append(dot, kickerText);

    const h1 = document.createElement("h1");
    h1.className = "font-book text-2xl sm:text-4xl font-bold leading-tight text-[var(--ink)]";
    h1.textContent = s.t;

    const rule = document.createElement("div");
    rule.className = "w-12 h-px bg-[var(--rule-strong)] mt-5";

    header.append(kicker, h1, rule);
    art.appendChild(header);

    // Paragraf cerita
    const bodyWrap = document.createElement("div");
    bodyWrap.className = "reader-body space-y-5 text-[var(--ink)]";

    s.p.forEach((text, pIdx) => {
      const p = document.createElement("p");
      p.className = pIdx === 0 ? "story-para story-first" : "story-para";
      p.textContent = text;
      p.onclick = () => {
        if (!state.guide) return;
        state.focusedPara = pIdx;
        syncParaHighlight();
      };
      bodyWrap.appendChild(p);
    });
    art.appendChild(bodyWrap);

    // Penutup klasik buku
    const endOrn = document.createElement("div");
    endOrn.className = "font-book italic text-center text-[var(--muted)] text-sm my-9 select-none";
    endOrn.textContent = "— ❦ —";
    art.appendChild(endOrn);

    // Catatan kecil untuk obrolan
    if (s.q) {
      const note = document.createElement("aside");
      note.className = "border-t border-dashed border-[var(--rule-strong)] pt-4 mb-7";

      const label = document.createElement("div");
      label.className = "text-[11px] uppercase tracking-wider text-[var(--accent)] font-semibold mb-1";
      label.textContent = "Obrolan Setelah Membaca";

      const qText = document.createElement("p");
      qText.className = "font-book italic text-sm sm:text-base text-[var(--muted)] leading-relaxed";
      qText.textContent = s.q;

      note.append(label, qText);
      art.appendChild(note);
    }

    // Aksi selesai baca
    const actionBar = document.createElement("div");
    actionBar.className = "flex flex-wrap items-center gap-3";

    const readBtn = document.createElement("button");
    readBtn.id = "markReadBtn";
    readBtn.type = "button";
    syncReadButtonState(readBtn, state.readSet.has(key));
    readBtn.onclick = () => {
      toggleRead(idx);
      syncReadButtonState(readBtn, state.readSet.has(key));
    };

    const nextSurpriseBtn = document.createElement("button");
    nextSurpriseBtn.type = "button";
    nextSurpriseBtn.className = "text-xs sm:text-sm text-[var(--muted)] hover:text-[var(--ink)] underline underline-offset-4 cursor-pointer";
    nextSurpriseBtn.textContent = "Baca cerita acak lainnya";
    nextSurpriseBtn.onclick = openSurpriseStory;

    actionBar.append(readBtn, nextSurpriseBtn);
    art.appendChild(actionBar);

    // Navigasi Prev / Next mengikuti antrean kategori/filter aktif
    const qPos = state.queue.indexOf(idx);
    const prevIdx = qPos > 0 ? state.queue[qPos - 1] : null;
    const nextIdx = qPos >= 0 && qPos < state.queue.length - 1 ? state.queue[qPos + 1] : null;

    const prevBtn = $("prevBtn");
    const nextBtn = $("nextBtn");
    const scopeSuffix = state.queueLabel ? ` di ${state.queueLabel}` : "";

    if (prevIdx !== null) {
      prevBtn.classList.remove("invisible");
      $("prevLabel").textContent = `← Sebelumnya${scopeSuffix}`;
      $("prevTitle").textContent = S[prevIdx].t;
      prevBtn.onclick = () => openStory(prevIdx);
    } else {
      prevBtn.classList.add("invisible");
      prevBtn.onclick = null;
    }

    if (nextIdx !== null) {
      nextBtn.classList.remove("invisible");
      $("nextLabel").textContent = `Berikutnya${scopeSuffix} →`;
      $("nextTitle").textContent = S[nextIdx].t;
      nextBtn.onclick = () => openStory(nextIdx);
    } else {
      nextBtn.classList.add("invisible");
      nextBtn.onclick = null;
    }

    $("libraryView").classList.add("hidden");
    $("scrollTopBtn").classList.add("hidden");
    const reader = $("readerView");
    reader.classList.remove("hidden");
    art.classList.remove("animate-page");
    void art.offsetWidth;
    art.classList.add("animate-page");

    $("progressWrap").classList.remove("hidden");
    $("progressBar").style.width = "0%";
    applyGuide(state.guide);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function backToLibrary() {
    closeSettingsPopover();
    $("readerView").classList.add("hidden");
    $("progressWrap").classList.add("hidden");
    $("guideStepper").classList.add("hidden");
    const lib = $("libraryView");
    lib.classList.remove("hidden");
    lib.classList.remove("animate-page");
    void lib.offsetWidth;
    lib.classList.add("animate-page");
    renderCollectionMeta();
    renderSpotlight();
    renderList();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function openSurpriseStory() {
    const unreadIndices = S.map((_, i) => i).filter((i) => !state.readSet.has(storyKey(S[i], i)) && i !== state.curIndex);
    const pool = unreadIndices.length > 0 ? unreadIndices : S.map((_, i) => i).filter((i) => i !== state.curIndex);
    const pick = pool[Math.floor(Math.random() * pool.length)] ?? 0;
    openStory(pick, S.map((_, i) => i), "");
  }

  function handleScroll() {
    if (!$("libraryView").classList.contains("hidden")) {
      $("scrollTopBtn").classList.toggle("hidden", window.scrollY < 380);
      return;
    }

    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 100;
    $("progressBar").style.width = `${pct.toFixed(1)}%`;

    if (pct >= 92 && S[state.curIndex]) {
      const key = storyKey(S[state.curIndex], state.curIndex);
      if (!state.readSet.has(key)) {
        state.readSet.add(key);
        saveSet("rc_read", state.readSet);
        syncReadButtonState($("markReadBtn"), true);
      }
    }
  }

  // Event bindings
  $("libThemeBtn").onclick = cycleTheme;
  $("backBtn").onclick = backToLibrary;
  $("plusBtn").onclick = () => applyFontSize(state.fs + 1);
  $("minusBtn").onclick = () => applyFontSize(state.fs - 1);
  $("fontBukuBtn").onclick = () => applyFontFamily("buku");
  $("fontBulatBtn").onclick = () => applyFontFamily("bulat");
  $("spaceNormalBtn").onclick = () => applySpacing("normal");
  $("spaceLegaBtn").onclick = () => applySpacing("lega");
  $("guideBtn").onclick = () => applyGuide(!state.guide);
  $("guideUpBtn").onclick = () => moveParaFocus(-1);
  $("guideDownBtn").onclick = () => moveParaFocus(1);
  $("guideCloseBtn").onclick = () => applyGuide(false);
  $("surpriseBtn").onclick = openSurpriseStory;
  $("scrollTopBtn").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
  $("inlineResetBtn").onclick = resetAllFilters;
  $("resetFilterBtn").onclick = resetAllFilters;

  document.querySelectorAll("[data-pick-theme]").forEach((btn) => {
    btn.onclick = () => applyTheme(btn.dataset.pickTheme);
  });

  $("settingsBtn").onclick = (e) => {
    e.stopPropagation();
    const pop = $("settingsPopover");
    const open = pop.classList.contains("hidden");
    pop.classList.toggle("hidden", !open);
    $("settingsBtn").setAttribute("aria-expanded", String(open));
  };

  document.addEventListener("click", (e) => {
    const pop = $("settingsPopover");
    if (!pop.classList.contains("hidden") && !pop.contains(e.target) && e.target !== $("settingsBtn")) {
      closeSettingsPopover();
    }
  });

  $("favBtn").onclick = () => {
    toggleFavorite(state.curIndex);
    updateReaderFavButton();
  };

  $("searchInput").addEventListener("input", (e) => {
    state.query = e.target.value;
    $("clearSearch").classList.toggle("hidden", state.query === "");
    renderList();
  });

  $("statusSelect").addEventListener("change", (e) => {
    state.statusFilter = e.target.value;
    state.visibleLimit = BATCH_SIZE;
    renderList();
  });

  $("clearSearch").onclick = () => {
    state.query = "";
    $("searchInput").value = "";
    $("clearSearch").classList.add("hidden");
    renderList();
    $("searchInput").focus();
  };

  $("loadMoreBtn").onclick = () => {
    state.visibleLimit += BATCH_SIZE;
    renderList();
  };

  $("showAllBtn").onclick = () => {
    state.visibleLimit = S.length;
    renderList();
  };

  window.addEventListener("scroll", handleScroll, { passive: true });

  document.addEventListener("keydown", (e) => {
    if ($("readerView").classList.contains("hidden")) return;
    if (e.key === "Escape") {
      if (!$("settingsPopover").classList.contains("hidden")) {
        closeSettingsPopover();
      } else {
        backToLibrary();
      }
      return;
    }

    const qPos = state.queue.indexOf(state.curIndex);
    if (e.key === "ArrowLeft" && qPos > 0) {
      openStory(state.queue[qPos - 1]);
    } else if (e.key === "ArrowRight" && qPos >= 0 && qPos < state.queue.length - 1) {
      openStory(state.queue[qPos + 1]);
    } else if (state.guide && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
      e.preventDefault();
      moveParaFocus(e.key === "ArrowDown" ? 1 : -1);
    }
  });

  // Inisialisasi awal
  applyTheme(state.theme);
  applyFontSize(state.fs);
  applyFontFamily(state.font);
  applySpacing(state.spacing);
  applyGuide(state.guide);
  renderCollectionMeta();
  renderSpotlight();
  renderFilters();
  renderList();
})();
