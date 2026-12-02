---
name: Ahmad Danish Portfolio
description: Spacious, pastel portfolio for a data-science student targeting banking/fintech internships.
colors:
  ink: "#1d1d1f"
  ink-2: "#424245"
  muted: "#6b6b70"
  base: "#fbfbfd"
  line: "rgba(0, 0, 0, 0.08)"
  link: "#0058b0"
  mint: "#dff3ea"
  mint-deep: "#134d36"
  mint-mid: "#2f7d5b"
  peach: "#fde9df"
  peach-deep: "#7a3415"
  peach-mid: "#b65a33"
  lilac: "#ebe6fb"
  lilac-deep: "#35287a"
  lilac-mid: "#6a58c4"
  sky: "#e1eefb"
  sky-deep: "#17406f"
  sky-mid: "#3f78bd"
  butter: "#fbf3d6"
  butter-deep: "#5a470b"
typography:
  display:
    fontFamily: "'Mona Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "clamp(3.25rem, 9vw, 6rem)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "'Mona Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.04em"
  body:
    fontFamily: "'Mona Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
    fontSize: "18px"
    lineHeight: 1.5
rounded:
  sm: "6px"
  md: "16px"
  lg: "18px"
  xl: "24px"
  2xl: "28px"
  pill: "980px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  2xl: "32px"
  3xl: "40px"
  4xl: "48px"
  5xl: "56px"
  6xl: "72px"
  7xl: "96px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
  button-primary-hover:
    backgroundColor: "#3a3a3d"
  button-ghost:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
  button-nav-pill:
    backgroundColor: "{colors.ink}"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    padding: "7px 15px"
  button-nav-pill-hover:
    backgroundColor: "#3a3a3d"
  button-nav-pill-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "7px 15px"
  card-stat:
    backgroundColor: "#ffffff"
    rounded: "{rounded.xl}"
    padding: "28px 24px"
  nav-header:
    backgroundColor: "rgba(251, 251, 253, 0.9)"
  status-pill:
    backgroundColor: "{colors.lilac}"
    textColor: "{colors.lilac-deep}"
    rounded: "{rounded.pill}"
    padding: "8px 16px 8px 14px"
---

# Design System: Ahmad Danish Portfolio

## Overview

**Creative North Star: "The Product Page"**

A spacious, Apple-product-page portfolio where each project is presented like a product: one claim, one real figure, one real visual. Near-white canvas (#fbfbfd), near-black ink (#1d1d1f), and full-width pastel fields per project (mint for fraud detection, peach for Cikgu Pay, lilac for siftr, sky for the LLM server, butter for contact). Every element is flat and quiet — tonal layering replaces shadows, pill shapes soften edges, Mona Sans carries everything with tight display tracking. The system refuses the developer-portfolio card grid and the dark terminal aesthetic.

**Key Characteristics:**
- Spacious, uncluttered layout with generous vertical rhythm
- Per-project pastel identity — each section owns its color field
- Pill-shaped buttons and status badges
- Frosted-glass sticky navigation
- Charts and diagrams drawn from real data, flat and restrained
- Tight display tracking with generous whitespace
- Flat design: tonal layering and borders instead of shadows

## Colors

A near-white canvas punctuated by project-specific pastel fields. Each project color family provides a light background (`--mint`, `--peach`, etc.), a deep text tint (`--mint-deep`, `--peach-deep`), and a mid-chart tint (`--mint-mid`, `--peach-mid`) for visualizations. The butter field is used only for the contact section.

### Primary

- **Ink** (#1d1d1f): Near-black body text, headings, and the primary button. The darkest surface in the system.
- **Link Blue** (#0058b0): Hyperlinks and text-link chevrons — a standard system blue, used sparingly.

### Project Pastels

- **Mint** (#dff3ea) / **Mint Deep** (#134d36) / **Mint Mid** (#2f7d5b): Fraud detection project field background, text tint, and chart bar accent.
- **Peach** (#fde9df) / **Peach Deep** (#7a3415) / **Peach Mid** (#b65a33): Cikgu Pay project field background, text tint, and chart accent.
- **Lilac** (#ebe6fb) / **Lilac Deep** (#35287a) / **Lilac Mid** (#6a58c4): siftr project field background, text tint, chart accent; also the status pill background and focus ring color.
- **Sky** (#e1eefb) / **Sky Deep** (#17406f) / **Sky Mid** (#3f78bd): LLM server project field background, text tint, chart accent; also used for the accent highlight card in the About section.
- **Butter** (#fbf3d6) / **Butter Deep** (#5a470b): Contact section full-width background and heading text tint.

### Neutral

- **Ink-2** (#424245): Secondary text — paragraph body, muted descriptions, list items.
- **Muted** (#6b6b70): Tertiary text — labels, footers, proof-row captions, section headings.
- **Base** (#fbfbfd): Page background. Near-white, not pure white.
- **Line** (rgba(0,0,0,0.08)): Divider lines between proof items, skills section, and facts rows.

### Named Rules

**The One-Color Field Rule.** Each project section owns exactly one pastel family — background, text tint, and chart accent all derive from the same hue. No mixing pastels within a single project section.

**The Ink Button Rule.** The primary action button is always `#1d1d1f` (ink) on every surface, not the section's pastel. This keeps the dominant CTA visually consistent across all project fields.

## Typography

**Display Font:** Mona Sans (variable, self-hosted) with `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` fallback
**Body Font:** Mona Sans (same variable font)
**Mono Font:** `ui-monospace, 'SF Mono', Menlo, monospace` (for inline code)

Mona Sans is a single variable font spanning weight 100–900. The system uses only bold (700) for headings and regular-500 for emphasis — no intermediate weights. Tight letter-spacing on display and headline sizes creates an Apple-like compact feel. Body text uses a relaxed 1.5 line-height for readability.

### Hierarchy

- **Display** (700, `clamp(3.25rem, 9vw, 6rem)`, `0.98`, `-0.04em`): Hero name ("Ahmad Danish Farhan.") and contact section headline ("Let's talk."). Largest, tightest text in the system.
- **Headline** (700, `clamp(2rem, 7vw, 5.5rem)`, `1`, `-0.04em`): Case study titles, project section headings. Tight tracking, single-line-height.
- **Claim** (500, `clamp(1.2rem, 2.2vw, 1.75rem)`, `1.3`, `-0.012em`): One-line project summaries under headlines. Uses the section's deep color.
- **Body** (400, `18px`, `1.5`, `0`): Paragraph text, descriptions, list items. Uses `--ink-2` for secondary paragraphs.
- **Label** (600, `14–15px`, `1.4`, `0`): Navigation links, proof-row captions, tag labels, fact definitions. Uppercase tags use `letter-spacing: 0.04em`.
- **Caption** (400, `13px`, `1.4`, `0`): Chart captions, subtext under figures. Uses section deep color with `opacity: 0.85`.

### Named Rules

**The Tight-Tracking Rule.** Display and headline sizes always carry negative letter-spacing (`-0.035em` to `-0.04em`). Claim text carries mild tracking (`-0.012em`). Body, label, and caption are at `0`. No positive tracking except uppercase tags.

**The Two-Weight Rule.** Headings are always 700; emphasis (claim lines, strong elements) is 500–600. The system does not use intermediate weights (300, 400 for headings).

## Layout

A fluid container with horizontal padding constrained by `--pad-x` (`clamp(20px, 7vw, 112px)`). Vertical rhythm uses clamp-based paddings for section spacing — hero uses `clamp(56px, 10vh, 120px)`, project sections use `clamp(72px, 11vh, 128px)`. The nav is fixed at 56px height.

### Desktop (≥900px)
- Project sections: every heading shares one left edge, except a single centred showcase. Set by `layout` in `src/data/site.ts`:
  - `split` (fraud, LLM server): copy left, visual right (`1fr 1.05fr`).
  - `showcase` (Cikgu Pay): the one centred moment, like a product reveal: name, claim and number centred over the demo video (max 880px), with the description and links centred underneath.
  - `track` (siftr): header with copy left and description right (both top-aligned to the heading), then the pipeline as a left-to-right track (container query at 960px; vertical below that, including on the case study).
  - Calm beats variety: the user rejected a version with a mirrored (visual-left) section, a 1200px video and bottom-aligned header text as "odd". Keep the left reading axis and only one centred section.
- Proof row: flex wrap with 28–80px gaps
- Highlights / Skills: 4-column grid
- Facts row: 3-column grid (`2fr 1.4fr 0.6fr`)

### Tablet (≤900px)
- Project sections: single column, copy first then visual (every layout)
- Highlights / Skills: 2-column grid
- Nav: logo + actions only (nav links hidden)

### Mobile (≤480px)
- Highlights / Skills: single column
- Contact buttons: full-width
- Facts: single column

### Spacing Scale
| Token | Value | Use |
|-------|-------|-----|
| xs | 6px | Tight gaps in tight layouts |
| sm | 8px | List gaps, button gaps |
| md | 12px | Card internal gaps |
| lg | 16px | Standard vertical spacing |
| xl | 24px | Section divider padding |
| 2xl | 32px | Grid column gaps |
| 3xl | 40px | Section padding rhythm |
| 4xl | 48px | Major section gaps |
| 5xl | 56px | Hero vertical rhythm |
| 6xl | 72px | Large section padding |
| 7xl | 96px | Maximum horizontal padding |

## Elevation & Depth

Flat by default. Depth is conveyed through tonal layering, not shadows:

- **Button hover**: `box-shadow: inset 0 0 0 1px rgba(0,0,0,.28)` — a darker border-inset on hover, replacing any lift effect
- **Frosted nav**: `backdrop-filter: saturate(180%) blur(20px)` — glass morphism only on the sticky nav
- **Card stat**: `box-shadow: 0 0 0 1px var(--line)` — a hairline border instead of a shadow
- **Chart backgrounds**: `background: rgba(255,255,255,.72)` — semi-transparent white overlays on pastel fields

**The Flat-By-Default Rule.** Surfaces are flat at rest. The only shadow-like effect is the inset border on button hover. The only backdrop effect is the nav's frosted glass. Everything else is color and border.

## Shapes

- **Pill** (980px radius): Buttons, status pills, nav pills — the dominant shape language
- **2xl** (28px): Project section cards, chart containers — large soft corners
- **xl** (24px): Stat cards, next-project navigation cards
- **lg** (18px): Flow diagram groups
- **md** (16px): Gate element in siftr flow
- **sm** (6px): Inline code pills, focus ring
- **Line borders**: `1px solid var(--line)` for card stat borders; `1px dashed` with section-deep color at low opacity for diagram groups
- **No hard corners**: the system avoids 0px radius entirely

## Components

### Buttons

- **Primary** (`btn btn-primary`): Ink background (#1d1d1f), white text, pill shape, 12px × 22px padding. No shadow at rest. Hover: darker ink (#3a3a3d). Active: `scale(.98)` press effect.
- **Ghost** (`btn`): White background, ink text, pill shape, inset border at rest (`rgba(0,0,0,.12)`). Hover: darker inset border (`rgba(0,0,0,.28)`). No shadow.
- **Nav pill** (`.pill`): Ink background, white text, smaller padding (7px × 15px), 14px font. Used for Resume and Contact in the nav bar.
- **Nav ghost** (`.pill.ghost`): Transparent background, ink text, thin inset border. Used for the Resume download link.

### Navigation

- **Sticky frosted header** (`.nav`): 56px fixed height, grid layout (1fr auto 1fr), `backdrop-filter: saturate(180%) blur(20px)`, semi-transparent base (`rgba(251,251,253,0.9)`), bottom border line.
- **Brand**: 15px, 600 weight, `-0.01em` tracking, left-aligned
- **Nav links**: 14px, ink-2 color, hover to ink
- **Responsive**: nav links hidden below 760px, logo + actions only

### Status Pill

- Pastel background (lilac), deep color text, pill shape
- Small dot indicator (8px, green `#2f9e6a` with soft glow)
- 15px font, 500 weight, padding 8px 16px 8px 14px

### Charts (FraudChart, SpeedChart)

- Semi-transparent white card overlay (`rgba(255,255,255,.72)`) on pastel field
- Rounded corners (28px)
- Horizontal bar charts with section-deep track color at low opacity (7%)
- Best model bar uses section mid color
- Animated bars on page load (scaleX transform, staggered delays)
- Chart captions in section deep color at reduced opacity

### Flow Diagrams (SiftrFlow)

- Read-only group: dashed border (1px, section-deep at 30% opacity), rounded 18px
- Gate element: solid section-deep background, white text, rounded 16px
- Uppercase tag labels at 12px with tracking
- No icons — pure text-based flow

### Cards

- **Stat card** (`.highlights li`): White background, 1px hairline border (`var(--line)`), 24px radius, 28px × 24px padding
- **Accent stat card** (`.highlights li.accent`): Section pastel background instead of white, no shadow
- **Next-project card** (`.next-card`): Section pastel background, 28px radius, hover translate-up (-2px), chevron arrow on right side

### Icon System

- 24px grid, 1.75px stroke width
- Stroke icons only (no filled variants): chevron, arrow, download, mail, external, back
- `stroke-linecap="round"`, `stroke-linejoin="round"`
- Uses `currentColor` — inherits text color from parent
- 6 total icons in the system

### Skip Link

- Absolute positioned, pill-shaped, ink background, white text
- Reveals on focus (top: -48px → top: 12px)
- 15px font, 10px × 16px padding

## Do's and Don'ts

### Do:
- **Do** use full-width pastel fields for project sections, one hue per project (mint, peach, lilac, sky, butter)
- **Do** pair every headline claim with a real number (figure + figureLabel) and a real visual (chart, diagram, or demo)
- **Do** use pill shape (980px radius) for all interactive elements — buttons, nav pills, status badges
- **Do** keep the primary CTA button ink (#1d1d1f) regardless of the section's pastel background
- **Do** use tight negative letter-spacing (-0.035em to -0.04em) on display and headline sizes
- **Do** use tonal layering (color + border) instead of shadows for card elevation
- **Do** self-host Mona Sans variable (weight 100–900) from `/fonts/`
- **Do** use the section's `-deep` color for all text on that section's pastel background
- **Do** use the section's `-mid` color for chart bars and accent visualizations
- **Do** use `backdrop-filter: saturate(180%) blur(20px)` only on the sticky navigation

### Don't:
- **Don't** mix pastel backgrounds within a single project section
- **Don't** use hard-cornered rectangles — the system has no 0px radius
- **Don't** apply drop shadows to cards — use borders and tonal contrast instead
- **Don't** use system fonts for body or headings — always Mona Sans first
- **Don't** use intermediate font weights — only 700 for headings, 500–600 for emphasis
- **Don't** apply shadows to the frosted nav — only backdrop-filter, no box-shadow
- **Don't** use filled icon variants — the icon system is stroke-only (1.75px)
- **Don't** place the status pill (green dot) on the contact section — it belongs on the hero only
- **Don't** use positive letter-spacing except for uppercase tag labels (`letter-spacing: 0.04em`)
