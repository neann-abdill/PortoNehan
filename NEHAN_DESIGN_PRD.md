# NEHAN — PERSONAL PORTFOLIO
## Creative Direction, UI/UX Design System & Frontend Implementation PRD

**Project:** NEHAN Personal Portfolio  
**Owner:** Nehan Abdillah  
**Brand Name:** NEHAN  
**Project Type:** Personal Creative Developer Portfolio  
**Document Version:** 1.0  
**Status:** Implementation Ready  
**Primary Agent:** OpenCode

---

# 01. PROJECT VISION

## 1.1 Overview

Build a distinctive personal portfolio website for Nehan Abdillah.

This website must function as a personal digital identity rather than a conventional developer résumé.

The experience should communicate a combination of:

- Creative thinking.
- Technical curiosity.
- Digital craftsmanship.
- Interest in frontend development.
- UI/UX awareness.
- Personal expression.

The website must demonstrate that its owner cares about both how digital products work and how they feel to use.

The primary goal is to create a portfolio that feels intentionally designed by a human creative developer, not assembled from a generic AI website template.

## 1.2 Personal Identity

**Name:** Nehan Abdillah  
**Wordmark:** NEHAN  
**Positioning:** Student Developer / Creative Developer  
**Location:** Indonesia

Personal positioning statement:

"A developer who enjoys turning ideas into thoughtful digital experiences."

Personal characteristics:
- Curious.
- Creative.
- Experimental.
- Detail-oriented.
- Interested in technology and design.
- Continuously learning and building.

Do not fabricate professional experience, client projects, awards, testimonials, statistics, or achievements.

The website must present the owner's actual journey honestly.

## 1.3 Design Philosophy

The core design philosophy is:

**Editorial Digital Craft.**

The website should combine the visual qualities of an independent digital publication, a creative portfolio, and a carefully designed personal website.

It should feel:

- Sophisticated.
- Minimal.
- Expressive.
- Editorial.
- Contemporary.
- Personal.
- Visually balanced.
- Technically polished.

Minimalism does not mean making everything empty.

Every visual element must have a clear purpose.

---

# 02. DESIGN REFERENCE ANALYSIS

The following references establish the creative direction.

They are sources of inspiration, not templates to copy.

## 2.1 Quinn — Squarespace

Reference:
https://www.squarespace.com/templates/quinn-fluid-demo

Primary inspiration:
- Hero section composition.
- Large editorial typography.
- Personal branding.
- Font combinations.
- Visual hierarchy.
- Whitespace.
- Elegant presentation of identity.

Implementation direction:

The NEHAN wordmark should become a recognizable visual element.

The hero must create a strong first impression through typography, composition, and personal imagery.

Avoid copying the original structure exactly.

## 2.2 Cocoon — TemplateDeck

Reference:
https://cocoon.templatedeck.com/

Primary inspiration:
- Smooth transitions.
- Scroll-triggered animations.
- Image reveals.
- Text entrances.
- Micro-interactions.
- Motion continuity.

Implementation direction:

Motion should feel natural and deliberate.

Do not add animations simply to make the website look impressive.

Each animation must improve hierarchy, provide feedback, or create visual continuity.

## 2.3 Kosuke — Webflow

Reference:
https://webflow.com/made-in-webflow/website/kosuke-quickstack-template

Primary inspiration:
- Asymmetric image layouts.
- Editorial image composition.
- Different image proportions.
- Visual rhythm.
- Large and small visual elements.
- Non-repetitive project showcases.

Implementation direction:

The project section must not look like a standard collection of identical cards.

Images should have different visual weights and carefully controlled placement.

## 2.4 Reference Priority

When making design decisions, follow this priority:

1. Overall visual identity: Original NEHAN art direction.
2. Hero and typography: Quinn-inspired editorial direction.
3. Image composition: Kosuke-inspired layout direction.
4. Animation: Cocoon-inspired motion direction.
5. UI/UX consistency: UI UX Pro Max.
6. Final refinement: Impeccable.

Never combine visual references without considering whether they belong to the same design language.

---

# 03. DESIGN INTELLIGENCE & SKILL UTILIZATION

OpenCode must actively use the available design skills.

## 3.1 UI UX Pro Max

Repository:
https://github.com/nextlevelbuilder/ui-ux-pro-max-skill

This skill must be used as a design intelligence system.

Before implementation:

1. Identify the product category as a personal portfolio / creative developer website.
2. Search relevant product types.
3. Explore available UI styles.
4. Explore suitable color palettes.
5. Explore typography combinations.
6. Review relevant landing page patterns.
7. Review UX guidelines.
8. Review responsive and accessibility recommendations.
9. Generate a project-specific design system.
10. Save the selected design system in:

`design/MASTER.md`

The skill contains extensive design references, including:
- UI styles.
- Color palettes.
- Typography pairings.
- Product categories.
- UX guidelines.
- Chart design references.
- Technology-specific implementation guidance.

Do not blindly combine multiple recommendations.

Select one coherent direction that supports the NEHAN editorial identity.

The final design system must document:
- Selected visual style.
- Color tokens.
- Typography.
- Spacing.
- Layout principles.
- Component rules.
- Interaction rules.
- Responsive behavior.

Do not claim to have performed searches that were not actually executed.

## 3.2 Impeccable

Repository:
https://github.com/pbakaus/impeccable

Use Impeccable as a design critique and refinement system.

It must help identify:
- Weak visual hierarchy.
- Poor spacing.
- Generic component patterns.
- Inconsistent typography.
- Unnecessary decoration.
- Accessibility issues.
- Weak responsive behavior.
- Inconsistent interaction states.

Do not stop at identifying problems.

Implement the improvements directly in the source code.

## 3.3 Taste Skill

Repository:
https://github.com/Leonxlnx/taste-skill

If the skill or its generated documentation is available in the project, use it to guide:
- Art direction.
- Visual composition.
- Design originality.
- Typography decisions.
- Browser-based visual evaluation.
- Final design refinement.

If unavailable, do not pretend it is installed.

Use this PRD as the primary creative direction.

---

# 04. VISUAL DESIGN SYSTEM

## 4.1 Overall Style

The website should use an editorial and typography-led design language.

Visual characteristics:

- Strong display typography.
- Generous whitespace.
- Asymmetric composition.
- Restrained color usage.
- Clean typography hierarchy.
- Intentional image placement.
- Subtle borders.
- Carefully designed transitions.

Avoid:
- Generic SaaS landing page aesthetics.
- Excessive glassmorphism.
- Random gradients.
- Excessive rounded cards.
- Decorative floating objects.
- Unnecessary glow effects.
- Repetitive component patterns.

## 4.2 Color Palette

Establish a refined neutral foundation.

Initial proposed palette:

| Token | HEX | Usage |
|---|---|---|
| Paper | #F6F4EF | Main background |
| Ink | #171717 | Primary typography |
| Muted | #77756F | Secondary typography |
| Line | #D9D6CF | Borders and dividers |
| Accent | #3EC2FF | Restrained accent |
| Accent Soft | #CFE9F8 | Supporting surfaces |

These values are starting references.

Validate the final palette using UI UX Pro Max recommendations and accessibility contrast checks.

The accent color should be used intentionally, not everywhere.

Avoid introducing additional colors without a strong design reason.

## 4.3 Typography

Typography is one of the most important parts of this website.

Establish a maximum of two primary font families and one optional technical font.

Suggested direction:

**Display Typeface**
- Instrument Serif.
- Another expressive editorial serif if a better choice is justified.

**Body Typeface**
- DM Sans.
- Manrope.
- Another highly readable contemporary sans-serif.

**Technical Typeface**
- A restrained monospace font for metadata or technical labels.

Typography requirements:
- Clear hierarchy.
- Controlled line length.
- Comfortable line height.
- Responsive font sizing.
- Consistent font weights.
- Intentional line breaks.
- No excessive font combinations.

Do not use oversized typography in every section.

Typography should create rhythm.

## 4.4 Spacing System

Create a consistent spacing scale.

Suggested foundation:

- 4px
- 8px
- 12px
- 16px
- 24px
- 32px
- 48px
- 64px
- 96px
- 128px

Use spacing tokens rather than arbitrary values throughout the application.

Large whitespace is encouraged when it supports the composition.

Do not create unnecessary empty areas.

## 4.5 Grid System

Use a responsive editorial grid.

Requirements:
- Consistent horizontal page gutters.
- A clear maximum content width.
- Predictable alignment.
- Flexible column spans.
- Intentional asymmetry.
- Responsive reflow.

Do not use absolute positioning as the primary layout system.

Use CSS Grid and Flexbox appropriately.

---

# 05. WEBSITE STRUCTURE

Build a complete single-page portfolio.

Required sections:

1. Navigation.
2. Hero.
3. About.
4. Selected Works.
5. Skills & Technologies.
6. Personal Approach.
7. Contact.
8. Footer.

Each section must share the same visual language.

## 5.1 Navigation

Brand:
NEHAN

Navigation:
- About.
- Works.
- Contact.

Requirements:
- Minimal navigation.
- Smooth anchor navigation.
- Clear active and hover states where appropriate.
- Accessible keyboard interaction.
- Responsive mobile navigation.
- Subtle transition behavior.

Avoid oversized floating navigation containers.

## 5.2 Hero Section

The hero is the most important section.

Suggested headline:

"Building digital experiences with curiosity and intention."

Supporting text:

"Student developer exploring the intersection of technology, design, and meaningful digital experiences."

Requirements:
- Prominent NEHAN wordmark.
- Large editorial typography.
- Intentional text composition.
- Portrait image placeholder.
- Short introduction.
- Scroll indicator.
- Subtle entrance animation.
- Strong first-screen hierarchy.

Portrait placeholder:

`/public/images/profile-placeholder.jpg`

Do not generate a fake portrait.

Create a neutral placeholder that can easily be replaced with the owner's actual photograph.

Do not make the hero look like a generic centered SaaS landing page.

## 5.3 About Section

Purpose:

Introduce Nehan as a person and developer.

Content direction:
- Interest in technology.
- Programming journey.
- Frontend development.
- UI/UX exploration.
- Digital product experimentation.

Use natural first-person writing.

Avoid exaggerated claims.

Optional image:

`/public/images/about-placeholder.jpg`

Layout should be editorial, with a balanced text and image relationship.

Do not use a generic profile card.

## 5.4 Selected Works

Projects:

### Uangku

Description:

A personal financial management application focused on recording expenses, category envelopes, notes, and personal financial organization.

Category:
Personal Finance / Mobile Application.

Image:
`/public/images/uangku-cover.jpg`

### HaloWarga

Description:

A digital product project.

Only describe features and contributions supported by actual project information.

Category:
Digital Product / Development.

Image:
`/public/images/halowarga-cover.jpg`

### Personal Portfolio

Description:

The personal portfolio website itself.

Category:
Web Development / Creative Development.

Image:
`/public/images/portfolio-cover.jpg`

### Additional Project

Create an editable placeholder entry.

Do not invent project information.

Image:
`/public/images/project-04.jpg`

Layout requirements:
- Asymmetric image compositions.
- Different image proportions.
- Variable project sizes.
- Editorial typography.
- Large image previews.
- Concise descriptions.
- Technology labels.
- Real links only when provided.

Avoid identical cards.

Project information must be stored in a centralized data file.

## 5.5 Skills & Technologies

Potential technologies:
- HTML.
- CSS.
- JavaScript.
- TypeScript.
- React.
- Node.js.
- Tailwind CSS.
- Git.
- GitHub.
- Vite.

Only include technologies that reflect actual experience.

Use a clean typographic presentation.

Never invent proficiency percentages or rankings.

## 5.6 Personal Approach

Introduce how Nehan approaches building digital products.

Potential themes:
- Understanding problems.
- Exploring solutions.
- Considering user experience.
- Building and experimenting.
- Improving through feedback.

Do not turn this section into repetitive feature cards.

Use editorial storytelling.

## 5.7 Contact

Suggested headline:

"Have an idea? Let's make something meaningful."

Include editable destinations:
- Email.
- GitHub.
- LinkedIn.
- Instagram.

Use placeholders for unavailable links.

Never invent contact details.

## 5.8 Footer

Include:
- NEHAN wordmark.
- Dynamic copyright year.
- Back-to-top interaction.

Keep it minimal.

---

# 06. MOTION DESIGN SYSTEM

Motion should feel refined, intentional, and consistent.

Recommended tools:
- GSAP.
- ScrollTrigger.
- CSS transitions.
- Motion only if a specific interaction requires it.

Avoid unnecessary animation libraries.

## 6.1 Hero Animation

On initial load:
- Reveal the wordmark.
- Reveal the headline.
- Reveal supporting text.
- Reveal the portrait.
- Introduce the scroll indicator.

Use staggered animation.

Avoid blocking the user with a long intro sequence.

## 6.2 Scroll Animations

Use:
- Opacity transitions.
- Small vertical reveals.
- Image masking.
- Subtle scale transitions.
- Carefully timed stagger sequences.

Every animation must have a reason.

## 6.3 Image Interaction

Project images may use:
- Subtle scaling.
- Small position changes.
- Carefully controlled clipping effects.

Do not overuse parallax.

## 6.4 Navigation Interaction

Use:
- Underline transitions.
- Opacity changes.
- Subtle feedback.

Keep interactions fast.

## 6.5 Motion Rules

Respect `prefers-reduced-motion`.

Ensure:
- Content remains visible without animation.
- Mobile animations are simplified.
- Scrolling is not hijacked.
- No interaction becomes difficult because of animation.
- Animation timing remains consistent.

---

# 07. IMAGE & ASSET MANAGEMENT

Create:

`/public/images/`

Required placeholders:

```text
public/
  images/
    profile-placeholder.jpg
    about-placeholder.jpg
    uangku-cover.jpg
    halowarga-cover.jpg
    portfolio-cover.jpg
    project-04.jpg
```

Requirements:
- Preserve intended aspect ratios.
- Prevent broken image URLs.
- Use appropriate object-fit behavior.
- Support intentional image focal points.
- Optimize image loading.
- Use meaningful alt text.
- Lazy-load images when appropriate.
- Make asset replacement straightforward.

Do not generate a personal portrait.

---

# 08. TECHNICAL STACK

Preferred stack:

- Next.js.
- React.
- TypeScript.
- Tailwind CSS.
- GSAP.
- ScrollTrigger.
- Lucide icons when needed.

The implementation agent may select another technology only when there is a meaningful technical reason.

Requirements:
- Component-based architecture.
- Reusable sections.
- Centralized project data.
- Design tokens.
- Clean folder structure.
- Responsive layouts.
- Semantic HTML.
- Accessible interactions.
- SEO metadata.
- Optimized assets.
- Production build verification.

Avoid unnecessary dependencies.

## Suggested Structure

```text
nehan-portfolio/
│
├── design/
│   ├── NEHAN_DESIGN_PRD.md
│   ├── MASTER.md
│   └── references/
│
├── public/
│   └── images/
│
├── src/
│   ├── app/
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── data/
│   ├── lib/
│   └── styles/
│
├── package.json
└── ...
```

This structure is a guideline, not a reason to create unnecessary abstractions.

---

# 09. RESPONSIVE DESIGN REQUIREMENTS

Test at:

| Device | Width |
|---|---:|
| Desktop | 1440px |
| Laptop | 1024px |
| Tablet | 768px |
| Mobile | 390px |

Requirements:
- No horizontal overflow.
- No broken typography.
- No awkward image cropping.
- Navigation must remain usable.
- Layout must be deliberately recomposed.
- Touch interactions must work.
- Animations must be optimized.
- Text must remain readable.

Mobile must feel like a designed experience, not a compressed desktop.

---

# 10. ANTI-AI-SLOP RULES

These rules are mandatory.

NEVER use:

- Generic developer portfolio templates.
- Repetitive card grids.
- Excessive glassmorphism.
- Random gradients.
- Unnecessary floating objects.
- Excessive rounded containers.
- Generic AI illustrations.
- Fake testimonials.
- Fake statistics.
- Fake client logos.
- Fake experience timelines.
- Percentage-based skill bars.
- Excessive decorative badges.
- Unnecessary icons.
- Random visual effects.
- Excessive parallax.
- Cursor effects that interfere with usability.

Every component must justify its existence.

Ask:

1. Does this element improve the visual hierarchy?
2. Does it support the content?
3. Does it improve usability?
4. Does it strengthen the NEHAN identity?
5. Does it work on mobile?

If the answer is no, remove it.

Do not add features merely to make the website look more complicated.

---

# 11. IMPLEMENTATION WORKFLOW

Follow these phases in order.

## Phase 1 — Research

- Inspect all reference websites.
- Inspect the project directory.
- Inspect installed design skills.
- Run relevant UI UX Pro Max searches.
- Establish the final design system.
- Save design decisions in `design/MASTER.md`.

Do not start coding before understanding the design direction.

## Phase 2 — Planning

- Plan the folder structure.
- Define reusable components.
- Define design tokens.
- Plan project data.
- Plan animation utilities.
- Identify required assets.

## Phase 3 — Implementation

Build the complete website.

Do not stop after the hero.

Complete:
- Navigation.
- Hero.
- About.
- Projects.
- Skills.
- Personal Approach.
- Contact.
- Footer.

Implement animations and responsive behavior.

## Phase 4 — Browser Review

Open the actual website in a browser.

Inspect:
- Typography.
- Spacing.
- Alignment.
- Image composition.
- Section transitions.
- Navigation.
- Hover states.
- Mobile layouts.
- Accessibility.
- Console errors.

## Phase 5 — Design Critique

Use Impeccable to critique the implementation.

Identify and fix:
- Generic patterns.
- Poor composition.
- Inconsistent spacing.
- Weak typography.
- Unnecessary decoration.
- Awkward animation.
- Responsive problems.

Perform multiple refinement passes.

Do not merely report problems. Fix them.

## Phase 6 — Final Verification

Run:
- Production build.
- Type checking.
- Linting if configured.
- Browser verification.
- Responsive checks.

Resolve critical errors before declaring completion.

---

# 12. DEFINITION OF DONE

The project is complete only when:

- All required sections are implemented.
- The visual identity is consistent.
- Typography and colors follow the design system.
- Project images use replaceable placeholders.
- Project content is editable.
- Navigation works.
- Animations work correctly.
- Reduced-motion preferences are respected.
- Mobile layouts are intentionally designed.
- There is no horizontal overflow.
- There are no broken assets.
- There are no critical console errors.
- Production build succeeds.
- The final result has been reviewed in a real browser.

Provide a final report describing:
- Implemented features.
- Installed dependencies.
- Design decisions.
- Files created.
- Tests performed.
- Build status.
- Remaining limitations.

---

# 13. FINAL CREATIVE DIRECTIVE

You are the Senior Frontend Engineer.

The creative direction has already been established.

Your job is to implement it faithfully, not replace it with your own generic interpretation.

Use UI UX Pro Max for design intelligence.

Use Impeccable for critique and refinement.

Use the reference websites to understand the intended visual quality.

Prioritize:
1. Typography.
2. Composition.
3. Whitespace.
4. Image storytelling.
5. Visual consistency.
6. Motion quality.
7. Responsiveness.
8. Performance.

Do not confuse visual complexity with design quality.

The website must feel personal, intentional, sophisticated, and recognizable.

**Build a digital identity that people remember as NEHAN.**