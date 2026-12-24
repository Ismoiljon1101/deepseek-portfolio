# deepseek-portfolio

Web version of Ismoiljon Masharipov's portfolio. Korean-first single page with an EN toggle, no build step.

Live: https://ismoiljon1101.github.io/deepseek-portfolio/

## Structure

- Header + hero: open-to-work status, headline, 4 proof numbers, PDF/resume/GitHub links.
- `01` Six case studies: MILANA Suite, PosBoss, PasarHalal Korea, MedAccess AI, Fishlinic, Allergy AI Companion. Each follows problem → approach → result, with role, period, team size, metrics, and screenshots/diagrams.
- `02` Also built: AI/automation, product/commerce, infra/tools, plus early work.
- `03` Experience timeline.
- `04` Stack mapped to where each tool was actually used, and test/proof strip.
- `05` Four working principles + AI working-style block.
- Contact, visa/status facts, and document downloads.

## Files

- `index.html`: content, inline KO/EN toggle, mobile nav, print-only table of contents.
- `styles.css`: editorial warm-paper/ink/navy layout, responsive breakpoints, accessibility states, print rules (`@page A4`, cover + one case per page).
- `assets/`: compressed screenshots, application PDFs, and `portfolio_ko.pdf` / `portfolio_en.pdf` generated from this page.
- `.nojekyll`: disable Jekyll on GitHub Pages.

## Edit

Edit `index.html` and `styles.css`, commit, push to `main`. Pages redeploys in about a minute.

Bilingual copy uses Korean as the default element text and `data-en="..."` for English. `data-en-href` swaps links (for example the portfolio PDF per language). The toggle stores the chosen language and updates `<html lang>` and the title.

## PDFs

`portfolio_ko.pdf` (12 pages) and `portfolio_en.pdf` (13 pages) were rendered from the live HTML with Chromium print media and the print rules in `styles.css`: page 1 is a cover + contents, pages 2-7 are one case per page, then the other projects, experience, stack, working style, and contact.

Regenerate after content changes by serving `portfolio_v2/web` on `http://127.0.0.1:8770/`, switching language in the browser, emulating `print` media, and calling Playwright `page.pdf(prefer_css_page_size=True, print_background=True)`.

## Research and design decisions

See [`../PORTFOLIO_RESEARCH_2026-12-24.md`](../PORTFOLIO_RESEARCH_2026-12-24.md) for the Korean portfolio scan, sources, and what changed from the previous version.
