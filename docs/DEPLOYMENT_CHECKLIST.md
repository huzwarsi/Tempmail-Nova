# Deployment checklist: public pages, guides and SEO release

Prepared 2026-09-30. Nothing has been committed or pushed. **A push to `main` triggers `.github/workflows/deploy.yml`, which deploys to production on EC2.**

## 1. What ships

| Area | Files |
|---|---|
| Guides content and SEO | `client/lib/blog-posts.ts`, `client/app/blog/page.tsx`, `client/app/blog/[slug]/page.tsx`, `client/components/blog/ShareButtons.tsx` |
| Public pages | `client/app/{about,how-it-works,faq,contact,privacy,terms,cookies}/page.tsx`, `client/app/not-found.tsx`, `client/app/contact/layout.tsx` |
| Shared UI | `client/components/common/{PageHeader,LegalPage,Footer}.tsx`, `client/components/inbox/EmailViewer.tsx`, `client/app/globals.css` |
| SEO plumbing | `client/lib/seo.ts`, `client/lib/structured-data.tsx`, `client/app/sitemap.ts`, `client/app/robots.ts`, `client/app/layout.tsx` (Consent Mode defaults) |
| Earlier phase (landing, analytics, headers) | homepage/inbox components, `client/lib/analytics.ts`, `client/next.config.mjs`, `server/src/middleware/privateDataHeaders.js`, `server/src/server.js` |
| Tests/QA (optional to commit) | `client/scripts/qa-landing.cjs`, `client/scripts/qa-public.cjs`, `server/test/` |
| Docs | `docs/LANDING_SEO_AUDIT.md`, `docs/CONTENT_AUDIT.md`, this file |

**Do not commit:** `landing-desktop.png`, `landing-mobile.png`, `email-card-desktop.png`, `email-card-mobile.png` (outdated screenshots at repo root), and probably `artifacts/` (QA output) and `changes.md` (internal handoff). No mailbox, inbox, refresh or expiry logic was changed in this phase.

## 2. Before merging

- [ ] Someone reads the 23 rewritten guides and the Privacy/Terms/Cookies pages (legal review recommended).
- [ ] Fill in owner facts: legal entity, jurisdiction, log retention period (see `docs/CONTENT_AUDIT.md`, "Owner decisions").
- [ ] Production `server/.env` does not use the placeholder values from `.env.example` (`JWT_SECRET`, `ADMIN_PASSWORD`, etc.).
- [ ] Local checks, all passing on 2026-09-30:
  - `node node_modules/typescript/bin/tsc --noEmit` (client)
  - `npm run build` (client, 40 routes)
  - `node --test server/test/privateDataHeaders.test.cjs`, `node --check server/src/server.js`, `git diff --check`
  - `node scripts/qa-public.cjs`: 737/737
  - `node scripts/qa-viewer.cjs`: 42/42 (mocked API; message viewer, images, sandbox)
  - `node scripts/qa-landing.cjs`: 105/106 (only failure: API noindex header, which passes once the backend with `privateDataHeaders.js` is deployed)

## 3. Deploy

1. Commit the files in section 1 on `Local`, open a PR to `main`, review the diff.
2. Merge. The workflow rebuilds the backend containers; confirm the frontend deployment also runs.
3. Deploy the backend and frontend together so the API privacy headers ship with the new pages.

## 4. Verify in production (first hour)

- [ ] `curl -I https://api.tempmailnova.com/api/v1/domain/public` includes `X-Robots-Tag: noindex, nofollow, noarchive` and `Cache-Control: private, no-store`.
- [ ] Homepage creates an address, Copy works, a real test email arrives, the 24-hour timer shows, Delete/New address work.
- [ ] `https://tempmailnova.com/sitemap.xml` lists 32 URLs; `/robots.txt` points to it.
- [ ] `http://`, `www.` and trailing-slash variants redirect to `https://tempmailnova.com/...` in one hop.
- [ ] A guide page source shows the new `<title>`, canonical, `BlogPosting` JSON-LD with `dateModified` 2026-09-30.
- [ ] An unknown URL returns HTTP 404.
- [ ] Contact form: send one real test message to confirm EmailJS delivery (only once you are happy to receive it).
- [ ] GA4 DebugView: `page_view` and product events arrive; no email addresses or message content in parameters. From an EEA/UK connection, confirm no `_ga` cookie is set.

## 5. Search Console (first week)

- [ ] Resubmit `sitemap.xml`.
- [ ] URL Inspection → Request indexing for `/`, `/blog`, and the top guides (what-is, is-it-safe, OTP, how-it-works).
- [ ] Watch the Pages report for new "Duplicate" or "Alternate page with canonical" issues.
- [ ] After 4–6 weeks, compare clicks/CTR per guide against the old titles before deciding on the proposed consolidation (see `docs/CONTENT_AUDIT.md`).

## 6. Rollback

Revert the merge commit on `main` and push; the workflow redeploys the previous version. No database migration is involved.
