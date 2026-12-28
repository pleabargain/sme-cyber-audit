# SME Cyber Audit

A static field guide for small and midsize businesses that want to run their own cybersecurity audit and build on-premises detection for attacks against their network and tools.

**Live site:** <https://pleabargain.github.io/sme-cyber-audit/>. You can also open `index.html` locally.

Reviewed **28 December 2026**. Built on NIST CSF 2.0, CIS Controls v8.1, NIST SP 1300 and Cyber Essentials v3.3.

## What is on the site

- **The case** — what self-hosting buys you, and the maintenance it costs.
- **12-question self-audit** — scored against the six NIST CSF 2.0 functions, with each question mapped to CIS Controls v8.1 IG1 safeguards so one answer set serves both frameworks. Answers stay in the browser (`localStorage`); no data is sent anywhere.
- **90-day build path** — three phases: signal, watch, respond. Each phase ends with evidence.
- **17-tool on-prem stack** — filterable catalog with license, operating load, the catch, and a release/date snapshot for each tool.
- **Operating rhythm** — a realistic cadence, cost lines and metrics for a small team.
- **Guardrails** — safe scanning and self-hosting rules, plus a downloadable scan authorization template.
- **Straight answers** — common trade-offs, and a source list with primary references.

## Run locally

There is no build step and no dependency install. Serve the folder with any static HTTP server:

```bash
python3 -m http.server 3000
# open http://localhost:3000
```

You can also open `index.html` directly in a browser. The site makes no network requests.

## Deploy to GitHub Pages

1. Push this repository to GitHub with `main` as the default branch.
2. In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main`, or run **Actions → Deploy static site to Pages → Run workflow**.
4. The workflow in `.github/workflows/pages.yml` downloads the six Latin woff2 font files from the pinned `@fontsource` packages on jsDelivr, verifies their SHA-256 hashes, then uploads the repository root and deploys it. The fonts stay self-hosted on the site: the page loads them from its own origin. The URL appears in the workflow output and under **Settings → Pages**.

The workflow uses the current GitHub Pages actions: `checkout@v7`, `configure-pages@v6`, `upload-pages-artifact@v5`, `deploy-pages@v5`.

## Project layout

```text
index.html                         All page content
assets/css/styles.css              Design system and responsive layout
assets/js/app.js                   Mobile nav, tool filter, self-audit and scoring
assets/fonts/                      Self-hosted woff2 fonts (fetched at deploy) + OFL licenses
assets/img/favicon.svg             Site icon
templates/self-audit-scorecard.md  Printable version of the 12 questions
templates/scan-authorization.md    One-page scan scope and authorization note
.github/workflows/pages.yml        GitHub Pages deployment
```

## Editing the guide

- **Audit questions, function copy and next actions:** edit the `AUDIT`, `LEVELS` and `NEXT_ACTIONS` objects in the self-audit section of `assets/js/app.js`. Progress and the 24-point total come from the question count. The level bands in `LEVELS` assume 24 points, so update them too if you change the number of questions.
- **Tools and filter counts:** edit `#tool-grid` in `index.html`. Each card needs `data-category="audit|network|detect|respond"`. Update the filter totals, the tool count copy and the "Seventeen tools" phrase in the section intro if the list changes.
- **Sources and release dates:** update the "Reviewed" date in the hero, section intros, sources and footer, then recheck every version and license link.
- **Sources wording:** tool versions, release dates and license terms are a point-in-time snapshot. Check the vendor's release and license pages before changing a claim.

## Content review checklist

Run this before each update:

- [ ] Every version and release date matches the linked official page.
- [ ] License labels match the current edition/component (especially Security Onion, Wazuh, Greenbone, TheHive, YARA-X and n8n).
- [ ] Hardware minimums match vendor documentation.
- [ ] All links resolve, and no vendor sponsorship has been introduced.
- [ ] The audit questions still cover all six CSF 2.0 functions.
- [ ] Test the audit in a browser: answer all 12, refresh, reset; then test each tool filter.
- [ ] Check keyboard focus, mobile layout and reduced-motion rendering.

## Content rules

- Do not treat a tool, dashboard or score as proof of compliance.
- Keep the "watch-out" on every tool. A free license is not an operating model.
- Prefer primary sources: standards bodies, government guidance and project documentation.
- Do not invent prices, universal retention periods or hardware sizing. Say what depends on telemetry and context.
- Mark illustrative diagrams as illustrative.

## License

Code and original site content are released under the [MIT License](LICENSE). Fonts remain under the SIL Open Font License (see `assets/fonts/OFL-*.txt`). Linked third-party sources and tools keep their own licenses and terms.

This guide is educational information, not legal, compliance or incident-response advice.
