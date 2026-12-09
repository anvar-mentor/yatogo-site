# YATOGO multipage website

Static company website: 13 service pages, client reviews and inline video, business tools, prices, contacts, blog and news. Russian, Uzbek (Latin), English, simplified Chinese and Turkish are generated as static HTML.

## Build and preview

Node.js is needed for development, not for serving the compiled website.

- `node scripts/build-rebuild.cjs` builds the review version.
- `node scripts/build-rebuild.cjs --production` builds publishable pages.
- Run `node scripts/build-seo.cjs` immediately afterwards to regenerate all five language trees, canonical links, hreflang and sitemap.
- `node scripts/preview-rebuild.cjs` starts a local preview. Set `PORT` to choose the port.
- `node --test tests/rebuild.test.cjs tests/refinement.test.cjs` runs the current regression checks.

Development data and templates are in `rebuild-content/`; shared CSS/JS is in `assets/rebuild/`. Original Russian article bodies and publication dates are retained in `rebuild-content/editorial/`. Existing historical generators and tests remain for reference; use the new build pipeline for this version.

## Languages

Russian is `/`; other versions use `/en/`, `/uz/`, `/zh/`, `/tr/`. Each section retains the language when navigating. `seo/*.html` are compatibility render targets for existing root query-language routing and must not be exposed as separate public pages.

Translations were prepared with machine assistance and editorial corrections to business terminology and primary copy. They are not certified legal translations. The owner approved the current version for publication on 2026-12-09.

## Contacts and analytics

Consultation links open Telegram directly. Request buttons open an accessible dialog on the current page. Submitting the form prepares a Telegram draft; delivery requires the visitor to confirm sending it. There is no configured server-side lead endpoint, and the interface does not claim automatic delivery.

Metrika 113132820 and Google Ads AW-18526692156 load only on the production hostname. Personal form fields carry the Webvisor masking class. Real recordings and masking still require verification in the analytics account.

Video reviews are user-supplied, compressed H.264/AAC files. They load on interaction and play inline with no fullscreen action.

## Deployment

The production branch is `server-current`, not `main`. See `deploy/DEPLOY.md` and `deploy/MULTIPAGE-RELEASE.md`. GitHub publication and server installation are separate steps. Preserve the active site, nginx configuration, TLS setup and verification files before updating.
