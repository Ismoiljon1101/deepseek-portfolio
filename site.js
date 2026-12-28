(() => {
  "use strict";

  const projects = window.portfolioProjects || [];
  const page = document.body.dataset.page;
  const params = new URLSearchParams(location.search);
  const hashAliases = { more: "projects.html", stack: "#experience", how: "#experience" };
  const featuredIds = ["milana", "posboss", "pasarhalal"];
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
    diagramCaption: {ko: "제조 ERP · 구조 개요", en: "Manufacturing ERP · simplified architecture"},
    diagramNote: {ko: "기존 API 계약 유지 · 안전한 트랜잭션", en: "Preserved API contracts · safe transactions"},
    previous: {ko: "← 이전 프로젝트", en: "← Previous project"},
    next: {ko: "다음 프로젝트 →", en: "Next project →"}
  };

  const local = value => value && typeof value === "object" ? (value[language] || value.ko || value.en || "") : (value || "");
  const label = key => local(labels[key]);
  const escape = value => String(value ?? "").replace(/[&<>"']/g, character => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[character]);
  const projectUrl = id => "work.html?id=" + encodeURIComponent(id);

  function visual(p) {
    if (p.id === "milana") {
      const nodes = language === "ko" ? ["API", "서비스", "DB"] : ["API", "Service", "DB"];
      return '<div class="project-visual diagram" role="img" aria-label="' + escape(label("diagramCaption")) + '">' +
        '<span class="diagram-caption">' + escape(label("diagramCaption")) + '</span><div class="diagram-flow">' +
        nodes.map(node => '<span>' + escape(node) + '</span>').join('<b aria-hidden="true">→</b>') +
        '</div><span class="diagram-note">' + escape(label("diagramNote")) + '</span></div>';
    }
    if (p.image) {
      let portrait = p.image.kind === "portrait";
      return '<div class="project-visual ' + (portrait ? "portrait" : "landscape") + '"><img src="' +
        escape(p.image.src) + '" alt="' + escape(local(p.image.alt)) + '" loading="lazy" decoding="async"></div>';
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

  function card(p, featured = false) {
    const artwork = featured || p.image || p.id === "milana" ? visual(p) : "";
    const linkText = featured ? label("details") : label("detailsCompact");
    return '<article class="project-card ' + (artwork ? "with-visual" : "") + '">' + artwork +
      '<div class="project-body"><p class="project-status">' + escape(local(p.status)) + '</p>' +
      '<h3 class="project-title"><a href="' + projectUrl(p.id) + '">' + escape(p.title) + '</a></h3>' +
      '<p class="project-desc">' + escape(local(p.summary)) + '</p>' + metric(p) +
      renderTags(p.stack, featured ? 3 : 4) + '</div><a class="card-link" href="' + projectUrl(p.id) +
      '" aria-label="' + escape(p.title + " — " + linkText) + '">' + escape(linkText) + '<span aria-hidden="true">→</span></a></article>';
  }

  function renderHome() {
    const target = document.getElementById("featured");
    if (!target) return;
    target.innerHTML = featuredIds.map(id => projects.find(project => project.id === id)).filter(Boolean).map(project => card(project, true)).join("");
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
    const metricInArtwork = !p.image && p.id !== "milana" && p.metric;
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
    try { localStorage.setItem("portfolio-language", language); } catch { /* Storage is optional. */ }
  }

  document.querySelectorAll("[data-locale]").forEach(button => button.addEventListener("click", () => applyLanguage(button.dataset.locale)));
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
})();
