# TempMail Nova: public pages and guide library audit (phase 2)

Date: 2026-09-30. Local only. Nothing was committed, pushed, deployed, or submitted to Search Console or AdSense.

## Summary

- All public pages, the guides index and the article template now share the homepage's white/green system (`components/common/PageHeader.tsx`, `components/common/LegalPage.tsx`, public-page styles at the end of `app/globals.css`).
- All 23 guides were fact-checked against the source code and rewritten. No URLs changed, nothing was deleted, no noindex was added.
- The privacy and cookie policies described Google AdSense and "DART" cookies that the site does not use, and did not mention Google Analytics, which it does use. Both were rewritten to match actual practice.
- The contact form showed "Message Sent Successfully!" even when EmailJS failed. Fixed.
- QA: 737/737 checks on public pages (`artifacts/qa-public-report.json`). Homepage suite: 105/106 on the first run after these changes; the one failure is the known API noindex header that depends on backend deployment. A second homepage run was blocked by the deployed API rate limit (HTTP 429) after back-to-back suites; see QA below.

## Pre-deployment SEO pass (2026-09-30)

- **Titles:** every guide's `<title>` was 64–78 characters with the " | TempMail Nova" suffix and was being truncated in results. Article titles now drop the suffix (search results show the site name separately) and are 46–58 characters, led by the query each URL targets (e.g. "Temporary Email for OTP Codes: Tips & Troubleshooting", "Is Temporary Email Safe? Real Risks and How to Stay Safe").
- **H1s** rewritten to match the search question naturally; numbers in titles match the content (9 habits, 8 checks, 5 fixes).
- **Meta descriptions:** all 137–158 characters, lead with the reader's question and a concrete benefit; unique site-wide (verified by QA).
- **Internal linking:** 11 guides had no contextual link from another guide's body. 22 contextual links were added in sentences where the next guide is the natural follow-up; every guide now has at least one, and the two hub guides (what is temporary email, is it safe) gained more.
- **Headings:** four vague H2s made query-shaped ("Temporary email vs a normal email account", "Is using a temporary email allowed?", "How to get a temporary email address", "What to check before choosing a temporary email service").
- **Compliance:** Google Consent Mode v2 defaults added in `app/layout.tsx`: ad signals denied everywhere (no ads on the site); analytics storage denied by default in the EEA, UK and Switzerland, so GA sets no cookies there until a real consent tool is added. Privacy and cookie policies updated to say so.
- No new posts, no URL changes, no changes to mailbox, refresh or expiry behaviour.

## Product facts verified in source

| Fact | Where verified |
|---|---|
| Mailbox `expiresAt` = creation + 24 h | `server/src/controllers/inboxController.js` |
| Deletion by Mongo TTL index plus hourly BullMQ purge (not at the exact second) | `server/src/models/Email.js`, `Inbox.js`, `services/bullQueue.js` |
| Any address on a managed domain auto-creates an inbox on delivery (catch-all) | `server/src/controllers/smtpController.js` |
| HTML sanitized with sanitize-html; **`img src` allowed, so remote images/tracking pixels can load** | `server/src/services/spamFilter.js` |
| **No SPF/DKIM/DMARC verification** and no header stripping; Haraka runs only `limit` + delivery plugin | `server/haraka/config/plugins` |
| Raw header lines stored and shown in the viewer's Headers tab | `smtpController.js`, `components/inbox/EmailViewer.tsx` |
| Socket.io updates plus polling every 5 s | `context/InboxContext.tsx` |
| IP addresses used for rate limiting; request logging (morgan) | `middleware/rateLimiter.js`, `server.js` |
| `/api/v1/...` key-protected API is not a public offering | `routes/apiV1Routes.js` |
| Local storage keys: `tempmail_current_address`, `tempmail_theme`, `tempmail_token` | client contexts |
| GA4 script loads only in production builds; config fires only on tempmailnova.com | `app/layout.tsx` |

## Library-wide problems found

1. **Fabricated authorship.** 17 different bylines ("Gaming Desk", "Travel Desk", "AI Research Desk", "Research Group"…) with no people behind them. Replaced with one honest byline, "TempMail Nova editorial team", linked to an About section that explains how guides are edited. Schema author is now the Organization.
2. **False product claims**, repeated across many posts: tracking pixels stripped, "no polling", DOMPurify, "zero-log policy / no IP tracking", "guarantees zero persistent storage", "randomized addresses prevent unauthorized viewing", "SPF/DKIM verification", "X-header stripping", "deleted exactly 24 hours after reception", "Playwright can listen over our WebSockets / public test API".
3. **Unsupported claims:** "eliminates over 90% of spam", "legal worldwide", "cortisol spikes / dopamine loops", "billions daily", "most indie developers accept temp mail".
4. **Bypass-leaning advice:** "Bypass sales spam", "bypass captive portals", claiming free credits/trials, AI-signup guides that implied disposable accounts are fine. Now each relevant post states the service's terms and says not to abuse promotions or evade restrictions.
5. **Keyword stuffing and generic intros** ("temporary email public wifi strategy", "avoid email spam ebooks signups"). Removed; every post now answers its question in the first paragraph.
6. **All posts shared one date and hard-coded reading times.** Reading time is now computed from content; `published` kept at 2026-08-16; `updated` set by hand to 2026-09-30 because each post was substantively rewritten. The sitemap and `dateModified` use these fields only.
7. **Twenty ad-hoc categories.** Replaced by four reader topics: Getting started, Privacy & safety, Signups & verification, Testing & development.
8. FAQ JSON-LD remains absent (Google retired FAQ rich results); article FAQs are visible native `<details>`.

## 23-post audit

Usefulness is an editorial judgement (H = distinct and useful, M = useful but narrow or overlapping, L = thin or duplicative).

| # | URL | Reader question / intent | Main problems found | Action taken | Overlap | Use. | Status |
|---|---|---|---|---|---|---|---|
| 1 | /blog/what-is-temporary-email | What is it, should I use it? | "Blocks tracking beacons", "permanently destroyed", "legal worldwide", filler intro | Rewritten; comparison table; honest limits; allowed-use note | #4 (different angle) | H | Done |
| 2 | /blog/how-temporary-email-works | How does mail get into the inbox? | Pixels stripped (false), no polling (false), "exactly 24 h", "session isolation" (false) | Rewritten from source; per-stage limits table; RFC sources | /how-it-works (summary only) | H | Done |
| 3 | /blog/protect-inbox-from-spam | How do I get less spam? | "Billions daily" uncited; "zero connection" FAQ | Rewritten as 9 habits; RFC 8058, HIBP sources | #19 | H | Done |
| 4 | /blog/temporary-email-vs-permanent-email | Which address should I use here? | "Eliminates over 90% of spam", "zero risk" | Rewritten around one decision question; edge cases | #1, #17 | H | Done |
| 5 | /blog/email-privacy-in-2026 | What does my address reveal? | Implied pixel protection; "no long-term trail" | Rewritten: identifier, open tracking, list sharing; approach comparison table | #10 | M | Done |
| 6 | /blog/best-temporary-email-services | How do I choose a service? | Recommended "blocks tracking pixels", "guarantees anonymity"; self-promotional | Rewritten as a neutral checklist; states we did not rank providers; honest self-assessment | — | H | Done |
| 7 | /blog/temporary-email-for-otp | Can it receive codes? Why didn't mine arrive? | "Session isolation" FAQ false; weak troubleshooting | Rewritten; clear when-not-to; ordered troubleshooting list | Absorbs the proposed "not receiving" brief | H | Done |
| 8 | /blog/temporary-email-for-shopping | Use temp mail for shop discounts? | Encouraged guest checkout with temp mail | Rewritten: code yes, order no; promotion-abuse note | #4 | M | Done |
| 9 | /blog/temporary-email-for-testing | Test my product's emails? | Claimed SPF/DKIM testing via our parser | Rewritten; what to check; public-inbox rules; mail catcher | #20 (manual vs automated) | H | Done |
| 10 | /blog/are-temporary-email-addresses-safe | Is it safe? | **Zero-log policy, DOMPurify, pixel neutralization, random addresses prevent viewing — all false** | Rewritten with real safeguards/limits table | #1, #11 | H | Done |
| 11 | /blog/disposable-email-data-breach | Does it protect me in a breach? | "No passwords to compromise" (false), "zero account logs" | Rewritten: what it limits vs not; breach checklist | #10 | M | Done |
| 12 | /blog/temporary-email-for-software-demos | Use it for SaaS demos? | SEO title "Bypass Sales Spam"; anonymity framing | Rewritten; work-email triggers; no trial abuse | #23 | M | Done |
| 13 | /blog/avoid-email-spam-ebooks | Get a gated PDF without the list? | Keyword-stuffed phrasing | Rewritten; step list; download safety | #8 | M | Done |
| 14 | /blog/web-scraping-email-spam | Why do bots take my address? | "Spam bounces harmlessly" (catch-all makes this untrue), obfuscation overstated | Rewritten; publishing alternatives; realistic obfuscation | #3 | M | Done |
| 15 | /blog/temporary-email-for-gaming | Temp mail for game accounts? | Cosmetic "giveaway" sites encouraged; "most indie devs accept" | Rewritten; recovery warning; no ban evasion | #7 | M | Done |
| 16 | /blog/email-headers-temporary-email | How do I read headers? | **Claimed SPF/DKIM verification and X-header stripping (false)**; keyword title | Rewritten as practical header guide; Headers tab; RFC sources | #9 | H | Done |
| 17 | /blog/temporary-email-vs-email-alias | Temp inbox or alias? | "Complete anonymity", "zero trace" | Rewritten; comparison incl. plus addressing | #4 | H | Done |
| 18 | /blog/temporary-email-public-wifi | Which email for Wi-Fi portals? | "Bypass captive portals"; ignored that you may be offline | Rewritten; offline catch; network safety; no time-limit evasion | — | M | Done |
| 19 | /blog/psychology-of-email-spam | Why is marketing email so compelling? | Pseudo-science (cortisol, dopamine) | Rewritten as tactics + noise reduction; FTC source | #3 | L | Done; merge candidate |
| 20 | /blog/temporary-email-qa-automation | Automate email in E2E tests? | **Implied a public API and WebSocket listening on our service** | Rewritten: use a private mail catcher; Playwright example with a user-written helper | #9 | H | Done |
| 21 | /blog/temporary-email-for-chatgpt | Temp mail for ChatGPT? | Implied compatibility; no terms reference | Rewritten: "no for a real account"; OpenAI Terms quote; alias alternative | #22, #23 | L | Done; merge candidate |
| 22 | /blog/temporary-email-for-claude-ai | Temp mail for Claude? | Generic LLM filler; implied compatibility | Rewritten: Anthropic Consumer Terms; work-address linking note | #21, #23 | L | Done; merge candidate |
| 23 | /blog/temporary-email-for-ai-tools | Try AI tools without main email? | Encouraged claiming free credits | Rewritten: first-look only, what not to upload, no credit farming | #21, #22 | M | Done |

External policies verified 2026-09-30: OpenAI Terms of Use ("You must provide accurate and complete information to register for an account", confirmed via search of openai.com; direct fetch returned 403 bot protection) and Anthropic Consumer Terms, effective October 8, 2025 ("correct, current, and complete Account information"; organization-email linking). No claim is made about whether either accepts disposable domains.

## Proposed consolidation (not executed; needs owner approval and Search Console data)

1. **AI signup posts (#21, #22 → #23).** Rewritten versions are honest but short and overlapping. Proposal: fold the ChatGPT and Claude sections into `/blog/temporary-email-for-ai-tools`, 301 both URLs there (`next.config.mjs` redirects), remove them from `BLOG_POSTS` (and so the sitemap), and update `related` links. Check Search Console clicks/impressions for the two URLs first; if either has meaningful traffic, keep it.
2. **#19 → #3.** Fold the "tactics" section into the spam-protection guide, 301, remove from the sitemap.
3. No other consolidation recommended. #8, #12, #13, #15 are short but answer distinct questions.

## New articles: recommendation

Do not add posts yet. The three candidates in `changes.md` were checked against the rewritten library:

| Candidate | Existing coverage | Decision |
|---|---|---|
| Why is my temporary email not receiving messages? | #7 now has an ordered troubleshooting section; /how-it-works has a short version | Improve #7 if Search Console shows this query; no new URL |
| What to do before a temporary inbox expires | Covered across #1, #4, #7 (save, change account email first) | Not needed |
| Temporary inbox, alias or personal address? | #17 plus #4 | Not needed |

Brief for a post that would be justified later, if data supports it: *"Changing the email on an account you created with a temporary address"*. Target question: how to move an account off an expiring inbox before losing it. Reader: someone who used temp mail for something they now want to keep. Unique value: general steps plus the "confirm old address first" trap; no per-platform claims without primary sources. Links: #4, #7, #15, #17.

## Other pages

| Page | Change |
|---|---|
| /about | Rewritten: purpose, how it works, stated limits, how guides are edited, contact. No team, user counts or certifications. Old "switch domains to bypass email filters" claim removed. |
| /how-it-works | User-first steps, expiry/deletion, troubleshooting, privacy, then technical detail. Old "within milliseconds", "permanently purged" removed. |
| /faq | Same accessible native disclosures; page layout no longer duplicates the homepage FAQ block. |
| /contact | Failure no longer shows success; inline validation with `aria-invalid`, described errors, focus management, live status; typed text kept on failure; EmailJS config unchanged; unverified "within 24 hours" promise removed. |
| /privacy, /cookies, /terms | Rewritten to actual practice; readable layout with summary and contents. |
| 404 | Same theme; real 404 status; noindex; Home/Guides/FAQ links. |
| Footer | Adds How it works and FAQ links. |

## AdSense readiness (no guarantees)

Current state against Google's publicly stated expectations (helpful, original content; clear navigation; truthful About/Contact/Privacy; no misleading claims or deceptive placements):

- Done locally: honest content and bylines, working About/Contact, accurate privacy and cookie policies, no hidden text, no doorway pages, no fake reviews.
- **Not done, needs the owner:** no ad code, `ads.txt` or publisher ID was added. When AdSense is set up, the privacy and cookie policies must be updated *before* ads go live (Google requires disclosure of third-party ad cookies), and a Google-certified consent management platform is needed for EEA/UK/Swiss visitors. Do not place ads next to Copy/New/Delete or inside the mailbox/message viewer.
- Approval, traffic and ranking are not guaranteed by any of this.

## Owner decisions and facts needed

1. **Legal entity and jurisdiction.** The terms no longer contain the vague "applicable laws" clause; add the operator's legal name, country and governing law. Have a lawyer review privacy/terms.
2. **Log retention period.** The privacy policy says logs are kept "only as long as needed"; state an actual period (e.g. 30 days) once confirmed with hosting.
3. **Consent for GA4.** If you have EEA/UK visitors, GA4 cookies may require consent (Consent Mode v2 with a real CMP). Not implemented; no cosmetic banner was added.
4. **AI assistance disclosure.** The About page says guides are edited by the team and product claims are checked. If AI tools substantially draft content, consider saying so (Google's guidance on AI-generated content recommends being transparent where readers would reasonably expect it). A person should review the rewritten guides before deployment.
5. **Dates.** `updated: 2026-09-30` reflects this rewrite. If deployment is much later, set it to the deploy date for posts edited again.
6. **Consolidation plan above.**

## Observations outside this scope (not changed)

- A saved address in local storage is restored even after its mailbox expired; because inboxes are catch-all, the old address can still receive mail. Consider checking `expiresAt` on restore and generating a fresh address.
- Fixed: the message viewer now uses the site theme, shows sanitized HTML with images in a sandboxed iframe (no scripts, email CSS isolated, images responsive, broken images hidden or replaced by alt text, http images upgraded to https, no referrer), and no longer shows the raw header JSON tab. A load failure shows an error instead of an endless spinner. The old trash icon in the viewer only closed the message (same as Back) and was removed.
- `next start` warns because `output: 'standalone'`; production config was left as is.

## QA

- `node node_modules/typescript/bin/tsc --noEmit`: pass. `npm run build`: pass, 40 routes.
- `scripts/qa-public.cjs` (new): **737/737**. Covers 32 sitemap URLs (200, one H1, self-canonical, og:url, indexable, description length, valid JSON-LD, working in-page anchors, named links/buttons, BlogPosting + BreadcrumbList, no FAQPage), unique titles/descriptions, real sitemap dates, internal link crawl with no 4xx, no orphan guides, real 404 + noindex, no horizontal overflow and no text under 13px at 320/375/390/430/768/1024/1440 on 14 representative pages, 16px+ article text and ≤720px measure, contrast ≥4.5:1 for key text styles, skip link, TOC anchor, keyboard FAQ, mobile menu Escape/focus return, contact validation, failure and success states with EmailJS **mocked** (no message sent), no JS errors.
- `scripts/qa-landing.cjs`: 105/106 on the first run after these changes (only failure: API noindex header, pending backend deployment). A later re-run stopped at "New address" because the deployed API returned HTTP 429 after two suites ran back to back; this is the production rate limiter, not a code change.
- Screenshots: `artifacts/public-{guides,article,about,privacy,contact}-{1440,390}.png`.
