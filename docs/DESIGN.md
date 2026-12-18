# Design System Specification — `wibisanabama.my.id`

Measured design system specification extracted directly from the live site [https://wibisanabama.my.id/](https://wibisanabama.my.id/) via Chrome DevTools (`get_css_styles` matched cascade, computed styles, and loaded font requests at a `1800px` desktop viewport).

---

## 1. Design Direction & Core Principles

- **Aesthetic:** Editorial minimalism meets modern developer portfolio. High-contrast display serif (`Instrument Serif`) paired with neutral geometric sans (`Inter`) and technical monospace (`JetBrains Mono`).
- **Tonal Surface Hierarchy (Borderless & Shadowless):** The entire interface disables borders and box-shadows globally (`border: 0`, `box-shadow: none !important`). Depth and separation rely exclusively on stepped tonal surfaces (`background-primary` → `surface-muted` → `surface-card` → `background-tertiary`).
- **Squircle Geometry:** Large containers and cards use generous corner radii (`32px`–`48px`) enhanced with CSS `corner-shape: superellipse(1.3)` (`.squircle`) and `corner-shape: squircle` (`superellipse(2)`) on the menu dialog, paired with full-pill (`9999px`) controls.
- **Dual-Theme Native:** Dark mode is the `:root` default (`#0e0f11` canvas, `#1b51ff` electric blue CTA). Light mode (`html[data-theme="light"]`) shifts to a crisp `#ffffff` canvas with deep navy ink (`#000c1f`) and deep cobalt CTAs (`#002664`).

---

## 2. CSS Custom Properties (Ready-to-Use Tokens)

```css
/* ==========================================================================
   Default Dark Theme (:root)
   ========================================================================== */
:root {
  color-scheme: dark;
  --corner-scale: 1;

  /* Typography Families */
  --font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-sans-display: "Inter", "Helvetica Now Display", -apple-system, BlinkMacSystemFont, Arial, sans-serif;
  --font-serif: "Instrument Serif", "Newsreader", Georgia, "Times New Roman", Times, serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;

  /* Base Palette & Accents */
  --color-white: #fff;
  --color-black: #000;
  --color-black-100: #0c0c0c;
  --color-black-60: #737373;
  --color-black-10: #e8e8e8;
  --color-blue-300: #1b51ff;
  --color-blue-500: #0066c5;
  --color-blue-600: #004ac3;
  --color-blue-700: #1b51ff;
  --color-blue-800: #004ac3;
  --color-blue-900: #000c1f;
  --color-dark-blue: #2558ff;
  --color-red-600: #d80007;
  --color-green: #34c759;
  --color-pink-500: oklch(65.6% .241 354.308);

  /* Surfaces (Dark) */
  --color-background-primary: #0e0f11;
  --color-background-secondary: #15171b;
  --color-background-tertiary: #1e2128;
  --color-surface-muted: #14161a;
  --color-surface-card: #181b20;
  --color-surface-elevated: #181b20;
  --color-manifesto-frost: #1e2330;

  /* Text / Ink (Dark) */
  --color-primary: #f5f7fa;
  --color-secondary: #f5f7fac2;     /* rgba(245, 247, 250, 0.76) */
  --color-tertiary: #f5f7fa9e;      /* rgba(245, 247, 250, 0.62) */
  --color-disabled: #f5f7fa40;      /* rgba(245, 247, 250, 0.25) */
  --color-primary-invert: #000c1f;

  /* Borders (Defined in palette; UI uses borderless tonal surfaces) */
  --color-border-primary: #f5f7fad9;
  --color-border-secondary: #f5f7fa38;
  --color-border-tertiary: #f5f7fa1a;
  --color-border-quaternary: #f5f7fa0f;

  /* Scrollbar */
  --scrollbar-thumb: #5b616e;
  --scrollbar-thumb-hover: #767d8c;
  --scrollbar-track: transparent;

  /* Elevation (Flat by design) */
  --drop-shadow-soft-sm: none;
  --drop-shadow-soft-md: none;
  --drop-shadow-soft-lg: none;
  --shadow-card: none;
  --shadow-card-hover: none;

  /* Radii Scale */
  --radius-8: 8px;
  --radius-12: 12px;
  --radius-16: 16px;
  --radius-24: 24px;
  --radius-32: 32px;
  --radius-40: 40px;
  --radius-48: 48px;

  /* Motion / Easing */
  --ease-drawer: cubic-bezier(.32, .72, 0, 1);
  --ease-out-quint: cubic-bezier(.22, 1, .36, 1);
  --ease-standard: cubic-bezier(.4, 0, .2, 1);

  /* Component-Specific */
  --manifesto-circle-size: clamp(2.5rem, 4.5vw, 4.25rem);
}

/* ==========================================================================
   Light Theme Overrides
   ========================================================================== */
html[data-theme="light"] {
  color-scheme: light;

  --color-blue-300: #1b51ff;
  --color-blue-500: #0066c5;
  --color-blue-600: #004ac3;
  --color-blue-700: #002664;
  --color-blue-800: #00163b;
  --color-blue-900: #000c1f;
  --color-dark-blue: #002664;

  --color-background-primary: #fff;
  --color-background-secondary: #f7f7f7;
  --color-background-tertiary: #e3e5ea;
  --color-surface-muted: #f7f7f7;
  --color-surface-card: #eceef2;
  --color-surface-elevated: #fff;
  --color-manifesto-frost: #eef2f9;

  --color-primary: #000c1f;
  --color-secondary: #000c1fbd;     /* rgba(0, 12, 31, 0.74) */
  --color-tertiary: #000c1fa3;      /* rgba(0, 12, 31, 0.64) */
  --color-disabled: #000c1f38;      /* rgba(0, 12, 31, 0.22) */
  --color-primary-invert: #fff;

  --color-border-primary: #000c1fd9;
  --color-border-secondary: #000c1f38;
  --color-border-tertiary: #000c1f1a;
  --color-border-quaternary: #000c1f0f;

  --scrollbar-thumb: #8f95a0;
  --scrollbar-thumb-hover: #6e7582;
  --scrollbar-track: transparent;
}
```

---

## 3. Color Palette & Semantic Mapping

| Semantic Role | Token | Dark Mode | Light Mode | Usage |
|---|---|---|---|---|
| **Canvas** | `--color-background-primary` | `#0e0f11` | `#ffffff` | Page `body`, Menu drawer dialog panel |
| **Muted Surface** | `--color-surface-muted` | `#14161a` | `#f7f7f7` | Hero container, Repo & Certificate cards |
| **Card / Control Surface** | `--color-surface-card` | `#181b20` | `#eceef2` | Secondary buttons, Drawer profile card, Avatar backdrops |
| **Interactive Hover Surface** | `--color-background-tertiary` | `#1e2128` | `#e3e5ea` | Card hover, Secondary button hover, Active theme/lang toggle |
| **Manifesto Frost** | `--color-manifesto-frost` | `#1e2330` | `#eef2f9` | Editorial manifesto inline pill surfaces |
| **Primary Ink** | `--color-primary` | `#f5f7fa` | `#000c1f` | Headings, card titles, primary body text, SVG footer wordmark |
| **Secondary Ink** | `--color-secondary` | `#f5f7fac2` (`76%`) | `#000c1fbd` (`74%`) | Bios, hero subtitle, card descriptions |
| **Tertiary / Meta Ink** | `--color-tertiary` | `#f5f7fa9e` (`62%`) | `#000c1fa3` (`64%`) | Stat labels, `#01` index tags, certificate dates, footer credits |
| **Primary CTA Fill** | `--color-blue-700` | `#1b51ff` | `#002664` | Hero primary CTA, Header `Menu` button |
| **Primary CTA Hover** | `--color-blue-800` | `#004ac3` | `#00163b` | Hover state for primary CTA and `Menu` button |
| **Primary CTA Ink** | `--color-white` | `#ffffff` | `#ffffff` | Label & icons inside primary CTA buttons |
| **Manifesto Accent Circle** | `--color-dark-blue` | `#2558ff` | `#002664` | Inline circular action trigger inside manifesto |
| **Text Selection** | `selection:bg-[#004ac3]` | `#004ac3` / `#ffffff` | `#004ac3` / `#ffffff` | Highlighted text across the page |
| **Status / Utility Accents** | `--color-green` / `--color-red-600` | `#34c759` / `#d80007` | `#34c759` / `#d80007` | Verification / status indicators |

---

## 4. Typography

### Loaded Web Fonts
All fonts are self-hosted via Astro (`/_astro/*.woff2`, `font-display: swap`):
1. **`Instrument Serif`** — Regular (`400`)
2. **`Inter`** — Regular (`400`), Medium (`500`), Semibold (`600`)
3. **`JetBrains Mono`** — Regular (`400`)

Display serif rules enable OpenType ligatures: `font-feature-settings: "liga" 1, "clig" 1;`.

### Type Scale (Measured at `1800px` Viewport)

| Role | Class / Selector | Font Family | Size Rule → Computed | Line Height | Weight | Letter Spacing |
|---|---|---|---|---|---|---|
| **Hero H1** | `.type-site-hero` | `Instrument Serif` | `clamp(3.75rem, 8.2vw + 1rem, 8.75rem)` → `140px` | `0.96` (`134.4px`) | `400` | `-0.04em` (`-5.6px`) |
| **Editorial Manifesto** | Serif display block | `Instrument Serif` | `92px` | `1.04` (`95.68px`) | `400` | `-0.035em` (`-3.22px`) |
| **Section H2 & Footer Nav** | `.type-section-heading` | `Instrument Serif` | `clamp(2.5rem, 5.2vw, 4.5rem)` → `72px` | `1.02` (`73.44px`) | `400` | `-0.035em` (`-2.52px`) |
| **Bento Row H3** | `.type-feature-heading` | `Inter` | `clamp(1.75rem, 2.8vw, 2.5rem)` → `40px` | `1.08` (`43.2px`) | `500` | `-0.03em` (`-1.2px`) |
| **Hero Stat Number** | `.font-serif.text-2xl.sm:text-3xl` | `Instrument Serif` | `1.5rem` / `sm: 1.875rem` → `30px` | `1.2` (`36px`) | `400` | `normal` |
| **Header Wordmark** | `.font-serif` | `Instrument Serif` | `clamp(1.35rem, 2vw, 1.75rem)` → `28px` | `1` (`28px`) | `400` | `-0.04em` (`-1.12px`) |
| **Drawer Nav Links** | `.text-[1.65rem].sm:text-[1.75rem]` | `Inter` | `1.65rem` / `sm: 1.75rem` → `28px` | `1.2` (`33.6px`) | `500` | `-0.035em` (`-0.98px`) |
| **Hero Supporting Bio** | `.type-home-supporting` | `Inter` | `clamp(1.125rem, 1.1vw + 0.65rem, 1.625rem)` → `26px` | `1.4` (`36.4px`) | `400` | `-0.015em` (`-0.39px`) |
| **Card Title (H3)** | `.type-card-title` | `Inter` | `1.1875rem` → `19px` | `1.3` (`24.7px`) | `600` | `-0.02em` (`-0.38px`) |
| **Bento Body Copy** | `.text-sm.sm:text-base` | `Inter` | `0.875rem` / `sm: 1rem` → `16px` | `1.625` (`26px`) | `400` | `normal` |
| **Buttons / CTAs** | `.type-site-cta` | `Inter` | `0.96875rem` → `15.5px` | `1` (`15.5px`) | `500` | `-0.025em` (`-0.3875px`) |
| **Card Description** | `.text-sm.leading-relaxed` | `Inter` | `0.875rem` → `14px` | `1.625` (`22.75px`) | `400` | `normal` |
| **Stat Label / Profile Name** | `.text-xs.font-medium` | `Inter` | `0.75rem` → `12px` | `1.333` (`16px`) | `500` | `normal` |
| **Index (`#01`) / Marquee** | `.font-mono.text-xs` | `JetBrains Mono` | `0.75rem` → `12px` (marquee `10px`/`12px`) | `16px` (`15px` marquee) | `400` (`500` marquee) | `normal` |
| **Category / Date Meta** | `.font-mono.text-[11px]` | `JetBrains Mono` | `11px` | `1.5` (`16.5px`) | `400` | `normal` |
| **Footer Giant Wordmark** | Inline `<svg>` | Vector (`currentColor`) | `1180px × 197.79px` (`max-w-[1180px] w-full h-auto`) | — | — | — |

---

## 5. Layout, Grid & Spacing

### Base Scale & Container
- **Base Unit:** Tailwind v4 `--spacing: 0.25rem` (`4px`).
- **Global Container (`.site-container`):**
  - Mobile: `width: min(100% - 2rem, 87rem); margin-inline: auto;` (`16px` side gutters)
  - Desktop (`≥ 768px`): `width: min(100% - 4rem, 87rem);` (`max-width: 1392px`, `32px` side gutters)
- **Breakpoints:** `sm` = `40rem` (`640px`), `md` = `48rem` (`768px`).

### Section Architecture & Rhythm

| Section | Padding / Sizing | Grid / Flex Structure |
|---|---|---|
| **Header** (`header.site-container`) | `pt-4 pb-8 md:pt-5 md:pb-10` (`1392px × 104px` computed) | `flex items-center justify-between gap-4` (`16px`) |
| **Hero** (`Introduction`) | `min-h-[calc(100svh-48px)]` (`830px`), `px-6 md:px-12` (`48px`), `py-20 sm:py-28 md:py-32` (`128px`) | `flex flex-col items-center justify-between`; inner content `max-w-4xl` (`896px`), `gap-6 md:gap-8`; subtitle `max-w-2xl` (`672px`) |
| **Hero Stats Row** | `pt-6`, `max-w-4xl` (`896px`) | `grid grid-cols-2 sm:grid-cols-4 gap-4` (`16px`), `text-center` |
| **About / Manifesto & Bento** (`section#about`) | `pt: clamp(6.5rem, 10vw, 9.5rem)` (`152px`), `pb: clamp(3.75rem, 5.5vw, 5.25rem)` (`84px`) | Vertical section gap `clamp(5.5rem, 8.5vw, 8.25rem)` (`132px`); Bento copy column `max-w-sm` (`384px`) |
| **Featured Repos** (`section#projects`) | `py: clamp(3.75rem, 5.5vw, 5.25rem)` (`84px`), inner gap `clamp(3.25rem, 4.5vw, 4.25rem)` (`68px`) | 4-column desktop grid (`4 × 333px` cards + `3 × 20px` gaps = `1392px`); card `p-6` (`24px`), `gap-3.5` (`14px`), `~217px` tall |
| **Featured Certs** (`section#certificates`) | Same padding & header stack (`max-w-2xl mx-auto text-center gap-5`) | 4-column desktop grid (`333px` wide, `20px` gap); card `p-6`, `~501px` tall, thumbnail `285px × 201.55px` (`1200/848` aspect ratio) |
| **Footer** (`footer#contact`) | `pt: clamp(3.75rem, 5.5vw, 5.25rem)` (`84px`), `pb: clamp(3rem, 4vw, 4rem)` (`64px`), `px-3 sm:px-6 md:px-8` | Centered vertical nav list + `max-w-[1180px]` SVG wordmark + metadata row |

---

## 6. Shape, Elevation & Surface Geometry

- **Global Flat Reset:**
  ```css
  *, :before, :after {
    border-style: none;
    border-width: 0;
    outline: none;
    box-shadow: none !important;
  }
  ```
- **Squircle Corners:**
  ```css
  .squircle {
    --corner-scale: 1.15;
    corner-shape: superellipse(1.3);
  }
  @supports (corner-shape: squircle) {
    dialog.site-menu-dialog {
      corner-shape: squircle; /* computed: superellipse(2) */
    }
  }
  ```
- **Border Radius Map:**
  - `48px` (`40px` mobile): Hero container (`.squircle`)
  - `36px`: Menu drawer dialog (`dialog#site-menu-dialog`)
  - `32px`: Repository cards, Certificate cards, Bento visual containers (`.squircle`)
  - `20px`: Drawer profile card
  - `9999px` (`rounded-full`): All buttons, CTAs, `Menu` button, theme/language toggles, close button, avatars, manifesto inline action circles

---

## 7. Component Inventory

### Buttons & Controls
- **Primary CTA:** `h-12 sm:h-13` (`48px`/`52px`), `px-7` (`28px`), `gap-2.5` (`10px`), `rounded-full`, bg `--color-blue-700` → hover `--color-blue-800`, text `#ffffff`, `.type-site-cta`.
- **Secondary CTA:** `h-12 sm:h-13`, `px-7`, `gap-2` (`8px`), `rounded-full`, bg `--color-surface-card` → hover `--color-background-tertiary`, text `--color-primary`, `.type-site-cta`.
- **Section "See all" Button:** `h-12` (`48px`), `px-7` (`28px`), `rounded-full`.
- **Header Menu Button:** `h-10 sm:h-11` (`40px`/`44px`), `px-5 pb-0.5`, `rounded-full`, bg `--color-blue-700` → hover `--color-blue-800`, text `#ffffff`.
- **Header Avatar:** `size-9 sm:size-10` (`36px`/`40px`), `rounded-full object-cover`.

### Slide-Over Menu Drawer (`dialog#site-menu-dialog`)
- **Position & Size:** `position: fixed; inset: 1rem 1rem auto auto; width: min(100vw - 2rem, 21.5rem)` (`344px`), `max-height: calc(100dvh - 2rem)`, `height: fit-content`, `border-radius: 36px`, bg `--color-background-primary`.
- **Controls:** Close button `size-10` (`40px × 40px`), Theme (`System`/`Light`/`Dark`) & Language (`EN`/`ID`) toggles `size-8` (`32px × 32px`), all `rounded-full`.
- **Nav Stack:** `py-2 flex flex-col items-center text-center gap-3.5` (`14px`), `Inter 28px/500`.
- **Profile Card:** `rounded-[20px]`, bg `--color-surface-card`, `px-5 py-4 flex flex-col items-center text-center gap-2`.

### Cards (Repository & Certificate)
- **Container:** `.squircle rounded-[32px]`, bg `--color-surface-muted` → hover `--color-background-tertiary`, `p-6` (`24px`), `flex flex-col gap-3.5` (`14px`).
- **Typography:** Mono index (`#01`–`#08`, `12px`, `--color-tertiary`), card title (`Inter 19px/600`, `--color-primary`, `group-hover:underline`), description (`Inter 14px/400`, `--color-secondary`), mono footer meta (`11px`, `--color-tertiary`).
- **Certificate Preview:** `1200/848` aspect ratio thumbnail (`285px × 201.55px` on desktop) with `group-hover:scale-[1.02]`.

### Manifesto Inline Controls
- **Action Circle:** `size-[var(--manifesto-circle-size)]` (`clamp(2.5rem, 4.5vw, 4.25rem)` → `68px`), `rounded-full`, bg `--color-dark-blue`.
- **Tech Badge Pill:** Width `calc(var(--manifesto-circle-size) * 1.95)` (`132.6px`), bg `--color-manifesto-frost`.

---

## 8. Motion & Interaction

- **Easing Tokens:**
  - `--ease-standard`: `cubic-bezier(.4, 0, .2, 1)` (buttons, cards, hovers)
  - `--ease-drawer`: `cubic-bezier(.32, .72, 0, 1)` (menu dialog enter/exit)
  - `--ease-out-quint`: `cubic-bezier(.22, 1, .36, 1)`
- **Menu Dialog Transition:** `0.28s var(--ease-drawer)` with `transition-behavior: allow-discrete` on `opacity, transform, display, overlay`.
  - Closed: `opacity: 0; transform: translateY(-12px) scale(.96);`
  - Open (`[open]:not([data-closing])`): `opacity: 1; transform: translateY(0) scale(1);`
- **Micro-Interactions:**
  - Buttons / CTAs: `0.2s` all, press `active:scale-[0.98]`.
  - Theme / Lang / Close controls: `0.15s` colors/all.
  - Cards: `0.3s` background transition + title underline on hover; certificate thumbnail `0.3s` `scale(1.02)` on hover.
  - Manifesto circle: `0.3s` all, press `active:scale-95`; tech badge cycler `0.2s` transform.
- **Repository Marquee (`.repo-marquee-track`):** Continuous horizontal loop with `--marquee-duration: 32s`, `gap-2.5 sm:gap-3.5`, includes accessible `Pause animation` toggle.
- **Smooth Scrolling:** Powered by **Lenis** (`html.lenis`, `.lenis-smooth`, `.lenis-autoToggle`).

---

## 9. Measurement Notes & Scope

- **Source:** Live DOM/CSS inspection of `https://wibisanabama.my.id/` (landing page) at `1800px` desktop viewport via Chrome DevTools.
- **Verified:** All CSS custom properties (Dark & Light), loaded `.woff2` font faces, computed typography, container/grid dimensions, border-radius/squircle rules, and transition curves.
- **Not Measured:** Mobile (`<640px`) computed pixel snapshots, sub-routes (`/repositories`, `/certificates`, `/stack`, `/contact`), and WCAG contrast ratios via automated script.
