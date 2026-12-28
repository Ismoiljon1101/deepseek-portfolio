# Ismoiljon Masharipov — portfolio

Korean-first, bilingual portfolio for a backend and full-stack engineer. Static HTML, CSS and a small data-driven JavaScript layer. GitHub Pages hosts the site without a build step.

Live site: https://ismoiljon1101.github.io/deepseek-portfolio/

## Structure

- `index.html` introduces the candidate, three featured projects, career timeline, skills and contact.
- `projects.html` provides the full project gallery with category and search filtering.
- `work.html?id=...` displays a shareable case study. Cases distinguish verified achievements, scope and project maturity.
- `project-catalog.js` contains bilingual project descriptions, public proof links, actual screenshots and verified metrics.
- `site.js` handles Korean/English localization, responsive project views and legacy project-link redirects.
- `styles.css` contains visual tokens, desktop/mobile layouts, focus states, reduced-motion and print styles.

The résumé buttons point to the already published bilingual v4 résumé PDFs on the separate portfolio-deck repository. The portfolio PDF links point to its confirmed v6 release. Older portfolio/application PDFs remain historical assets and are not linked in the redesigned navigation.

## Study and design decisions — December 28, 2026

The previous live homepage measured about 13,005 CSS pixels at 1280×720 and 25,325 at 390×844. It repeated evidence across long cases, work history, skills and working style. This revision establishes a quick recruiting path from the summary to selected work, then a separate searchable archive. A survey of 36 public GitHub repositories identified 18 credible project groups. Related backend, PWA and mobile repositories are grouped as one product; prototypes, delivered software and production work have distinct status labels. The homepage emphasizes Milana ERP, PosBoss and PasarHalal, while the full catalog includes applied AI, IoT and engineering tools. Existing product screenshots are used as actual UI evidence; the Milana diagram is a simplified conceptual illustration.

Research references:

- [NN/g, scanning with descriptive headings](https://www.nngroup.com/articles/layer-cake-pattern-scanning/) and [scrolling and attention](https://www.nngroup.com/articles/scrolling-and-attention/): prioritize concise, easy-to-scan evidence.
- [Toss AI engineering hiring](https://toss.im/career/job-detail?job_id=7825510003): describe ownership, technical decisions, results and measurement.
- [Rauno Freiberg](https://rauno.me/), [Anthony Fu](https://antfu.me/projects), [Lee Dongwook](https://jojoldu.github.io/), and [Jo Hyunwoo](https://2jang.dev/): direct identity, clear project groupings and compact career summaries.
- [Pretendard](https://github.com/orioncactus/pretendard) and [W3C Korean layout requirements](https://www.w3.org/TR/klreq/): readable Hangul/Latin hierarchy with deliberate wrapping.
- [WCAG reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) and [target-size guidance](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html): responsive layouts, keyboard access and comfortable controls.

## Maintain

Edit the project catalog, update the résumé links when a newer public version is published, and verify both languages on desktop and mobile. Keep claims grounded in known evidence and explicitly label prototype, offline evaluation, self-reported metric or client-delivered status where applicable.

Serve the folder locally with `python -m http.server 8770`, then open `http://127.0.0.1:8770/`. Commit and push to `main` to update GitHub Pages.
