# Ismoiljon Masharipov — portfolio

Korean-first, bilingual portfolio for a backend and full-stack engineer. Static HTML, CSS and a small data-driven JavaScript layer. GitHub Pages hosts the site without a build step.

Live site: https://ismoiljon1101.github.io/deepseek-portfolio/

## Structure

- `index.html` introduces the candidate, a kinetic software architecture study, an animated five-project reel, career timeline, skills and contact.
- `projects.html` provides the full project gallery with category and search filtering.
- `work.html?id=...` displays a shareable case study. Cases distinguish verified achievements, scope and project maturity.
- `project-catalog.js` contains bilingual project descriptions, public proof links, actual screenshots and verified metrics.
- `site.js` handles Korean/English localization, project reel selection and playback, motion preferences, scroll activity, responsive project views and legacy project-link redirects.
- `system-visual.js` draws the original responsive software-architecture sculpture with projected 3D Canvas geometry and visible data pulses.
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

## Systems in Motion — second design pass

The second research pass compared motion-led developer portfolios and Korean editorial design, then reviewed the 36 public repositories by product and maturity. The homepage uses a dark typographic introduction with a signal-orange, keyboard-operable system selector, followed by a warm-paper project index. The archive now contains 21 project groups, including three additional early projects. The diagrams illustrate documented component flows; screenshots come from existing published product assets. The opening motion is brief, and interaction follows the operating system's reduced-motion preference.

- [Stefan Vitasović's portfolio case study](https://tympanus.net/codrops/2025/03/05/case-study-stefan-vitasovic-portfolio-2025/) and [Joffrey Spitzer's motion case study](https://tympanus.net/codrops/2026/02/18/joffrey-spitzer-portfolio-a-minimalist-astro-gsap-build-with-reveals-flip-transitions-and-subtle-motion/): typographic motion, strong composition and precise reveals.
- [Studio fnt](https://studiofnt.com/) and [E Roon Kang's Typojanchi work](https://eroonkang.com/feature/typojanchi-2015): editorial composition and meaningful graphic navigation.
- [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) and [web.dev animation performance](https://web.dev/articles/animations-overview): expressive display typography and efficient motion with transforms and opacity.
- [WCAG animation from interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html): honor reduced-motion preferences.

## Kinetic exhibition — animation-first revision

The second design was too still after its initial reveals, especially when arriving at `#work` on a phone. The new art direction uses an ivory and cobalt editorial composition, contrasting display and italic typography, a continuously animated custom Canvas architecture study, and a project reel with image transitions, an animated progress rail and scroll-linked movement. Real project screenshots and documented architecture remain the evidence for each case. The reel stops when the visitor chooses a case, pauses while reading or when offscreen, and can be restarted using its playback control. A sticky motion control and the operating system's reduced-motion preference govern nonessential motion; the Canvas engine stops rendering when out of view or when the document is hidden.

- [Emotion Agency's creator case study](https://tympanus.net/codrops/2026/12/18/emotion-agency/) and [Dondre Green's creator case study](https://tympanus.net/codrops/2025/01/07/case-study-dondre-green/): a recurring animated visual subject and distinct scrolling transitions.
- [FAVE's Break the Frame](https://www.faveinc.com/work/break-the-frame) and [STUDIO-JT's b.stage](https://www.studio-jt.co.kr/en/work/bstage/): meaningful motion, visual clarity and real interface imagery.
- [Web animation performance](https://web.dev/articles/animations-overview) and [WCAG pause, stop, hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html): visible, controllable motion that does not interfere with content.

## Maintain

Edit the project catalog, update the résumé links when a newer public version is published, and verify both languages on desktop and mobile. Keep claims grounded in known evidence and explicitly label prototype, offline evaluation, self-reported metric or client-delivered status where applicable.

Serve the folder locally with `python -m http.server 8770`, then open `http://127.0.0.1:8770/`. Commit and push to `main` to update GitHub Pages.
