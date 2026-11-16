# TempMail Nova: landing, SEO and conversion audit

Date: 2026-09-30. Work is local only; nothing was pushed or deployed.

## Outcome and scope

The homepage now leads with the actual product category, an immediately usable address, a primary Copy email button and an adjacent live inbox on desktop. Mobile stacks these in the same order. It retains the existing Next.js 14 App Router, React 18, Express API, MongoDB/Redis storage, authentication and Socket.io + five-second polling flow. No database, endpoint or authentication redesign was made.

The supplied GA4 figures (457 users, 40-second engagement, approximately 72.9% homepage bounce) informed the design, but are not evidence that any individual UI element caused bouncing. A short visit can also be a successful copy-and-leave task. No GA4 property access or original screenshot was available in this workspace; the supplied figures were used as context.

## Findings and fixes

| Audit area | Before | Local change |
|---|---|---|
| First-visit value | Headline did not name temporary email; inbox below the main card | Product-led H1, concise benefit copy, generator and inbox together |
| Title/description | Generic homepage wording; repeated brand suffix on article titles | Explicit product title, natural description, shared per-page metadata helper |
| Canonicals | Root homepage canonical inherited by contact | Removed root canonical; contact has its own canonical and social metadata |
| Heading structure | FAQ route had no H1 | FAQ page H1; one H1 verified on all 32 public URLs |
| FAQs | Client-rendered open answer; other answers absent from initial HTML | Native details/summary, all answers server-rendered, keyboard accessible |
| Structured data | SearchAction advertised nonexistent blog search | Removed invalid action; accurate WebSite, Organization, WebApplication, article and breadcrumb schemas |
| Sitemap | Static pages claimed a fresh modification date and daily change frequency | 32 canonical public URLs; no invented static modification dates; article dates retained |
| Private routes | Admin/dashboard meta noindex present; root canonical inherited; API responses lacked noindex | No inherited homepage canonical; private HTML headers; direct API noindex/no-store middleware |
| Social previews | Small square logo used on many large-image cards | Consistent 1200x630 white/green preview and correct page-specific URLs |
| Privacy accuracy | Some content implied encrypted storage, zero logging or tracking protection | Qualified claims and clear limitations; no confidential-mailbox guarantee |
| Internal linking | Homepage missing useful guide links | Contextual links to existing guides, privacy, about, FAQ and how-it-works |
| Accessibility | Modal lacked focus management; small controls | Escape, focus trap/return, skip link, native FAQ disclosure, labelled controls, 44px copy target |
| Frontend weight | FAQ needed client state; QR library eagerly imported | FAQ is a server component; QR code is loaded on demand; secondary font not preloaded |
| Failure states | Generation/refresh errors mostly logged silently | Visible connection feedback and retry controls |
| Analytics | GA4 installed; no product interaction event instrumentation found | Fixed event names; no address, subject, message body or message ID sent |

## Indexing and deployment limitation

The public routes are homepage, about, contact, FAQ, how-it-works, privacy, terms, cookies, blog index and 23 existing articles. The only dynamic page segment is the public blog slug. Inbox addresses/messages do not have public page URLs and are excluded from the sitemap; the interactive mailbox has data-nosnippet. This attribute limits snippets, not access or indexing by itself.

Admin/dashboard HTML stays crawlable so crawlers can read its noindex metadata and headers. API paths remain disallowed in robots, with direct API noindex headers added as defense in depth. Robots/noindex are not authentication. Existing mailbox access is address-based; the page now makes the privacy limitation explicit.

IMPORTANT: the preview calls the already-deployed backend. That backend does not yet return the new X-Robots-Tag. Its response also overwrites frontend rewrite headers. The API-header browser assertion therefore remains pending deployment. The new server middleware was tested locally, does not alter response bodies/statuses, and must ship with the frontend to complete this protection. No production backend was changed during this task.

## Search intent and competitor research

Research reviewed current search results and primary competitor pages. No verified search-volume or backlink database was available; no volume, traffic, backlink, ranking or competitor page-speed claims are made.

| Intent | Existing destination | Decision |
|---|---|---|
| temp mail / temporary email / disposable email / free generator | / | Keep product intent concentrated on the working homepage |
| what is temporary email | /blog/what-is-temporary-email | Contextual homepage link |
| how temporary email works | /how-it-works and existing technical guide | Short steps on homepage; detail on existing pages |
| verification email / OTP | /blog/temporary-email-for-otp | Preserve dedicated guide; qualify sender acceptance |
| safety / privacy | /privacy and /blog/email-privacy-in-2026 | Explain primary-address protection and actual limits |
| temporary versus personal email | /blog/temporary-email-vs-permanent-email | Short comparison with link to the existing article |
| choosing a service | /blog/best-temporary-email-services | Link existing criteria-based guide |

Temp-Mail places the address, copy/refresh actions and inbox before educational content. Guerrilla Mail similarly prioritizes immediate mailbox controls. 10 Minute Mail exposes a usable inbox immediately and links to explanatory content. These support a tool-first layout; their claims and visual designs were not copied. Mail.tm's homepage could not be fetched reliably; its official API documentation was reviewed instead. No new near-duplicate keyword landing pages were created.

Sources:
- https://temp-mail.org/en/
- https://www.guerrillamail.com/
- https://10minutemail.com/
- https://docs.mail.tm/
- https://developers.google.com/search/docs/essentials
- https://developers.google.com/search/docs/essentials/spam-policies
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- https://developers.google.com/search/docs/crawling-indexing/robots-meta-tag
- https://developers.google.com/search/updates (FAQ rich results retired May 7, 2026)
- https://developers.google.com/analytics/devguides/collection/ga4/events
- https://developers.google.com/analytics/devguides/collection/protocol/ga4/policy

## QA evidence

- Production build passed: 40 generated routes; homepage first-load JavaScript approximately 137 kB as reported by Next.js. This is not a before/after improvement claim.
- Browser suite: 105 of 106 assertions passed; one API noindex check pending deployment as described above.
- All 32 sitemap URLs returned 200, with unique titles, nonempty descriptions, one H1, correct self-canonicals, matching Open Graph URLs and valid JSON-LD.
- Tested 320, 375, 390, 430, 768, 1024 and 1440 pixels: no horizontal overflow; copy target at least 44px.
- Real deployed API: address creation, 24-hour lifetime, new address, refresh and five-second polling verified.
- Clipboard content matched the generated address; success feedback verified.
- Custom/QR dialogs, Escape, focus return, mobile menu and FAQ verified.
- Incoming-message rendering, message reading, custom submission, delete/replacement and receive-event deduplication exercised using a local API fixture. No external SMTP delivery claim is made.
- No browser JavaScript exceptions in the tested session. Unknown URL returned 404; existing policy aliases and trailing slash redirect resolved in one step locally.
- Sample local production lab reading: LCP 684ms, CLS 0.000265. Unthrottled local measurements are not field Core Web Vitals. INP and real-user mobile performance remain unverified.
- Header middleware test and TypeScript checks passed. Full screenshots and machine-readable report are in artifacts/.

## Measurement after release

Events: generate_email (source automatic/new_address/custom/after_delete), copy_email, refresh_inbox, receive_email, create_new_address, click_how_it_works, click_guide, faq_open. Success events fire after successful API/clipboard actions. Polling does not generate refresh events, and received-message events are deduplicated. Local test traffic is not configured to the production GA4 property.

Compare mobile and desktop copy rate, time to first copy, sessions reaching an incoming message, and abandonment after generation over equivalent pre/post periods. Avoid declaring success from bounce rate alone or treating every automatic generation as a conversion. Confirm events in GA4 DebugView once deployed; GA4 enhanced-measurement settings were not accessible for inspection.

Remaining production checks: direct API/attachment noindex headers after backend deployment; http/www redirects at the hosting layer; Search Console indexing/canonical reports and sitemap submission; field Web Vitals; external SMTP delivery; and a human editorial review of the full legacy article library. Existing privacy-policy advertising/legal wording was not rewritten as legal advice. Some older technical articles still merit deeper fact-checking. No ranking or traffic guarantees are made.
