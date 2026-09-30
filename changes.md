# TempMail Nova - Claude continuation prompt and change handoff

> Read this entire file before editing. Continue the existing work; do not restart or rebuild the application. The website is live and functional. The next priority is consistent public-page/blog design, accurate useful content, technical SEO, and AdSense readiness. All work remains local until the owner explicitly authorizes deployment.

## 1. Your role and objective

You are the senior frontend engineer, product designer, technical SEO specialist, and content editor continuing TempMail Nova.

Bring the remaining public pages and existing blogs up to the standard of the current homepage. Keep the same restrained white/green identity. Prioritize useful content and search intent over decorative redesign or keyword repetition. The owner dislikes generic AI-looking design and writing; achieve this through careful editing, specificity, truthful product knowledge, and genuine reader value. Do not attempt to disguise authorship, game AI detectors, invent personal experience, or promise AdSense approval.

Complete the actual implementation and testing, rather than stopping after recommendations. Show the owner the local URL promptly and keep it running where possible. Give short progress updates. Do not push, commit, deploy, submit to AdSense, submit Search Console changes, or alter production configuration without explicit authorization.

## 2. Read the current state first

Workspace: `D:\Temp Mail` on Windows PowerShell.

Read:

1. Any applicable `AGENTS.md` files.
2. `git status --short` and `git diff` to understand uncommitted work. Preserve it.
3. `docs/LANDING_SEO_AUDIT.md` for findings, sources, evidence, and limitations.
4. `artifacts/qa-report.json` for actual test results.
5. `client/package.json`, `client/next.config.mjs`, `client/app/layout.tsx`.
6. `client/app/page.tsx`, `client/app/globals.css`, and landing components.
7. `client/lib/seo.ts`, `client/lib/structured-data.tsx`, `client/app/robots.ts`, `client/app/sitemap.ts`.
8. `client/lib/blog-posts.ts`, `client/app/blog/page.tsx`, `client/app/blog/[slug]/page.tsx`.
9. All public page components listed below.
10. Mailbox context and API usage before touching anything that could affect it.

Framework: Next.js 14 App Router, React 18, TypeScript, Tailwind, Lucide. The README mentions Vite/React 19 and is stale; trust installed packages and source. Backend: Express, MongoDB, Redis/BullMQ, Socket.io and SMTP ingestion. Do not migrate the framework or replace this architecture.

The last preview ran at `http://127.0.0.1:3000` using a production build connected to `https://api.tempmailnova.com`. Confirm the process still exists rather than assuming it does. `.env.local` points to the deployed API/socket host; preserve unrelated values and do not print secrets.

## 3. What was already implemented

### Homepage and shared UI

- Product-led H1: "Free temporary email. Keep your inbox personal."
- Generator and live inbox next to each other on desktop, stacked on mobile.
- Prominent Copy email action; secondary New address, Custom address, Refresh inbox, Delete.
- Compact verified feature strip, exactly three setup steps, use cases, privacy explanation, comparison table, contextual guide links, six visible FAQ disclosures, final CTA.
- White background, Manrope typography, restrained green, light borders, moderate radii, minimal shadows.
- Shared header/footer updated. Navigation: Home, How it works, Guides, FAQ.
- Skip link, accessible native FAQ disclosure, keyboard-operable message rows, modal Escape/focus trap/focus return, mobile menu Escape handling.
- QR library loaded on demand. QR contains the address as text, not a mailbox-login URL.
- Existing contact form and routing remain intact.

### Technical SEO

- `client/lib/seo.ts` centralizes self-canonical, title, description, Open Graph and Twitter metadata.
- Root homepage canonical removed to prevent inherited wrong canonicals.
- Contact page gets its own server layout metadata.
- FAQ route now has its own H1.
- Duplicate title-brand suffixes corrected.
- All public pages use the 1200x630 white/green social preview.
- Sitemap includes nine static public pages and 23 existing articles. Invented build-time lastmod/daily-frequency fields removed; existing article publication dates retained.
- Nonfunctional SearchAction removed from WebSite schema.
- Homepage uses accurate WebApplication schema, alongside existing WebSite/Organization. Articles and breadcrumbs remain supported.
- FAQ markup was removed from active pages; useful FAQs remain visible and server-rendered. Google retired FAQ rich results in May 2026; re-check current guidance before adding any new rich-result strategy.
- Admin/dashboard retain noindex metadata; private headers added in Next configuration.
- API response privacy headers were added in `server/src/middleware/privateDataHeaders.js` and mounted under `/api`. This does not change routes, authentication, response bodies, database behavior, or email processing.
- Mailbox UI marked data-nosnippet. This limits snippets; it is not access control or a replacement for noindex.

### Analytics and functional improvements

- Existing GA4 property preserved: `G-J8FT80QMWD`.
- `client/lib/analytics.ts` only accepts fixed event fields; never send addresses, bodies, subjects, message IDs, or other mailbox content.
- Events: generate_email, copy_email, refresh_inbox, receive_email, create_new_address, click_how_it_works, click_guide, faq_open.
- Background polling does not fire manual refresh events. Receive events are deduplicated.
- Visible generation/refresh errors added. Initial effect guarded against duplicate generation in development Strict Mode.
- Existing socket subscription and five-second polling retained.
- HTML viewer retains the existing server-sanitized HTML path; plain-text fallback is rendered as escaped React text.

## 4. Important unfinished items and known limitations

Do not conceal these or call all checks passed:

1. Last full browser suite: **105 of 106 assertions passed**. All 32 public pages and seven requested viewport widths passed. The unresolved assertion is the API response's noindex header.
2. The already-deployed backend does not yet include the new privacy-header middleware. Its response also overwrites frontend rewrite headers. The direct API fix must be deployed with the backend later. Do not deploy it now. Local middleware tests passed; production verification remains outstanding.
3. Next start initially ran inside a restricted sandbox, causing API-proxy EACCES errors. Restarting with permitted network access restored proxy responses to HTTP 200. Do not misdiagnose this environment restriction as a backend failure.
4. A production build passed and is serving. **Two small text/encoding corrections in FAQ and InboxList happened after that build.** Rebuild before calling the served preview an exact match for source. The server header middleware was also extracted into a separate tested module after the build.
5. External SMTP delivery was not exercised. Incoming-message rendering, custom submission and deletion were tested with a local API fixture. Real address generation, copy, new address, refresh, expiry duration and polling were tested against the deployed API.
6. Sample local lab numbers were LCP 684ms and CLS 0.000265, unthrottled. These are not production field Core Web Vitals. INP remains unmeasured. Do not present a green CWV score or performance improvement percentage.
7. Public http/www redirect behavior and indexing status need production/hosting checks. Local canonical values and existing redirect aliases passed.
8. GA4 property settings, Search Console and the actual AdSense account were not accessible. Instrumentation is not proof that production reports contain those events yet.
9. Legacy legal/privacy text still mentions advertising/logging practices. Audit against actual integrations and owner facts; never silently invent legal claims or a fake cookie-consent implementation.
10. Some unsupported article claims were corrected, but **the entire 23-post library has not received a complete editorial fact-check**. The next phase must do this.
11. Current generated artifacts/screenshots are untracked, as are new source files. Do not delete or reset uncommitted changes. Old screenshots named landing-desktop/mobile and email-card-desktop/mobile predate the latest design; use `artifacts/final-1440.png` and `artifacts/final-390.png` as the latest full-page references.

## 5. Non-negotiable product facts

Verify these from source and current API behavior before repeating them:

- No signup is needed for the public receive-only inbox.
- Addresses are generated automatically on entry; custom addresses are supported.
- Current configured mailbox lifetime is 24 hours. Actual expiry comes from backend `expiresAt`.
- Cleanup runs asynchronously. Do not promise deletion at an exact second or prove complete backup erasure from TTL configuration alone.
- Messages update using Socket.io and periodic polling.
- Anyone who knows an inbox address may be able to access its messages; this is not a confidential password-protected personal mailbox.
- Do not promise anonymity, encryption at rest, zero logs, complete tracking protection, guaranteed deliverability, or compatibility with every site.
- QR sharing does not transfer an authenticated mailbox session.
- No banking, healthcare, identity documents, sensitive passwords, long-term accounts or account-recovery recommendations for temporary inboxes.
- Do not encourage fraud, spam, evading verification, circumventing service restrictions, or repeated free-trial abuse.

## 6. Remaining routes and rollout order

Public static routes:

`/`, `/about`, `/contact`, `/faq`, `/how-it-works`, `/privacy`, `/terms`, `/cookies`, `/blog`.

Article template: `/blog/[slug]`. Private application routes: `/admin`, `/dashboard`. Do not make private pages indexable or add them to the public sitemap.

Work in this order:

### Step 1: Establish a shared public-page visual system

Use the current homepage as the design source. Reuse `.nova-container`, the shared header/footer, section hierarchy and colors. Create small reusable layout primitives if helpful; avoid another UI framework or giant dependency.

Reference colors: ink `#203b2e`, green `#286648`, muted `#58695e`, border `#e0e7df`. White surfaces and occasional light green/neutral section backgrounds. Roughly 12-16px radii where needed, 1px borders, soft shadows. Keep existing TempMail Nova branding.

Article body copy should be comfortably readable (about 16-18px, generous line height, approximately 65-75 characters per line). Legal and information pages should not inherit tiny utility-widget text. Respect keyboard focus, contrast, reduced motion and mobile touch targets.

Do not copy the homepage mailbox onto every page. Shared design language does not mean identical layouts or repeated promotional blocks.

### Step 2: Redesign the guides index

Edit `client/app/blog/page.tsx`.

- Replace the old dark/gradient/cyber-style featured panel with restrained editorial styling.
- Clear H1 such as "Temporary email & privacy guides".
- Organize by useful reader topics: Getting started, Privacy & safety, Verification & troubleshooting, Testing & development.
- Use real categories from the content inventory. No fake search field unless fully implemented.
- Use simple article rows or a restrained editorial grid, with a small number of genuinely helpful featured resources.
- Preserve all existing URLs, crawlable links and correct metadata.
- If adding filters, ensure every indexable article remains discoverable in server-rendered links and the sitemap. Avoid creating indexable duplicate filter URLs.

### Step 3: Improve the article template once

Edit `client/app/blog/[slug]/page.tsx`.

- Same header/footer, colors and spacing as the homepage.
- One H1, breadcrumbs, accurate byline and date, short direct introduction.
- Readable article measure and logical H2/H3 structure.
- Optional table of contents for genuinely long articles, with unique working section IDs.
- Tables fit mobile; code blocks scroll locally without making the page overflow.
- Use callouts only for meaningful cautions or actionable information.
- Keep a small relevant related-reading section and one useful product CTA.
- No fake authors, credentials, testing claims, review scores or "updated today" timestamps.
- If using Article/BlogPosting dateModified, add a real optional modified date to the data model and update it only when substantive edits are made. Never stamp all posts with the current date automatically.

### Step 4: Inventory and edit all 23 existing articles

Source: `client/lib/blog-posts.ts`. Create a content audit table before rewriting, including URL, intent, usefulness, claim issues, overlap, recommended action and status.

Existing slugs:

1. what-is-temporary-email
2. how-temporary-email-works
3. protect-inbox-from-spam
4. temporary-email-vs-permanent-email
5. email-privacy-in-2026
6. best-temporary-email-services
7. temporary-email-for-otp
8. temporary-email-for-shopping
9. temporary-email-for-testing
10. are-temporary-email-addresses-safe
11. disposable-email-data-breach
12. temporary-email-for-software-demos
13. avoid-email-spam-ebooks
14. web-scraping-email-spam
15. temporary-email-for-gaming
16. email-headers-temporary-email
17. temporary-email-vs-email-alias
18. temporary-email-public-wifi
19. psychology-of-email-spam
20. temporary-email-qa-automation
21. temporary-email-for-chatgpt
22. temporary-email-for-claude-ai
23. temporary-email-for-ai-tools

Prioritize the first ten and homepage-linked guides. Then review every remaining post. Give special scrutiny to the three AI-service signup posts for overlap, unsupported current compatibility claims and inappropriate bypass advice. Verify named services using current official policies; never assume disposable addresses are accepted.

For every article:

- Answer a distinct reader question early.
- Remove generic introductions, repeated definitions, awkward exact-match keywords, pseudo-technical filler and unsupported statistics.
- Keep useful specifics: real product steps, appropriate examples, limitations, troubleshooting, tradeoffs.
- Check every product capability against source and every changing external claim against primary sources.
- Cite sources near claims where useful; do not fabricate experiments or experience.
- Preserve reasonable nuance: temporary email can separate addresses, not eliminate all tracking or prevent every data breach.
- Use contextual links to the most relevant guides, not the same link block everywhere.
- Recalculate displayed reading time from actual content if it is inaccurate.
- Do not use arbitrary word-count targets. A complete concise answer is better than a long repetitive article.
- For substantial overlap, propose consolidation with a clear URL/301/internal-link/sitemap plan. Do not delete established URLs or add mass noindex rules without a reviewed plan and evidence.

### Step 5: Bring remaining public pages into the same theme

- **About:** real purpose, service operation, clear limits and real contact path. No invented team, testimonials, user counts or certifications.
- **How it works:** user-first create/copy/receive steps, realistic delivery and expiry explanation; keep technical detail secondary and accurate.
- **FAQ:** preserve native accessible details and server-rendered answers. Avoid repeating the full homepage as a separate article.
- **Contact:** preserve EmailJS integration and form behavior. Improve form spacing, validation/status accessibility and mobile layout. Do not send a real contact message during QA without explicit authorization.
- **Privacy, Terms, Cookies:** calm readable legal-page layout, real business/service facts, accurate dates and actual data/ad/cookie practices. Seek missing operator facts only where necessary; do not invent legal compliance or replace legal review.
- **404:** same theme, genuine 404/noindex, useful Home/Guides links.

## 7. SEO work for every public page

1. Use the existing metadata helper where appropriate; retain route-specific canonicals.
2. One clear H1, useful H2/H3 hierarchy, descriptive links and accurate image alt text.
3. Unique natural title and description tailored to actual intent. No keyword lists or repeated brand suffix.
4. Preserve established URLs unless a justified consolidation plan requires a redirect.
5. Verify HTTPS/non-www canonical conventions, trailing-slash normalization and clean query handling.
6. Keep marketing copy and article content server-rendered; no content hidden from users for search engines.
7. Include only canonical, indexable public content in sitemap; use real modification dates.
8. Keep private inboxes, API responses, attachments and account pages out of the index. No fake mailbox URLs for SEO.
9. Validate JSON-LD syntax and content correspondence. Do not fabricate reviews/ratings or add FAQ markup expecting retired Google rich results.
10. Keep Open Graph and Twitter previews consistent with the brand and the page's own URL/title.
11. Crawl links and inspect 404s, redirect chains, duplicate titles/canonicals and orphan articles after editing.
12. Research current search intent and competitors without copying content. Do not claim exact volume/rank/backlinks without verified data.

No new `/temporary-email`, `/disposable-email`, `/temp-email-generator` clones. The homepage owns core product intent. Existing guides should own informational questions.

## 8. Should we add more blogs?

**Not as the first step. There are already 23 posts. Improve and differentiate them before adding volume.** AdSense readiness is not a fixed blog-count or word-count exercise.

After the audit, publish a small number only if a distinct unanswered user need is demonstrated. Candidate gaps to investigate, not automatic assignments:

- "Why is my temporary email not receiving messages?" Practical delivery troubleshooting based on real behavior.
- "What to do before a temporary inbox expires." Clear short-term access and recovery limitations.
- "Temporary inbox, email alias or personal address?" Prefer expanding the existing alias comparison if the intent overlaps.

Before each new post, document: target question, existing overlap, intended reader, unique evidence/examples, source plan and internal links. If the existing article can answer it cleanly, improve that article instead. Do not create 20 AI-tool/platform signup variants.

## 9. AdSense readiness: useful work, no guarantees

Check current official Google guidance, not folklore. Do not invent a minimum number of articles, minimum word count, minimum traffic threshold or guaranteed approval date.

- Original useful content and a working useful product.
- Clear navigation, About, Contact and truthful privacy/cookie information.
- No copied content, fake reviews, misleading security claims or deceptive buttons.
- No hidden SEO paragraphs, doorway pages, automated low-value article batches or made-up authorship.
- Do not add ads beside Copy/New/Delete in a way that causes accidental clicks.
- Do not add ads inside private mailbox/message content, or assume unreviewed received email is appropriate publisher inventory. Review applicable policies before any placement decision.
- Do not add ad code, account IDs, ads.txt publisher IDs or consent banners with invented settings. Account-specific configuration needs real values and owner authorization.
- If consent requirements apply to the intended regions/integrations, implement the appropriate real consent setup based on current official requirements, not a cosmetic accept button.
- Maintain honest sourcing and editorial quality whether tools assist the writing or not. Do not claim text is human-written if it is not.

Official references to re-check:

- https://support.google.com/adsense/answer/7299563
- https://support.google.com/adsense/answer/9724
- https://support.google.com/adsense/answer/23921
- https://support.google.com/adsense/answer/1261929
- https://developers.google.com/search/docs/fundamentals/creating-helpful-content
- https://developers.google.com/search/docs/fundamentals/using-gen-ai-content
- https://developers.google.com/search/docs/essentials/spam-policies
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag
- https://developers.google.com/search/updates

## 10. QA and local preview

Keep existing functionality intact. Run appropriate checks after changes:

```powershell
# From D:\Temp Mail\client
node node_modules/typescript/bin/tsc --noEmit
npm run build
npm run start -- --hostname 127.0.0.1

# From D:\Temp Mail
node --test server/test/privateDataHeaders.test.cjs
node --check server/src/server.js
git diff --check
```

The project uses `output: 'standalone'`; Next may warn when using next start. Follow the proper standalone layout if changing the local runner, including public/static assets, rather than removing production configuration casually. Stop only the process you started before rebuilding into the same `.next` directory. Do not kill unrelated processes.

Browser script: `client/scripts/qa-landing.cjs`. It requires an installed Playwright-compatible module and Chrome. No Playwright dependency was added to package.json. The previous environment used:

```powershell
$env:PLAYWRIGHT_MODULE='C:/Users/User/AppData/Local/npm-cache/_npx/e41f203b7505f1fb/node_modules/playwright-core'
node scripts/qa-landing.cjs
```

This cache path is machine-specific: check it before reuse. The script's API-header assertion is expected to remain unresolved while using the old deployed backend. Do not delete that assertion to manufacture a passing report. Verify the local header middleware separately and keep the production dependency explicit.

For the next phase, extend QA to the guides index, representative short/long articles, tables, About, Contact, legal pages and FAQ at 320, 375, 390, 430, 768, 1024 and 1440px. Verify keyboard navigation, readable text, no horizontal page overflow, contrast, menu/dialog focus and working anchors. Test the homepage mailbox again after changing shared CSS.

Verify metadata, canonical, robots, sitemap, JSON-LD, internal links and real 404 status. Distinguish live API checks from fixtures; do not send external emails/contact messages without authorization. Never log production mailbox content into reports.

## 11. Deliverables and completion criteria

Deliver:

1. Same-theme public pages, blog index and article template.
2. A completed 23-post editorial audit with actual actions and remaining issues.
3. Improved copy and SEO for the pages/articles you changed.
4. Any proposed new article briefs, justified by gaps rather than volume.
5. Updated audit and QA report with evidence and known limitations.
6. Desktop/mobile screenshots and a running local URL.
7. A concise owner-facing summary of changes and production-dependent steps.

Do not label the site "AdSense approved", "guaranteed approval", "guaranteed ranking", "100% private", or "fully verified" if any external/production checks remain. Do not end with an approval request for routine local edits. Complete authorized reversible work, leave it reviewable, and keep everything unpushed.

## Short instruction the owner can paste into Claude

Read `changes.md` and `docs/LANDING_SEO_AUDIT.md` in `D:\Temp Mail`. Continue the existing uncommitted TempMail Nova work. Keep the current homepage as the design reference, bring all remaining public pages and the blog index/article template into the same premium white/green theme, audit and improve all 23 existing articles for usefulness, accuracy and search intent, and strengthen SEO and AdSense readiness using current official guidance. Preserve all working mailbox/API/auth functionality. Prioritize existing content before proposing new blogs. Follow the ordered steps, verify build/mobile/metadata/links/functionality, keep the local preview running, report limitations honestly, and do not push or deploy.
