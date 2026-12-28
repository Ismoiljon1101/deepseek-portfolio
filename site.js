(() => {
  "use strict";

  const projects = window.portfolioProjects || [];
  const page = document.body.dataset.page;
  const params = new URLSearchParams(location.search);
  const hashAliases = { more: "projects.html", stack: "#experience", how: "#experience" };
  const reelIds = ["posboss", "milana", "medaccess", "fishlinic", "url-checker"];
  const reelProjects = reelIds.map(id => projects.find(project => project.id === id)).filter(Boolean);
  const reel = document.getElementById("project-reel");
  const reelInterval = 5800;
  const staticCopy = Array.from(document.querySelectorAll("[data-en]")).map(element => ({element, ko: element.textContent, en: element.dataset.en}));
  const staticAttributes = [
    ["data-en-href", "href", "enHref"],
    ["data-en-alt", "alt", "enAlt"],
    ["data-en-aria", "aria-label", "enAria"],
    ["data-en-placeholder", "placeholder", "enPlaceholder"]
  ].flatMap(([selector, attr, key]) => Array.from(document.querySelectorAll("[" + selector + "]")).map(element => ({element, attr, ko: element.getAttribute(attr), en: element.dataset[key]})));

  const savedLanguage = () => {
    const requested = params.get("lang");
    if (requested === "ko" || requested === "en") return requested;
    try { return localStorage.getItem("portfolio-language") === "en" ? "en" : "ko"; } catch { return "ko"; }
  };

  let language = savedLanguage();
  let activeFilter = "all";
  let reelIndex = 0;
  let reelAutoplay = true;
  let reelVisible = false;
  let reelHovered = false;
  let reelFocused = false;
  let reelTimer;
  let scrollFrame;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let motionChoice = null;
  try { motionChoice = localStorage.getItem("portfolio-motion"); } catch { /* Optional storage. */ }
  let motionEnabled = motionChoice === "on" || (motionChoice !== "off" && !reducedMotion.matches);

  const labels = {
    details: {ko: "구현 사례 보기", en: "View case study"},
    detailsCompact: {ko: "프로젝트 보기", en: "View project"},
    all: {ko: "전체 프로젝트", en: "All projects"},
    problem: {ko: "문제", en: "Problem"},
    approach: {ko: "구현 방식", en: "Implementation"},
    result: {ko: "검증 및 결과", en: "Evidence & results"},
    limit: {ko: "검증 범위", en: "Scope & limitations"},
    stack: {ko: "기술 스택", en: "Technology"},
    proof: {ko: "주요 성과", en: "Selected evidence"},
    projects: {ko: "개 프로젝트", en: " projects"},
    noResults: {ko: "일치하는 프로젝트가 없습니다. 다른 검색어 또는 분류를 선택하세요.", en: "No projects match. Try a different search or category."},
    notFound: {ko: "프로젝트를 찾을 수 없습니다.", en: "Project not found."},
    motion: {ko: "모션", en: "Motion"},
    motionPause: {ko: "모션 일시 정지", en: "Pause motion"},
    motionPlay: {ko: "모션 재생", en: "Play motion"},
    autoplay: {ko: "프로젝트 자동 재생", en: "Project autoplay"},
    reelPause: {ko: "일시 정지", en: "Pause reel"},
    reelPlay: {ko: "재생", en: "Play reel"},
    previous: {ko: "← 이전 프로젝트", en: "← Previous project"},
    next: {ko: "다음 프로젝트 →", en: "Next project →"}
  };

  const local = value => value && typeof value === "object" ? (value[language] || value.ko || value.en || "") : (value || "");
  const label = key => local(labels[key]);
  const escape = value => String(value ?? "").replace(/[&<>"']/g, character => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[character]);
  const projectUrl = id => "work.html?id=" + encodeURIComponent(id);

  function visual(p, eager = false) {
    if (p.flow) {
      const nodes = p.flow.nodes.map(node => local(node));
      const caption = local(p.flow.caption);
      const note = local(p.flow.note);
      return '<div class="project-visual diagram" role="img" aria-label="' + escape([caption, nodes.join(" → "), note].join(". ")) + '">' +
        '<span class="diagram-caption">' + escape(caption) + '</span><div class="diagram-flow">' +
        nodes.map(node => '<span>' + escape(node) + '</span>').join('<b aria-hidden="true">→</b>') +
        '</div><span class="diagram-note">' + escape(note) + '</span></div>';
    }
    if (p.image) {
      let portrait = p.image.kind === "portrait";
      return '<div class="project-visual ' + (portrait ? "portrait" : "landscape") + '"><img src="' +
        escape(p.image.src) + '" alt="' + escape(local(p.image.alt)) + '"' + (eager ? ' loading="eager"' : ' loading="lazy"') + ' decoding="async"></div>';
    }
    if (p.metric) {
      return '<div class="project-visual metric-visual"><strong>' + escape(p.metric.value) + '</strong><span>' + escape(local(p.metric)) + '</span></div>';
    }
    return "";
  }

  function renderTags(stack, count = Infinity) {
    return '<div class="project-tags">' + stack.slice(0, count).map(tag => '<span>' + escape(tag) + '</span>').join("") + '</div>';
  }

  function metric(p) {
    return p.metric ? '<div class="project-metric"><strong>' + escape(p.metric.value) + '</strong><span>' + escape(local(p.metric)) + '</span></div>' : "";
  }

  function card(p) {
    const artwork = p.image || p.flow ? visual(p) : "";
    const linkText = label("detailsCompact");
    return '<article class="project-card ' + (artwork ? "with-visual" : "") + '" data-project="' + escape(p.id) + '">' + artwork +
      '<div class="project-body"><p class="project-status">' + escape(local(p.status)) + '</p>' +
      '<h3 class="project-title"><a href="' + projectUrl(p.id) + '">' + escape(p.title) + '</a></h3>' +
      '<p class="project-desc">' + escape(local(p.summary)) + '</p>' + metric(p) +
      renderTags(p.stack, 4) + '</div><a class="card-link" href="' + projectUrl(p.id) +
      '" aria-label="' + escape(p.title + " — " + linkText) + '">' + escape(linkText) + '<span aria-hidden="true">→</span></a></article>';
  }

  function renderHome() {
    if (!reel) return;
    const count = document.getElementById("project-count");
    if (count) count.textContent = projects.length;
    document.getElementById("reel-index").innerHTML = reelProjects.map((project, index) =>
      '<button type="button" data-reel-index="' + index + '" aria-pressed="' + (index === reelIndex) + '" aria-controls="reel-stage reel-detail"><span>' +
      String(index + 1).padStart(2, "0") + '</span><b>' + escape(project.title) + '</b><i aria-hidden="true">↗</i></button>').join("");
    renderReel();
  }

  function renderReel(animate = false, announce = false) {
    const project = reelProjects[reelIndex];
    if (!reel || !project) return;
    reel.dataset.project = project.id;
    reel.querySelectorAll("[data-reel-index]").forEach(button => button.setAttribute("aria-pressed", String(Number(button.dataset.reelIndex) === reelIndex)));
    const art = document.getElementById("reel-art");
    art.innerHTML = visual(project, true);
    if (animate && motionEnabled) art.firstElementChild?.classList.add("reel-art-enter");
    document.getElementById("reel-position").textContent = String(reelIndex + 1).padStart(2, "0") + " / " + String(reelProjects.length).padStart(2, "0");
    const evidence = project.metric ? '<div class="reel-evidence"><strong>' + escape(project.metric.value) + '</strong><span>' + escape(local(project.metric)) + '</span></div>' : "";
    const detail = document.getElementById("reel-detail");
    detail.innerHTML = '<p class="project-status">' + escape(local(project.featureStatus || project.status)) + '</p><h3>' + escape(project.title) + '</h3><p>' +
      escape(local(project.featureSummary || project.summary)) + '</p>' + evidence + renderTags(project.stack, 3) + '<a class="button button-dark" href="' + projectUrl(project.id) + '">' + escape(label("details")) + ' ↗</a>';
    if (animate && motionEnabled) detail.querySelector("h3")?.animate([{ transform: "translateY(18px)", opacity: .35 }, { transform: "translateY(0)", opacity: 1 }], { duration: 620, easing: "cubic-bezier(.16,1,.3,1)" });
    if (announce) document.getElementById("reel-announcement").textContent = project.title + " · " + local(project.status);
    updateReelPlayback();
  }

  function updateReelPlayback() {
    if (!reel) return;
    clearTimeout(reelTimer);
    const autoplayEnabled = motionEnabled && reelAutoplay;
    const button = reel.querySelector("[data-reel-play]");
    button.setAttribute("aria-pressed", String(autoplayEnabled));
    button.setAttribute("aria-label", label("autoplay"));
    button.querySelector(".reel-play-label").textContent = label(autoplayEnabled ? "reelPause" : "reelPlay");
    reel.dataset.autoplay = "idle";
    if (!autoplayEnabled || !reelVisible || reelHovered || reelFocused || document.hidden || reelProjects.length < 2) return;
    document.getElementById("reel-progress").replaceChildren(document.createElement("span"));
    reel.dataset.autoplay = "running";
    reelTimer = setTimeout(() => {
      if (!motionEnabled || document.hidden || !reelVisible || reelHovered || reelFocused) return;
      reelIndex = (reelIndex + 1) % reelProjects.length;
      renderReel(true);
    }, reelInterval);
  }

  function selectReel(index) {
    if (!reelProjects.length) return;
    reelAutoplay = false;
    reelIndex = (index + reelProjects.length) % reelProjects.length;
    renderReel(true, true);
  }

  function applyMotion() {
    motionEnabled = motionChoice === "on" || (motionChoice !== "off" && !reducedMotion.matches);
    document.documentElement.dataset.motion = motionEnabled ? "playing" : "paused";
    document.querySelectorAll("[data-motion-toggle]").forEach(button => {
      button.setAttribute("aria-pressed", String(motionEnabled));
      button.setAttribute("aria-label", label("motion"));
      button.title = label(motionEnabled ? "motionPause" : "motionPlay");
      button.querySelector(".motion-label").textContent = label("motion");
    });
    const kineticStatus = document.querySelector(".kinetic-status span");
    if (kineticStatus) kineticStatus.textContent = motionEnabled ? (language === "ko" ? "작동 중" : "In motion") : (language === "ko" ? "정지" : "Paused");
    if (!motionEnabled) {
      document.querySelectorAll(".reel-detail h3").forEach(element => element.getAnimations?.().forEach(animation => animation.cancel()));
      document.getElementById("reel-stage")?.style.setProperty("--reel-offset", "0px");
    }
    document.dispatchEvent(new CustomEvent("portfolio:motion", {detail: {enabled: motionEnabled}}));
    updateReelPlayback();
  }

  function setMotionChoice(enabled) {
    motionChoice = enabled ? "on" : "off";
    try { localStorage.setItem("portfolio-motion", motionChoice); } catch { /* Optional storage. */ }
    applyMotion();
  }

  function updateScrollMotion() {
    scrollFrame = undefined;
    if (!motionEnabled || !reelVisible || !reel) return;
    const stage = document.getElementById("reel-stage");
    const rect = stage.getBoundingClientRect();
    const progress = Math.max(-1, Math.min(1, (innerHeight / 2 - rect.top - rect.height / 2) / innerHeight));
    stage.style.setProperty("--reel-offset", (progress * 28).toFixed(2) + "px");
  }

  function renderArchive() {
    const grid = document.getElementById("project-grid");
    const search = document.getElementById("project-search");
    const count = document.getElementById("catalog-count");
    if (!grid || !search || !count) return;
    const query = search.value.trim().toLowerCase();
    const results = projects.filter(project => {
      const matchCategory = activeFilter === "all" || project.category === activeFilter;
      const searchable = [project.title, local(project.summary), project.summary.en, project.summary.ko, local(project.status), project.category, ...project.stack].join(" ").toLowerCase();
      return matchCategory && (!query || searchable.includes(query));
    });
    grid.innerHTML = results.length ? results.map(project => card(project)).join("") : '<p class="empty-state">' + escape(label("noResults")) + '</p>';
    count.textContent = language === "ko" ? "총 " + results.length + label("projects") : results.length + (results.length === 1 ? " project" : " projects");
    document.querySelectorAll("[data-filter]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.filter === activeFilter)));
  }

  function block(title, value, extra = "") {
    return value ? '<section class="detail-block ' + escape(extra) + '"><h2>' + escape(title) + '</h2><p>' + escape(local(value)) + '</p></section>' : "";
  }

  function renderDetail() {
    const target = document.getElementById("project-detail");
    if (!target) return;
    const id = params.get("id");
    const index = projects.findIndex(p => p.id === id);
    if (index === -1) {
      target.innerHTML = '<div class="detail-heading"><h1>' + escape(label("notFound")) + '</h1><a class="button button-dark" href="projects.html">' + escape(label("all")) + '</a></div>';
      return;
    }
    const p = projects[index];
    const detail = p.detail || {};
    const artwork = visual(p);
    const metricInArtwork = !p.image && !p.flow && p.metric;
    const links = (p.links || []).map(item => '<a class="button button-outline" href="' + escape(item.url) + '">' + escape(local(item.label)) + ' ↗</a>').join("");
    const previous = projects[index - 1];
    const next = projects[index + 1];
    target.innerHTML = '<section class="detail-heading"><p class="project-status">' + escape(local(p.status)) + '</p><h1>' + escape(p.title) + '</h1><p>' + escape(local(p.summary)) + '</p></section>' +
      '<div class="detail-hero' + (artwork ? "" : " detail-hero-compact") + '">' + artwork + '<aside class="detail-summary">' +
      (p.metric && !metricInArtwork ? '<h2>' + escape(label("proof")) + '</h2>' + metric(p) : "") +
      '<h2>' + escape(label("stack")) + '</h2>' + renderTags(p.stack) + '</aside></div>' +
      '<div class="detail-body">' + block(label("problem"), detail.problem) + block(label("approach"), detail.approach) + block(label("result"), detail.result) + block(label("limit"), detail.limit, "limit") + '</div>' +
      (links ? '<div class="detail-links">' + links + '</div>' : "") +
      '<nav class="detail-navigation" aria-label="' + escape(language === "ko" ? "프로젝트 이동" : "Project navigation") + '">' +
      (previous ? '<a href="' + projectUrl(previous.id) + '">' + escape(label("previous")) + '</a>' : '<a href="projects.html">' + escape(label("all")) + '</a>') +
      (next ? '<a href="' + projectUrl(next.id) + '">' + escape(label("next")) + '</a>' : '<a href="projects.html">' + escape(label("all")) + '</a>') + '</nav>';
    document.title = p.title + " · Ismoiljon Masharipov";
  }

  function applyLanguage(value) {
    language = value === "en" ? "en" : "ko";
    document.documentElement.lang = language;
    staticCopy.forEach(({element, ko, en}) => { element.textContent = language === "en" ? en : ko; });
    staticAttributes.forEach(({element, attr, ko, en}) => { element.setAttribute(attr, language === "en" ? en : ko); });
    document.querySelectorAll("[data-locale]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.locale === language)));
    if (page === "home") {
      document.title = language === "ko" ? "이스모일존 마샤리포프 · 백엔드 & 풀스택 개발자" : "Ismoiljon Masharipov · Backend & Full-Stack Engineer";
      renderHome();
    } else if (page === "projects") {
      document.title = language === "ko" ? "프로젝트 · Ismoiljon Masharipov" : "Projects · Ismoiljon Masharipov";
      renderArchive();
    } else renderDetail();
    applyMotion();
    try { localStorage.setItem("portfolio-language", language); } catch { /* Storage is optional. */ }
  }

  document.querySelectorAll("[data-locale]").forEach(button => button.addEventListener("click", () => applyLanguage(button.dataset.locale)));
  document.querySelectorAll("[data-motion-toggle]").forEach(button => button.addEventListener("click", () => setMotionChoice(!motionEnabled)));
  reducedMotion.addEventListener?.("change", applyMotion);
  document.querySelectorAll("[data-filter]").forEach(button => button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    renderArchive();
  }));
  const search = document.getElementById("project-search");
  if (search) search.addEventListener("input", renderArchive);
  if (page === "projects") {
    const current = document.querySelector('.site-nav a[href="projects.html"]');
    if (current) current.setAttribute("aria-current", "page");
  }
  if (page === "home") {
    const oldId = location.hash.slice(1);
    if (projects.some(project => project.id === oldId)) {
      location.replace(projectUrl(oldId));
      return;
    }
    if (hashAliases[oldId]) {
      location.replace(hashAliases[oldId]);
      return;
    }
  }
  applyLanguage(language);
  if (reel) {
    reelProjects.forEach(project => { if (project.image) { const image = new Image(); image.src = project.image.src; } });
    reel.addEventListener("click", event => {
      const choice = event.target.closest("[data-reel-index]");
      const step = event.target.closest("[data-reel-step]");
      if (choice) selectReel(Number(choice.dataset.reelIndex));
      else if (step) selectReel(reelIndex + Number(step.dataset.reelStep));
      else if (event.target.closest("[data-reel-play]")) {
        reelAutoplay = !(motionEnabled && reelAutoplay);
        if (reelAutoplay && !motionEnabled) setMotionChoice(true);
        else updateReelPlayback();
      }
    });
    const reelInfo = reel.querySelector(".reel-info");
    reelInfo.addEventListener("pointerenter", event => { if (event.pointerType === "mouse") { reelHovered = true; updateReelPlayback(); } });
    reelInfo.addEventListener("pointerleave", event => { if (event.pointerType === "mouse") { reelHovered = false; updateReelPlayback(); } });
    reel.addEventListener("focusin", event => { reelFocused = !event.target.closest("[data-reel-play]"); updateReelPlayback(); });
    reel.addEventListener("focusout", event => { if (!reel.contains(event.relatedTarget)) { reelFocused = false; updateReelPlayback(); } });
    document.addEventListener("visibilitychange", updateReelPlayback);
    window.addEventListener("scroll", () => { if (motionEnabled && reelVisible && scrollFrame === undefined) scrollFrame = requestAnimationFrame(updateScrollMotion); }, {passive: true});
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(entries => {
        reelVisible = entries[0].isIntersecting;
        reel.classList.toggle("is-visible", reelVisible);
        updateScrollMotion();
        updateReelPlayback();
      }, {threshold: 0.08}).observe(reel);
    } else { reelVisible = true; reel.classList.add("is-visible"); updateReelPlayback(); }
  }
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle("section-arrive", entry.isIntersecting);
      });
    }, {threshold: 0.06});
    document.querySelectorAll(".work-section, .experience, .contact-panel").forEach(element => observer.observe(element));
  }
})();
