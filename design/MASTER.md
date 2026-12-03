# NEHAN — Design System Master
**Project:** NEHAN Personal Portfolio  
**Brand:** NEHAN  
**Owner:** Nehan Abdillah  
**Document:** `design/MASTER.md` (authoritative design tokens & decisions)  
**Version:** 1.0  
**Sources:** `NEHAN_DESIGN_PRD.md` (primary contract) + UI UX Pro Max research (validated/reconciled)

---

## 1. Design Direction (Non-Negotiable)

### 1.1 Core philosophy
**Editorial Digital Craft** — a personal digital identity that feels like an independent editorial/creative portfolio: sophisticated, minimal, expressive, contemporary, personal, visually balanced, and technically polished.

Minimalism means **intentional restraint**, not emptiness: every element must earn its place through hierarchy, content, usability, identity, or motion continuity.

### 1.2 Personality
Curious, creative, experimental, detail-oriented, craft-focused, honest. Present Nehan's real journey (no fabricated experience, clients, awards, testimonials, statistics, or achievements).

### 1.3 Reference priority (when decisions conflict)
1. **Original NEHAN art direction** (coherence first)
2. **Quinn-inspired** hero & typography (editorial wordmark, hierarchy, whitespace, elegant identity)
3. **Kosuke-inspired** image composition (asymmetry, varied proportions, visual rhythm, non-repetitive work showcase)
4. **Cocoon-inspired** motion (smooth, deliberate transitions/reveals/micro-interactions)
5. **UI UX Pro Max** for consistency, UX, accessibility, responsive guidance
6. **Impeccable** for critique and refinement of the implementation

> **Research reconciliation:** UIUX Pro Max suggested "Brutalism / Archivo+Space Grotesk / scroll-storytelling chapters". **Rejected as governing direction** (conflicts with PRD). Adopted useful guidance only: minimal/swiss clarity, portfolio-grid visual-first thinking, and accessibility/motion UX rules.

### 1.4 Anti-patterns (must avoid)
- Generic SaaS/dev-portfolio templates, repetitive identical card grids, generic centered hero
- Excessive glassmorphism, random gradients, glow effects, decorative floating objects
- Unnecessary rounded containers, decorative badges/icons, random visual effects
- Excessive/constant parallax, scroll hijacking, cursor gimmicks, long blocking intro
- Fake portrait/illustrations, fake testimonials/stats/logos/timelines, skill percentages
- Oversized typography in every section, arbitrary spacing, layout-by-absolute-positioning

---

## 2. Visual Style Principles

- **Typography-led:** display type and hierarchy do the primary expressive work.
- **Editorial composition:** asymmetric but balanced layouts, clear alignment, intentional rhythm.
- **Generous, purposeful whitespace:** supports reading and focus; no dead/awkward voids.
- **Restrained color:** warm neutral foundation + a single restrained accent used intentionally.
- **Image storytelling:** large, well-composed imagery with varied proportions/weights; no uniform thumbnails.
- **Subtle structure:** fine borders/dividers and quiet surfaces instead of heavy decoration.
- **Crafted motion:** natural, consistent, purposeful; enhances hierarchy/feedback/continuity.
- **Honest content:** concise, human first-person voice; placeholders clearly replaceable.

---

## 3. Color System

### 3.1 Palette (PRD baseline, tokenized)
| Token | Hex | Role | Usage notes |
|---|---|---|---|
| `paper` | `#F6F4EF` | Background | Main page background / warm editorial paper |
| `ink` | `#171717` | Foreground/Primary text | Headlines, primary body, key UI |
| `muted` | `#77756F` | Secondary text | Supporting copy, captions, metadata (use at sufficient size/weight) |
| `line` | `#D9D6CF` | Border/Divider | Hairline rules, subtle separators, input/card outlines |
| `accent` | `#3EC2FF` | Accent | Sparse emphasis: links/active cues/focus highlights/moments of energy (never dominant) |
| `accent-soft` | `#CFE9F8` | Accent surface | Very restrained supporting tint/selection surfaces if needed |
| `white` | `#FFFFFF` | Surface (optional) | Elevated image backplates only if required; prefer `paper` |

> These are starting references per PRD. **Validate/adjust during implementation with contrast checks** while preserving the same character (warm paper, near-black ink, quiet line, cool restrained accent).

### 3.2 Semantic tokens (implementation mapping)
```css
:root {
  --color-bg: #F6F4EF;            /* paper */
  --color-fg: #171717;            /* ink */
  --color-fg-muted: #77756F;      /* muted */
  --color-border: #D9D6CF;        /* line */
  --color-accent: #3EC2FF;        /* accent */
  --color-accent-soft: #CFE9F8;   /* accent-soft */
  --color-focus: #3EC2FF;         /* visible focus, may be darkened if needed for contrast */
  --color-overlay: rgba(23,23,23,0.04);
}
```
- Do not introduce additional hues without strong reason. If a state color is required (e.g. form error), keep it minimal and accessible; avoid decorative status palettes.
- **Contrast targets:** body/primary text ≥ 4.5:1 against background; UI boundaries/icons/focus indicators clearly perceivable; verify accent text/lines on `paper` and adjust tone (not hue family) if needed.

### 3.3 Usage rules
- Accent appears sparingly (e.g. a link/hover underline moment, focus ring, small label, or single highlight) — never as large fills across sections.
- Prefer ink-on-paper hierarchy and borders over colored blocks.
- Images should sit naturally on `paper`; avoid heavy drop shadows.

---

## 4. Typography

### 4.1 Typeface system (max 2 primary + 1 technical)
| Role | Family | Fallback | Intent |
|---|---|---|---|
| **Display / Wordmark feel** | **Instrument Serif** (primary, per PRD) | `"Iowan Old Style", "Palatino Linotype", Georgia, serif` | Quinn-inspired editorial elegance, strong hero/section voice |
| **Body / UI** | **DM Sans** (primary) or **Manrope** (acceptable alt if readability/composition benefits) | `system-ui, -apple-system, "Segoe UI", sans-serif` | Contemporary, highly readable, calm UI text |
| **Technical / Meta** | Restrained mono (e.g. **IBM Plex Mono** or **JetBrains Mono**) | `ui-monospace, SFMono-Regular, Menlo, monospace` | Labels, categories, small metadata/tech tags |

**Decision:** use **Instrument Serif + DM Sans + IBM Plex Mono** (Google/next-font, performance-safe subsets) unless implementation reveals a clear readability issue; keep to this trio only.

### 4.2 Hierarchy & scale (responsive, fluid)
Use `clamp()` for display sizes; maintain clear steps and rhythm. Suggested tokens:
| Token | Use | Desktop intent | Mobile intent |
|---|---|---|---|
| `--text-display` | Hero/wordmark moments | ~`clamp(3.5rem, 8vw, 7.5rem)` | large but unbroken |
| `--text-h1` | Section hero/major headings | ~`clamp(2.5rem, 4.5vw, 4rem)` | scales down cleanly |
| `--text-h2` | Section titles | ~`clamp(1.75rem, 2.5vw, 2.5rem)` | — |
| `--text-h3` | Subheads/project titles | ~`clamp(1.25rem, 1.6vw, 1.5rem)` | — |
| `--text-body-lg` | Lead/intro copy | `1.125rem–1.25rem` | `1.0625rem–1.125rem` |
| `--text-body` | Body | `1rem` (16px) | `1rem` |
| `--text-small` | Secondary/meta | `0.875rem` | `0.875rem` |
| `--text-meta` | Mono labels/tags | `0.75rem–0.8125rem` | — |

### 4.3 Typographic rules
- **Line length:** ~45–75ch for body/paragraphs; allow expressive display breaks but keep readable.
- **Line height:** display 0.95–1.1 (tight, intentional), headings 1.1–1.2, body 1.6–1.75, small/meta 1.4–1.5.
- **Tracking:** slight tightening for large display if needed; mono/meta may use subtle uppercase + tracking for labels (sparingly).
- **Weights:** limited set (e.g. Display 400/500/italic accent; Body 400/500/600; Mono 400/500). No random weights.
- **Rhythm:** consistent margins between heading/lead/body; intentional line breaks in hero; avoid oversized type in every section.
- **Rendering:** optimize legibility (`text-wrap: balance/pretty` where supported), no faux bold/italic.

---

## 5. Spacing System

### 5.1 Scale (tokens only — no arbitrary values)
| Token | px | rem | Typical use |
|---|---:|---:|---|
| `space-1` | 4 | 0.25 | micro adjustments/icon gaps |
| `space-2` | 8 | 0.5 | tight inline/group spacing |
| `space-3` | 12 | 0.75 | compact UI spacing |
| `space-4` | 16 | 1 | base unit, small stacks |
| `space-5` | 24 | 1.5 | component padding/gaps |
| `space-6` | 32 | 2 | block separation |
| `space-7` | 48 | 3 | section sub-blocks |
| `space-8` | 64 | 4 | major intra-section gaps |
| `space-9` | 96 | 6 | section rhythm / breathing room |
| `space-10` | 128 | 8 | hero/large section spacing (desktop) |

**Section padding (vertical):** generally `space-9`–`space-10` on desktop, `space-7`–`space-8` on mobile; adjust per content to keep rhythm (not uniform emptiness).

---

## 6. Grid, Layout & Composition

### 6.1 Layout system
- **Engine:** CSS Grid + Flexbox (no absolute positioning as primary layout).
- **Max content width:** ~`1200–1280px` content container with generous gutters; allow selective wider/narrower editorial moments (e.g. hero wordmark, imagery bleed within container logic) without breaking alignment.
- **Columns:** 12-column mental model on desktop; flexible spans (e.g. 5/7, 4/8, asym offsets) to create editorial tension. Collapse to 4/6/1-column patterns responsively.
- **Page gutters:** `space-5` (mobile), `space-6` (tablet), `space-7`–`space-8` (laptop/desktop).
- **Alignment:** shared left/right rails across sections for cohesion; asymmetry is intentional and grid-aware.

### 6.2 Composition rules
- **Hero:** not generic centered SaaS; strong wordmark + editorial type composition + portrait placeholder + intro + scroll cue with clear first-screen hierarchy.
- **About:** editorial text-image balance (no profile card).
- **Selected Works:** asymmetric compositions, **different image proportions and visual weights**, large previews, concise copy, tech labels, real links only when provided; **never identical cards/grids**. Data-driven from centralized source.
- **Skills:** clean typographic presentation (lists/columns/inline sets), no bars/percentages/rankings.
- **Approach:** editorial storytelling flow, not repetitive feature cards.
- **Contact/Footer:** minimal, spacious, clear.

### 6.3 Responsive breakpoints (design/verification targets)
| Name | Width | Intent |
|---|---:|---|
| Mobile | 390px | Designed mobile experience (recomposed, not squished) |
| Tablet | 768px | Transitional editorial layout |
| Laptop | 1024px | Condensed desktop grid |
| Desktop | 1440px | Full composition & rhythm |

Requirements: no horizontal overflow, no broken/awkward type or crops, usable nav/touch targets, simplified but equivalent motion, readable text at all sizes.

---

## 7. Components & UI Patterns

### 7.1 Navigation
- Minimal: brand `NEHAN` + `About`, `Works`, `Contact` (smooth anchor nav).
- Clear hover/focus/active states (subtle underline/opacity/shift within bounds); keyboard accessible; responsive mobile treatment (simple, unobtrusive).
- Avoid oversized/floating containers; can be restrained/sticky only if it aids usability without visual noise.

### 7.2 Links & interactive elements
- Default: understated (ink/muted) with refined hover/focus affordance; accent used sparingly.
- Focus visible on all interactive elements (`:focus-visible`, consistent ring/outline token).
- Touch targets comfortably accessible on mobile.

### 7.3 Imagery
- Placeholders in `/public/images/` (replaceable): `profile-placeholder.jpg`, `about-placeholder.jpg`, `uangku-cover.jpg`, `halowarga-cover.jpg`, `portfolio-cover.jpg`, `project-04.jpg`.
- Use `object-fit` intentionally, controllable focal points, preserved aspect intent, lazy-load where appropriate, meaningful `alt` text, no broken URLs. No generated fake portrait.

### 7.4 Dividers & surfaces
- 1px `line` rules for structure; avoid boxed/card-heavy UI except when essential to composition.

---

## 8. Motion & Interaction

### 8.1 Principles (Cocoon-informed, PRD-governed)
- **Purposeful:** supports hierarchy, feedback, or continuity only.
- **Natural & refined:** smooth easing, consistent timing, subtle distances/scales/opacity; stagger for sequencing (hero, reveals).
- **Performant:** transform/opacity-driven where possible; avoid layout-thrashing animations.

### 8.2 Suggested tokens (guideline)
| Token | Value | Use |
|---|---|---|
| `--ease-standard` | `cubic-bezier(0.22, 1, 0.36, 1)` | reveals/entrances |
| `--ease-subtle` | `cubic-bezier(0.4, 0, 0.2, 1)` | UI feedback/hovers |
| `--dur-fast` | 150–200ms | hover/focus/color/underline |
| `--dur-med` | 400–600ms | content/image reveals |
| `--dur-slow` | 600–900ms | hero/hero-image entrance (never blocking) |
| `--stagger` | 60–120ms | sequenced items/text |
| `--reveal-y` | 12–24px | subtle upward reveal (small) |

### 8.3 Behaviors
- **Hero (on load):** staggered reveal of wordmark → headline → supporting text → portrait → scroll indicator; no long blocking intro.
- **Scroll reveals:** opacity + small Y translate, image masking/clip or subtle scale, carefully timed staggers; trigger once/as appropriate.
- **Project images:** subtle scale/position or controlled clipping on hover/focus; **parallax minimal or none** (and only if tasteful/performant).
- **Nav/links:** underline/opacity/subtle feedback, fast.
- **Scroll:** smooth anchor navigation; **no scroll hijacking**.

### 8.4 Accessibility & robustness
- **`prefers-reduced-motion: reduce`:** disable/simplify non-essential animation (no parallax/scroll-scrub/jarring reveals); present final readable state immediately; content fully visible and usable.
- Animations must not obscure content, trap focus, or degrade mobile performance; simplify on small/coarse-pointer devices.

---

## 9. Content & Data Rules

- **Voice:** natural first-person, concise, honest, editorial.
- **Projects:** centralized in a single data source (`Uangku`, `HaloWarga`, `Personal Portfolio`, `Additional Project` placeholder) with editable fields, category, concise description, tech labels, image path, and **real links only when provided**. HaloWarga described only by supported facts.
- **Skills:** only actual technologies (e.g. HTML, CSS, JavaScript, TypeScript, React, Node.js, Tailwind CSS, Git, GitHub, Vite) — include only if truly representative; no proficiency metrics.
- **Contact:** editable placeholders for Email, GitHub, LinkedIn, Instagram — never invented.
- **Dynamic:** footer copyright year.

---

## 10. Technical Implementation Guardrails

- **Stack (preferred):** Next.js, React, TypeScript, Tailwind CSS, GSAP + ScrollTrigger; Lucide only if needed. No unnecessary dependencies.
- **Architecture:** component-based, reusable sections, centralized project/content data, tokenized styles (Tailwind theme/CSS vars), clean folder structure.
- **Quality:** semantic HTML, accessible interactions/keyboard/focus, SEO metadata, optimized assets, responsive recomposition, production build + typecheck + lint verification.
- **Suggested structure (guideline):** `design/`, `public/images/`, `src/app`, `src/components/{layout,sections,ui}`, `src/data`, `src/lib`, `src/styles`.

---

## 11. Pre-Implementation Checklist (gates)
- [ ] Final tokens (color/type/space/motion) implemented consistently
- [ ] PRD sections and content rules satisfied (honest, editable, no fakes)
- [ ] Asymmetric, non-repetitive works layout with varied imagery
- [ ] Motion purposeful + reduced-motion compliant + no scroll hijack
- [ ] Responsive at 390/768/1024/1440 with no overflow/broken composition
- [ ] Contrast/focus/semantics/alt text verified
- [ ] Browser-reviewed, Impeccable-refined, production build passes

**Build target:** a personal, intentional, sophisticated, and recognizable digital identity — unmistakably **NEHAN**.