(() => {
  "use strict";

  const projects = window.portfolioProjects || [];
  const page = document.body.dataset.page;
  const params = new URLSearchParams(location.search);
  const hashAliases = { more: "projects.html", stack: "#experience", how: "#experience" };
  const featuredIds = ["posboss", "milana", "pasarhalal", "medaccess", "fishlinic", "meditech"];
  const featuredProjects = featuredIds.map(id => projects.find(project => project.id === id)).filter(Boolean);
  const listedProjects = [...featuredProjects, ...projects.filter(project => project.showInIndex !== false && !featuredIds.includes(project.id))];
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
  let featureObserver;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let motionChoice = null;
  try { motionChoice = localStorage.getItem("portfolio-motion"); } catch { /* Optional storage. */ }
  let motionEnabled = motionChoice === "on" || (motionChoice !== "off" && !reducedMotion.matches);

  const labels = {
    details: {ko: "구현 사례 보기", en: "View case study"},
    detailsCompact: {ko: "프로젝트 보기", en: "View project"},
    all: {ko: "전체 프로젝트", en: "All projects"},
    problem: {ko: "업무 배경", en: "Business context"},
    approach: {ko: "엔지니어링 및 아키텍처", en: "Engineering & architecture"},
    result: {ko: "납품 및 성과", en: "Delivery & impact"},
    limit: {ko: "검증 범위", en: "Scope & evidence"},
    stack: {ko: "기술 스택", en: "Technology"},
    proof: {ko: "규모 및 성과", en: "Scale & impact"},
    screenshots: {ko: "제품 화면", en: "Product screens"},
    architecture: {ko: "시스템 설계", en: "System design"},
    fullImage: {ko: "원본 이미지 열기", en: "Open full-size image"},
    projects: {ko: "개 프로젝트", en: " projects"},
    noResults: {ko: "일치하는 프로젝트가 없습니다. 다른 검색어 또는 분류를 선택하세요.", en: "No projects match. Try a different search or category."},
    notFound: {ko: "프로젝트를 찾을 수 없습니다.", en: "Project not found."},
    motion: {ko: "모션", en: "Motion"},
    motionPause: {ko: "모션 일시 정지", en: "Pause motion"},
    motionPlay: {ko: "모션 재생", en: "Play motion"},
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
        escape(local(p.image.src)) + '" alt="' + escape(local(p.image.alt)) + '"' + (eager ? ' loading="eager"' : ' loading="lazy"') + ' decoding="async"></div>';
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
    if (p.metric) return '<div class="project-metric"><strong>' + escape(p.metric.value) + '</strong><span>' + escape(local(p.metric)) + '</span></div>';
    return p.highlight ? '<p class="project-highlight">' + escape(local(p.highlight)) + '</p>' : "";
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

  function featureArtwork(project) {
    if (project.id === "milana" && project.gallery?.[0]) {
      const workflow = project.gallery[0];
      return '<div class="enterprise-artwork"><div class="enterprise-scale"><div><strong>3</strong><span>' + (language === "ko" ? "생산 공장" : "production plants") + '</span></div><div><strong>18,000</strong><span>' + (language === "ko" ? "일일 완제품 생산" : "garments per day") + '</span></div></div><figure><img src="' + escape(local(workflow.src)) + '" alt="' + escape(local(workflow.alt)) + '" loading="lazy"></figure><p>' + (language === "ko" ? "회사 공개 규모 · 제조 ERP 업무 흐름" : "Company-reported scale · manufacturing ERP workflow") + '</p></div>';
    }
    if (!project.image) return visual(project);
    const photos = (project.gallery || []).filter(item => item.kind === "portrait");
    const secondary = project.image.kind === "portrait" ? photos.slice(0, 2) : photos.slice(0, 1);
    const items = [project.image, ...secondary];
    const layout = project.image.kind === "portrait" ? "phone-spread" : secondary.length ? "desktop-plus-phone" : "single-screen";
    return '<div class="case-artwork ' + layout + '">' + items.map(item => '<figure><img src="' + escape(local(item.src)) + '" alt="' + escape(local(item.alt)) + '" loading="lazy" decoding="async"></figure>').join("") + '</div>';
  }

  function featureCard(project) {
    return '<article class="case-card" data-project="' + escape(project.id) + '"><a class="case-cover" href="' + projectUrl(project.id) + '" aria-label="' + escape(project.title + " — " + label("details")) + '">' +
      featureArtwork(project) + '</a><div class="case-copy"><p class="project-status">' + escape(local(project.featureStatus || project.status)) + '</p><h3><a href="' + projectUrl(project.id) + '">' + escape(project.title) + ' <span aria-hidden="true">↗</span></a></h3><p>' +
      escape(local(project.featureSummary || project.summary)) + '</p>' + metric(project) + '</div></article>';
  }

  function renderHome() {
    const target = document.getElementById("featured");
    if (!target) return;
    target.innerHTML = featuredProjects.map(featureCard).join("");
    featureObserver?.disconnect();
    if ("IntersectionObserver" in window) {
      featureObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => entry.target.classList.toggle("case-visible", entry.isIntersecting));
      }, {threshold: 0.08});
      target.querySelectorAll(".case-card").forEach(card => featureObserver.observe(card));
    }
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
  }

  function setMotionChoice(enabled) {
    motionChoice = enabled ? "on" : "off";
    try { localStorage.setItem("portfolio-motion", motionChoice); } catch { /* Optional storage. */ }
    applyMotion();
  }

  function renderArchive() {
    const grid = document.getElementById("project-grid");
    const search = document.getElementById("project-search");
    const count = document.getElementById("catalog-count");
    if (!grid || !search || !count) return;
    const query = search.value.trim().toLowerCase();
    const results = listedProjects.filter(project => {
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

  function galleryGroup(items, title, diagrams = false) {
    if (!items.length) return "";
    return '<section class="case-gallery"><h2>' + escape(title) + '</h2><div class="gallery-grid' + (diagrams ? ' diagram-gallery' : '') + '">' + items.map(item =>
      '<figure class="gallery-item ' + escape(item.kind || 'landscape') + '"><a href="' + escape(local(item.src)) + '" target="_blank" rel="noopener" aria-label="' + escape(label("fullImage") + ' — ' + local(item.caption)) + '"><img src="' + escape(local(item.src)) +
      '" alt="' + escape(local(item.alt)) + '" loading="lazy" decoding="async"></a><figcaption>' + escape(local(item.caption)) + '</figcaption></figure>').join("") + '</div></section>';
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
    const listedIndex = listedProjects.findIndex(project => project.id === p.id);
    const previous = listedIndex >= 0 ? listedProjects[listedIndex - 1] : null;
    const next = listedIndex >= 0 ? listedProjects[listedIndex + 1] : null;
    const gallery = p.gallery || [];
    const productScreens = galleryGroup(gallery.filter(item => item.kind !== "diagram"), label("screenshots"));
    const diagrams = galleryGroup(gallery.filter(item => item.kind === "diagram"), label("architecture"), true);
    const caption = p.image?.caption ? '<figcaption>' + escape(local(p.image.caption)) + '</figcaption>' : "";
    const fullArtwork = p.image ? '<a class="detail-image-link" href="' + escape(local(p.image.src)) + '" target="_blank" rel="noopener" aria-label="' + escape(label("fullImage") + ' — ' + local(p.image.alt)) + '">' + artwork + '</a>' : artwork;
    const art = artwork ? '<figure class="detail-visual">' + fullArtwork + caption + '</figure>' : "";
    target.innerHTML = '<section class="detail-heading"><p class="project-status">' + escape(local(p.status)) + '</p><h1>' + escape(p.title) + '</h1><p>' + escape(local(p.summary)) + '</p></section>' +
      '<div class="detail-hero' + (artwork ? "" : " detail-hero-compact") + '">' + art + '<aside class="detail-summary">' +
      ((p.metric && !metricInArtwork) || p.highlight ? '<h2>' + escape(label("proof")) + '</h2>' + metric(p) : "") +
      '<h2>' + escape(label("stack")) + '</h2>' + renderTags(p.stack) + '</aside></div>' +
      productScreens +
      '<div class="detail-body">' + block(label("problem"), detail.problem) + block(label("approach"), detail.approach) + block(label("result"), detail.result) + block(label("limit"), detail.limit, "limit") + '</div>' +
      diagrams +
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
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle("section-arrive", entry.isIntersecting);
      });
    }, {threshold: 0.06});
    document.querySelectorAll(".work-section, .experience, .contact-panel").forEach(element => observer.observe(element));
  }
})();
