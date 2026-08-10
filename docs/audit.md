# Aware Together — Site Audit

**Audited:** branch `landing-page` @ commit `391dada` ("feat(landing): add public landing site pages, components, and theme")
**Date:** 2026-08-10 · **Method:** static code audit — two parallel sweeps (structure/content + theme/brand), all line numbers verified against the working tree
**Reference:** [`../Brand.md`](../Brand.md) — the brand rules this audit measures against

---

## 1. Executive Summary

The site skeleton is genuinely sound: six routes resolve, all 17 components are used, page titles exist, and image accessibility is mostly disciplined. But the site is **not shippable**: the brand's fonts are missing entirely, a neon gradient violates the palette, the donate and contact forms submit to nothing, 15 links point at `#`, and — most critically for a public-health audience — **there is no way to navigate the site on a phone**.

| Area | Health | Summary |
|---|---|---|
| Brand compliance | 🔴 Poor | Fonts missing; ~25 off-brand hexes; neon gradient; Nuxt UI mapped to `violet`/`slate` |
| Content | 🔴 Poor | Lorem ipsum, off-mission career blog filler, 2024 "upcoming" events, © 2023 |
| Interactivity | 🔴 Poor | Donate/contact forms dead; 15 dead links; noop Share/Email buttons |
| Mobile | 🔴 Poor | No mobile navigation at all below 1024px |
| Accessibility | 🟡 Fair | Alt text & aria-labels good; no skip link, no reduced-motion, autoplay carousel without pause |
| SEO / social | 🟡 Fair | Per-page titles+descriptions ✓; zero OG/Twitter/canonical/sitemap/JSON-LD |
| Structure | 🟢 Good | All routes work, no orphaned components, 404 handling, RSVP flow wired |

---

## 2. What Works (keep it)

- **Routes & structure** — `/`, `/contact`, `/get-involved`, `/blogs`, `/events`, `/events/:name` all resolve; unknown event slugs throw a proper 404 (`events/[name].vue:5-10`); RSVP buttons navigate to real detail pages (`UpcomingEvents.vue:90-95`).
- **No dead weight** — all 17 components are rendered somewhere; no orphaned pages.
- **Palette tokens partially correct** — `brand` `#4b4099`, `gold` `#efcb76`, `lilac` `#b2a7e1`, `mint` `#c3e4ce` defined in `app/assets/css/main.css:7-12` and matching spec.
- **Dark mode correctly disabled** — `nuxt.config.ts:8` `ui: { colorMode: false }`; no `dark:` variants anywhere ✓.
- **Image a11y** — decorative images use `alt=""` + `aria-hidden`; content images have alts; every icon-only button has an `aria-label`.
- **Heading count** — exactly one `h1` per page.
- **Font plumbing ready** — `@nuxt/fonts` is already installed (via `@nuxt/ui`) and self-hosts with `display: swap`; adding the brand fonts is a config change, not new infrastructure.
- **Overflow hygiene** — decorative absolute blobs sit in `overflow-hidden` sections (verified: `Feed.vue:17`, `WhoAreWe.vue:2`, `Hero.vue:2`, `events/PastEvents.vue:28`, `UpcomingEvents.vue:6`), so mobile horizontal-scroll risk is low.
- **Per-page meta** — all 6 pages set unique `title` + `description` (dynamic on event detail); `favicon.ico` and permissive `robots.txt` exist.

---

## 3. Critical

### C1 — No mobile navigation
`app/components/landing/Header.vue:24` — the only nav is `hidden lg:flex`. There is no hamburger, drawer, or any fallback. **Below 1024px the site cannot be navigated** — users get a logo and a dead Donate button. For a public-health nonprofit whose audience skews mobile, this is the single most damaging defect.

### C2 — Donate form is a dead end
`app/components/landing/DonateMetrics.vue:51-54` — `<form @submit.prevent>` with **no submit handler at all**. Choosing a cause + amount and clicking "Donate Now" does literally nothing; no endpoint exists server-side. A donation-asking 501(c)(3) whose donate button is decorative is a trust-critical failure.

### C3 — Contact form submits to nothing
`app/components/contact/ContactForm.vue:17-19` — `onSubmit() { // Frontend-only for now }`. No validation, no `required` attributes, no success/error feedback, no server endpoint.

### C4 — 15 dead `to="#"` links/buttons
| Location | Dead element |
|---|---|
| `landing/Header.vue:8,37` | "Log in" (auth pages deleted in `1aa97fa`), "Donate Now" |
| `landing/Hero.vue:26,31` | Both hero CTAs |
| `landing/WhoAreWe.vue:93` | "Follow us on Instagram" |
| `landing/Footer.vue:10,57` | "About Us" (no `/about` page exists), all 3 social icons |
| `contact/ContactForm.vue:22-24` | Instagram / Facebook / LinkedIn |
| `get-involved/VolunteerBanner.vue:22` | "Apply" (no application flow) |
| `blogs/Feed.vue:52,86,99` | "All News", "Learn More", every sidebar post (no blog detail pages exist) |
| `events/PastEvents.vue:79,85` | Both "Learn More" variants |
| `events/EventDetail.vue:199` | "Register for…" sidebar button |
| `events/EventSpeakers.vue:44` | "View Profile" |

Also keyboard-focusable but functionless: Share/Email icon buttons with no `@click` (`events/EventDetail.vue:56-69`).

### C5 — Forbidden neon gradient
`app/components/landing/WhoAreWe.vue:97-100` — the Instagram follow button carries an inline `linear-gradient(10deg, #facc15 0%, #ef4444 50%, #a855f7 100%)`: saturated yellow→red→purple neon on an otherwise pastel page. Direct violation of the brand's explicit ban list.

### C6 — Brand fonts entirely missing
`app/assets/css/main.css:5` defines only `'Plus Jakarta Sans'`. **Arima Madurai is not loaded anywhere; no serif font exists in the project.** Every heading renders in the same geometric sans as body copy at `font-bold`/`font-extrabold` (weight inventory: 37 bold / 27 semibold / 5 extrabold) — the opposite of the soft-serif-over-warm-body identity. The heavy weight usage itself fights the "calming" brief.

---

## 4. High

### H1 — A shadow palette competes with the token system
~25 unique one-off hexes across components. Worst offender: a **parallel purple family** (`#342781`, hover `#2a1f6a`, `#443992`, `#170065`, `#61578b`, `#564d81`, `#2a2440`) used in 10+ components instead of token `brand` — e.g. `ContactHero.vue:4`, `VolunteerBanner.vue:24`, `UpcomingEvents.vue:35`, `EventDetail.vue:48,193-203`, `ContactForm.vue:39,111-129`. Near-duplicate tints fork the palette further: `#f7f1ff` vs `background`, `#c9ead4`/`#aeceb9`/`#b5d9c2` vs `mint`, `#e6deff`/`#e4dfff`/`#ddd6f7`/`#c7bfff` vs `lilac`. The footer uses near-black `#111827`/`#1f2937` (`Footer.vue:33,67`) — harsh against the pastel system.

### H2 — Nuxt UI aliased off-brand
`app/app.config.ts:4-5` — `primary: 'violet'`, `neutral: 'slate'`. Every un-classed primitive (`UInput`, `USelectMenu`, `UTextarea`, `UFormField` focus rings, default `UButton`) renders in Tailwind violet/slate, not brand purple.

### H3 — `background` never tokenized
`#FDF8FF` is hardcoded as `bg-[#fdf8ff]` in **12 places** (`layouts/default.vue:2`, `contact.vue:15`, `get-involved.vue:15`, `events/[name].vue:24`, `blogs/Feed.vue:17,88`, `events/PastEvents.vue:28`, `UpcomingEvents.vue:52`, `EventDetail.vue:84`, `VolunteerRoles.vue:34`, `ContactForm.vue:50,62,76,89`).

### H4 — Placeholder and off-mission content is live
- Raw lorem ipsum: `get-involved/VolunteerBanner.vue:17-18`.
- Hero h1 trails off (`Empowering<br/>Communities...`, `Hero.vue:18`); primary hero button is labeled **"Aware Together"** (`Hero.vue:27`) — the brand name as a CTA.
- Blog content is career advice filler — "10 Tips to Ace Your Next Job Interview", "The Ultimate Guide to Crafting a Resume That…" (`app/utils/blogs.ts:17-51`) — with mismatched categories ("Career Change" filed under `News`). For a medical-misinformation nonprofit this is actively off-mission.
- Fake social proof hardcoded: "Liked by health_advocate and 1,240 others", "2 hours ago" (`WhoAreWe.vue:78-88`); 4 hardcoded 2023 Instagram URLs (`utils/instagram.ts:1-6`); unverifiable stats "10k+ / 50+ / 100+" (`DonateMetrics.vue:11-15`).

### H5 — Stale content
All three "Upcoming Events" are dated **Aug 17 / Sep 5 / Sep 12, 2024** (`app/utils/events.ts:53,120,191`) — over a year past, with "Registration closes Aug 15" copy. Footer reads `© 2023 Aware Together` (`Footer.vue:68`).

### H6 — No social/structured SEO
Zero Open Graph, Twitter Card, canonical, sitemap, or JSON-LD anywhere (grep-verified). Especially missed: `Nonprofit`/`NGO` schema site-wide and `Event` schema on event pages. No `htmlAttrs.lang` or title template in `nuxt.config.ts`.

### H7 — Motion accessibility absent
- Autoplaying carousel (`landing/PastEvents.vue:69`, 4s delay, `stopOnInteraction: false`, mouse-enter-only stop) — no keyboard/touch pause control (WCAG 2.2.2 violation).
- `prefers-reduced-motion` handled **nowhere** in the app.

---

## 5. Medium

### M1 — Transitions below brand spec
Only one explicit duration in the app (`duration-300`, `blogs/Feed.vue:106`). All other transitions (`transition-colors` ×10, `transition-shadow` ×1) use Tailwind's default **150ms** — below the 200–300ms brand window. No custom easings anywhere.

### M2 — No unified layout scales
- **7 distinct card radii**: `rounded-lg` / `xl` / `2xl` / `3xl` / `[32px]` / `[40px]` / `full` with no token.
- **4 ad-hoc shadow steps** (`shadow-sm` ×16, `shadow-lg` ×4, `shadow-xl`, `shadow-2xl`) — all neutral-gray Tailwind defaults, none brand-soft.
- **9 arbitrary max-widths** (`1120/1088/994/960/896/768/672/480/384px`) and a split between `UContainer` (8 components) and hand-rolled `mx-auto` wrappers — pages don't share a grid.
- Off-scale one-offs: `px-4.25 py-2.25` (`Feed.vue:53`), `size-[17px]` ×3, `tracking-[1.2px]`, `pb-[18px]`, `text-[10px]`, `top-[410px]`, etc.
- `px-4 sm:px-8 lg:px-20` hand-repeated in 6 components instead of one layout wrapper.

### M3 — Footer structure
Column "Home" contains About Us/Contact/Blog (`Footer.vue:8-14`); column "Contact" lists both "Contact" and "Contact Us" → both to `/contact` (duplicates), Blog appears in two columns; "About Us" → `#`. **No privacy policy, terms, or 501(c)(3)/EIN disclosure** — expected trust signals on a donation-asking nonprofit site.

### M4 — Accessibility gaps (non-critical but real)
- No skip-to-content link; `<main>` has no `id` (`app/layouts/default.vue`).
- Donate form labels unassociated: plain `<label>Cause</label>` / `<label>Amount</label>`, no `for`/`id` (`DonateMetrics.vue:56,66`).
- Contact inputs lack `required`/`autocomplete` (`ContactForm.vue:43-92`).
- No active nav state or `aria-current` anywhere; `<nav>` lacks `aria-label` (`Header.vue:24`).
- `/blogs` page has no stable page heading — the only h1 is the featured article title, which changes with the filter (`Feed.vue:73`); footer headings are `h4` regardless of context.

### M5 — Broken blog filter logic
`blogs/Feed.vue:11-13` — `sidebarPosts` ignores `activeCategory`; selecting "News"/"Interviews" only re-picks `featured`, and the fallback (lines 4-9) shows the Articles featured post under every filter. The filter UI is effectively decorative.

---

## 6. Low

- **Naming collision**: `landing/PastEvents.vue` renders an Instagram carousel (no events at all) while `events/PastEvents.vue` renders actual past events — confusing duplicates.
- **Dead code**: `Header.vue:32` `v-if="link.icon"` (no nav link defines `icon`); `app/utils/auth-client.ts` exported but never imported; `server/api/auth/[...all].ts` alive but unwired since auth pages were removed.
- **Carousel gating is useless** with `loop: true` — `canScrollPrev/Next` always true, disabled states never apply (`landing/PastEvents.vue:6-10,68`).
- **`@nuxt/image` installed but unused** — every component uses plain `<img>`; no optimization, no srcset.
- z-index implicit (only `z-50` header, `z-10` donate card) — fine today, undocumented.
- Carousel skeleton uses the app's only keyframe (`animate-pulse`, `landing/PastEvents.vue:85`).

---

## 7. Mobile-Friendliness Assessment

*Explicit requirement: the landing page must be mobile-friendly.*

**Blocking**
- C1 (no mobile navigation) makes the site unusable below 1024px.

**Risks to verify when fixing**
- Hero `min-h-[600px]` (`Hero.vue:2`) is tall for small phones.
- Donate card overlap (`-mt-20`, `DonateMetrics.vue:19`) + `sm:w-[345px]` button — check 375px stacking.
- Sidebar layouts (`ContactForm` grid, `EventDetail` sidebar, `Feed` featured+sidebar) need verified stacking order on small screens.
- Carousel touch/swipe UX and pause affordance on touch devices.

**Already OK**
- Decorative oversized images are `pointer-events-none absolute` inside `overflow-hidden` sections — low horizontal-scroll risk ✓.
- Donate button is `w-full` on mobile (`DonateMetrics.vue:78`) ✓; Instagram embeds are `w-full min-w-0` ✓.
- Viewport meta comes from Nuxt defaults (zoom not disabled) ✓.

---

## 8. Remediation Roadmap (follow-up task — not executed in this audit)

**P0 — Brand + mobile blockers**
1. Load DM Serif Display (400/400i) + Arima Madurai (400/500/700) via `@nuxt/fonts`; add `--font-heading`; switch `--font-sans`.
2. Add `--color-background`, `--color-ink/body/muted`, `--shadow-soft-*`, `--default-transition-duration: 250ms` tokens to `main.css`.
3. Remove the `WhoAreWe.vue:99` neon gradient (replace with solid `brand` or gold-per-rules button).
4. Remap `app.config.ts` → `primary: 'brand'`, brand-tinted `neutral`.
5. Add mobile navigation (hamburger + `USlideover`), include active-state styling while there.
6. Wire or remove the Donate and Contact forms (minimum viable: mailto/handler + validation + success feedback; real endpoints later).

**P1 — Consistency + trust**
7. Consolidate all ~25 one-off hexes → tokens (delete the `#342781` shadow-purple family).
8. Adopt the radius/shadow/transition scales from Brand.md §4; retire the 9 max-widths for one container.
9. Fix footer: regroup links, dedupe Contact, fix © year, add 501(c)(3)/EIN line + privacy link.
10. Replace lorem ipsum, hero CTA label, and off-mission blog content; refresh or remove 2024 events; replace fake social proof with real embeds or remove.
11. Resolve the 15 dead links: point at real targets or remove the elements.

**P2 — Polish**
12. OG/Twitter cards, canonical URLs, JSON-LD (`NGO` + `Event`), `htmlAttrs.lang`, title template.
13. Skip link, label `for`/`id`, `required`/`autocomplete`, `aria-current`, carousel pause + `prefers-reduced-motion` guards.
14. Fix blog filter logic; rename `landing/PastEvents.vue`; adopt `<NuxtImg>`; delete dead code (`auth-client`, `link.icon`).

---

## Appendix — Full dead-link table

Fifteen `to="#"` sites plus two handler-less button groups, enumerated in §3/C4 with file:line. Reproduce with:

```bash
grep -rn 'to="#"' app/components app/pages
```
