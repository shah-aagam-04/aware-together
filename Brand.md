# Aware Together — Brand Guidelines

> Single source of truth for all design and branding decisions.
> Every page, component, and asset must follow this document. When code and this file disagree, this file wins — fix the code.

---

## 1. Who We Are

**Aware Together** is a 501(c)(3) nonprofit organization dedicated to **preventing the spread of medical misinformation** and **promoting health and wellness awareness**.

| | |
|---|---|
| **Keywords** | Public Health · Healthcare · Trusted · Awareness · Impactful |
| **Personality** | Whimsical · Playful · Calming · Organic · Soft · Pastel |
| **We sound like** | A knowledgeable, warm friend who cites their sources |
| **We never sound like** | An alarmist, a corporate pharma ad, or a tech startup |

The brand must balance two forces: **playful softness** (approachable, calming, organic) and **credibility** (a trusted public-health voice). Every design decision should serve both.

---

## 2. Color System

### 2.1 Core palette

| Token | Hex | Swatch role | Usage |
|---|---|---|---|
| `brand` | `#4B4099` | **Primary** — deep indigo | Headings, primary buttons, key brand moments, footer/deep sections |
| `brand-dark` | `#3C3479` | Primary hover/active | Hover state for `brand` buttons and links only |
| `lilac` | `#B2A7E1` | **Secondary** — lavender | Section backgrounds, soft accents, decorative shapes |
| `mint` | `#C3E4CE` | **Tertiary** — soft green | Wellness accents, alternating section tints, success-adjacent highlights |
| `gold` | `#EFCB76` | **CTA** — soft gold | **Reserved for the single primary call-to-action per view** (e.g. Donate) |
| `background` | `#FDF8FF` | Page background | Default page/section ground — near-white with a lilac whisper |
| `surface` | `#F7F1FF` | Card surface | Lilac-tinted card/sidebar background |
| `surface-alt` | `#E4DFFF` | Deeper surface | More saturated surface (icon circles, accent card backs) |
| `border` | `#C9C4D3` | Borders | Subtle lavender borders and dividers |
| `mint-dark` | `#365343` | Dark mint | Text/icons on mint backgrounds (badges, tags) |

### 2.2 Text neutrals (brand-tinted, never pure gray)

| Token | Hex | Usage |
|---|---|---|
| `ink` | `#1C1830` | Headings, high-emphasis text, text on gold/lilac/mint |
| `body` | `#474551` | Default body copy |
| `muted` | `#787583` | Captions, metadata, helper text — **large/secondary text only** (see contrast table) |

### 2.3 Usage rules

1. **~60/30/10 distribution** — `background`/white dominates (~60%), `lilac` + `mint` support as section tints (~30%), `brand` + `gold` accent (~10%).
2. **Gold is sacred** — at most **one** gold CTA per screen. Never use gold for decoration, backgrounds, or body text; scarcity is what makes the Donate button pop.
3. **Lilac and mint are background/tint colors**, not text colors (white or ink text on them — see 2.4).
4. **Never** use raw Tailwind palette classes (`gray-*`, `violet`, `slate`, `indigo`, …) or one-off hex values. If a needed shade is missing, add a token to this file first, then to the theme.
5. Nuxt UI theme aliases map to these tokens — `app.config.ts` sets `primary: 'brand'` and `neutral: 'brand-neutral'`; both 50–950 scales live in `main.css` under `@theme static` (the Nuxt UI colors plugin resolves them at runtime, so they must always be emitted).

### 2.4 Contrast pairs (WCAG 2.2, computed)

| Foreground | On background | Ratio | Verdict |
|---|---|---|---|
| `background`/white | `brand` `#4B4099` | 8.4:1 | ✅ AAA — primary button/heading pattern |
| `ink` `#1C1830` | `gold` `#EFCB76` | 11.0:1 | ✅ AAA — **the only allowed text on gold** |
| `body` `#474551` | `background` `#FDF8FF` | 9.0:1 | ✅ AAA — default body copy |
| `brand` `#4B4099` | `background` `#FDF8FF` | 8.1:1 | ✅ AAA — headings/links on light |
| `ink` `#1C1830` | `mint` `#C3E4CE` | 12.5:1 | ✅ AAA |
| `ink` `#1C1830` | `lilac` `#B2A7E1` | 7.8:1 | ✅ AAA |
| `muted` `#787583` | `background` `#FDF8FF` | 4.3:1 | ⚠️ AA large text only (≥18px or 14px bold) — not for body copy |
| white | `gold` `#EFCB76` | 1.6:1 | ❌ **Banned** — gold always takes `ink` text |
| white | `lilac` / `mint` | 2.2:1 / 1.4:1 | ❌ **Banned** — light tints always take `ink` text |

---

## 3. Typography

### 3.1 Families

| Role | Font | Weights | Fallback |
|---|---|---|---|
| **Headings / Display** | **Fraunces** | 400, 400 italic, 600 | `Georgia, 'Times New Roman', serif` |
| **Body / UI** | **Arima Madurai** | 400, 500, 700 | `ui-sans-serif, system-ui, sans-serif` |

```css
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,600;1,400&family=Arima+Madurai:wght@400;500;700&display=swap');
```

**Why this pairing:** Fraunces is a variable old-style serif — warm, slightly wonky, and editorial rather than corporate — which carries the whimsical-organic personality in headlines, and its real 600 weight gives headings presence without synthesis. Arima Madurai's rounded, soft letterforms keep long body copy calm and friendly. Both are open-licensed Google Fonts.

**Rules:**
1. Headings ship in **Fraunces 600** (variable — no synthesized weights; only 400/400i/600 are loaded, so never use others). Use italic (400) sparingly for emphasis or pull quotes.
2. Body text is Arima Madurai 400; 500 for labels/nav; 700 for strong emphasis only.
3. Headings and body must **never** render in the same family.
4. Never Comic Sans, never handwritten/cursive fonts for anything but a one-word accent.

### 3.2 Type scale

| Style | Font | Size / line-height | Weight |
|---|---|---|---|
| Display | Fraunces | 48px / 1.15 | 600 |
| H1 | Fraunces | 40px / 1.2 | 600 |
| H2 | Fraunces | 32px / 1.25 | 600 |
| H3 | Fraunces | 24px / 1.3 | 600 |
| H4 / Eyebrow | Arima Madurai | 20px / 1.4 | 500, `brand` color, may use `tracking-wide` |
| Body large | Arima Madurai | 18px / 1.6 | 400 |
| Body | Arima Madurai | 16px / 1.7 | 400 |
| Small / caption | Arima Madurai | 14px / 1.5 | 400–500 |

- Body text **never below 16px** on mobile (prevents iOS auto-zoom); captions ≥12px.
- The app renders at **120% root font-size** (`html { font-size: 120% }` in `main.css`), so every rem-based utility renders 1.2× the nominal sizes in this table — e.g. a 16px body computes to 19.2px. Sizes here are the design scale; the root multiplier is the delivery mechanism.
- Line length: 60–75 characters on desktop, 35–60 on mobile.
- On small screens (<640px), Display/H1 may step down one rung (48→40, 40→32).

---

## 4. Effects & Motion

### 4.1 Soft shadows (purple-tinted, never default-gray)

| Token | Value | Use |
|---|---|---|
| `shadow-soft-sm` | `0 1px 4px rgba(75, 64, 153, 0.06)` | Inputs, small cards |
| `shadow-soft-md` | `0 4px 16px rgba(75, 64, 153, 0.08)` | Default cards |
| `shadow-soft-lg` | `0 12px 32px rgba(75, 64, 153, 0.12)` | Hero cards, donate card, hover states |

Never use Tailwind's default `shadow-*` (neutral-gray umbra reads harsh against pastel).

### 4.2 Radius scale (organic, rounded)

| Token | Value | Use |
|---|---|---|
| `radius-sm` | 12px | Chips, small embeds |
| `radius-md` | 16px | Inputs, standard cards |
| `radius-lg` | 24px | Feature cards, sections-in-cards |
| `radius-xl` | 32px | Hero/donate feature cards |
| `radius-pill` | `9999px` | Buttons, pills, tags |

Pick from this scale only. Delivered as rem-valued `--radius-*` tokens (nominal px at 16px root; they scale with the 150% root like everything else). `--ui-radius` is pinned to `radius-md` so Nuxt UI primitives (inputs, selects) inherit the scale.

### 4.3 Motion

| Token | Value | Use |
|---|---|---|
| `duration-fast` | 200ms | Hover color/background swaps |
| `duration-base` | 250ms | Default transitions |
| `duration-slow` | 300ms | Entrances, transform moves |

1. **Everything interactive transitions between 200–300ms** — nothing snaps (0ms / Tailwind's default 150ms), nothing drags (>400ms).
2. Easing: `ease-out` when entering, `ease-in` when exiting; never `linear` for UI.
3. Animate `transform` and `opacity` only (no width/height/top/left).
4. **Gentle hover recipe:** background/color shift to the `-dark` token, optional `translateY(-2px)` lift, shadow steps up one level. Max scale `1.05`.
5. **`prefers-reduced-motion` is mandatory**: disable autoplay carousels, zooms, parallax, and lifts when the user requests reduced motion. Autoplaying content must always have a visible pause control (WCAG 2.2.2).

---

## 5. Iconography & Imagery

- **Icons:** one SVG icon family across the whole site — **Lucide** (or Heroicons outline) at consistent stroke width. Sized from a token scale (16/20/24). Never emojis as icons, never filled+outline mixing at the same hierarchy level, never raster PNG icons.
- **Imagery:** warm, real photography of diverse people in community/health settings; soft natural light; pastel-friendly grading.
- **Organic shapes:** soft blobs and curves are welcome as decoration — always `pointer-events-none`, absolutely positioned, and clipped inside an `overflow-hidden` parent (the current site does this correctly — keep it).
- **Scrims:** if text sits on photography, use a neutral dark scrim (`from-black/70`) — never a colored gradient.

---

## 6. Voice & Tone

1. **Warm and plain-language** — write like a trusted friend explaining health facts, not a medical journal or a legal disclaimer.
2. **Evidence-first** — health claims cite sources; "fact-checked" is a brand pillar, so copy must be checkable.
3. **Never alarmist** — no fear appeals, no outrage bait. We fight misinformation with calm clarity, not counter-panic.
4. **Inclusive and humble** — "here's what the evidence says," never "you're wrong for believing X."
5. Button labels are verbs (`Donate Now`, `Join Us`, `Read the Facts`) — never the brand name or vague `Learn More` without context.

---

## 7. Anti-Patterns (hard bans)

| Banned | Why | Current violation |
|---|---|---|
| Bright neon / saturated colors | Clashes with calming pastel identity | None ✓ (Instagram button now solid `brand`) |
| AI purple→pink gradients (and gradient clichés generally) | Reads generic/AI-generated, off-brand | None ✓ |
| Dark mode | Brand is light, soft, pastel-only | None — `colorMode: false` is correct, keep it |
| Harsh or instant animation (<150ms or snapping) | Fights "gentle/calming" | Most transitions use Tailwind default 150ms |
| Comic Sans / joke fonts | Spec explicit; destroys trust | — |
| Emojis as icons | Inconsistent, unthemeable | None found — keep it that way |
| Raw Tailwind palette (`gray-*`, `violet`, `slate`) | Breaks the token system | 8 components use `gray-*`; Nuxt UI aliased to `violet`/`slate` |
| One-off hex values | Forks the design system | ~25 unique ad-hoc hexes (see audit) |
| White text on gold/lilac/mint | Fails WCAG (see 2.4) | — |

---

## 8. Responsive & Mobile Rules (non-negotiable)

1. **Mobile-first**: design and build at 375px first, then scale up through 768 / 1024 / 1440.
2. **Navigation must work on every viewport** — below `lg` (1024px) a hamburger button opening a drawer/slideover is required. (Today the nav is `hidden lg:flex` with no fallback — the site's most critical bug.)
3. Touch targets ≥44×44px with ≥8px gaps; primary interactions work on tap, not hover-only.
4. No fixed-pixel content widths; fluid layouts with one shared container (`UContainer`, `max-w-7xl`) — never per-component max-widths. Text-measure constraints (`max-w-sm`–`3xl`) on prose are fine and stay rem-based so line length survives the root scale.
5. `min-h-dvh` over `100vh`; test 375px portrait + landscape before shipping.
6. No horizontal scroll, ever; decorative absolute shapes must be clipped (`overflow-hidden`).

## 9. Accessibility Standards (floor: WCAG 2.2 AA)

- Contrast per the 2.4 table; never convey meaning by color alone (pair with icon/text).
- Skip-to-content link as the first focusable element; `<main id="main">` target.
- Visible focus rings (2–4px, `brand` color) on every interactive element; logical tab order.
- Every input has a visible `<label for>` paired to `id`; errors appear next to the field and use `aria-live`.
- Icon-only buttons have `aria-label`; current page gets `aria-current="page"` styling in nav.
- Autoplaying media has a pause control; `prefers-reduced-motion` respected everywhere.
- Heading levels are sequential (one h1 per page, no skips).

---

## 10. Token → Code Map (implementation reference)

Target state for `app/assets/css/main.css` (`@theme`) and `app/app.config.ts`:

| Brand token | CSS variable | Tailwind class | Current status |
|---|---|---|---|
| `brand` | `--color-brand` | `bg-brand` / `text-brand` | ✅ exists (`main.css:7`) |
| `brand-dark` | `--color-brand-dark` | `bg-brand-dark` | ✅ exists (`main.css:8`) |
| `lilac` | `--color-lilac` | `bg-lilac` | ✅ exists (`main.css:11`) |
| `mint` | `--color-mint` | `bg-mint` | ✅ exists (`main.css:12`) |
| `gold` | `--color-gold` | `bg-gold` | ✅ exists (`main.css:9`) |
| `gold-dark` | `--color-gold-dark` | `bg-gold-dark` (hover) | ✅ exists (`main.css:10`) |
| `background` | `--color-background` | `bg-background` | ✅ token exists (`main.css`) — hardcoded `bg-[#fdf8ff]` ×12 still to migrate |
| `ink` / `body` / `muted` | `--color-ink` / `--color-body` / `--color-muted` | `text-ink` … | ✅ tokens exist (`main.css`) — hardcoded hexes still to migrate |
| Heading font | `--font-heading` (`'Fraunces', Georgia, serif`) | `font-heading` | ✅ exists; applied to `h1`–`h3` in base layer at weight 600 |
| Body font | `--font-sans` (`'Arima Madurai', …`) | `font-sans` | ✅ exists; applied to `body` in base layer |
| Shadows | `--shadow-soft-sm/md/lg` | `shadow-soft-*` | ✅ adopted site-wide — Tailwind default shadows retired |
| Radius | `--radius-sm/md/lg/xl` | `rounded-sm`–`rounded-xl` | ✅ adopted site-wide (rem-valued, nominal px per §4.2) |
| Motion | `--default-transition-duration: 250ms` | all `transition-*` | ✅ exists — all transitions now default to 250ms |
| Nuxt UI alias | `app.config.ts` → `ui.colors.primary: 'brand'`, `neutral` → brand-tinted scale | all primitives | ✅ `primary: 'brand'` + `neutral: 'brand-neutral'` scales in `main.css` |

Fonts should load via the already-installed `@nuxt/fonts` (self-hosted, `display: swap`) — declare both families in the theme and let the module fetch them; do not add render-blocking `<link>` tags.

---

*Last updated: 2026-08-10 · Companion document: `docs/audit.md` (current-state audit and remediation roadmap).*
