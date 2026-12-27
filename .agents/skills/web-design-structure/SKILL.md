---
name: web-design-structure
description: >-
  Design and build minimal, modern, professional, 3D-layered, scroll-driven web
  interfaces with curved corners, a strict three-color palette (two base colors
  plus one reserved button color), and pointer-responsive motion. Activate
  whenever the user asks to design, build, redesign, mock up, or restyle a
  website, landing page, portfolio, web app, dashboard, or any web UI—even when
  they do not name this skill.
---

# Web Design Structure

Apply these standards to every web UI task unless the user explicitly overrides
a specific rule for the current project. The goal is a minimal, modern,
professional interface that feels **three-dimensional, calm, and alive** rather
than flat, cluttered, or sharp-edged.

---

## 1. Pre-Build Discovery

- Reuse any idea, audience, and color preferences the user has already shared.
- If no palette is specified, **propose a concrete three-color palette** (with
  hex values and rationale matching the domain) and apply it via CSS custom
  properties before writing components.

---

## 2. Color System (Strict 3-Color Contract)

1. **Exactly three base colors:**
   - Two primary colors (background/surface + foreground/ink/structure).
   - One distinct, high-contrast **"odd" accent color reserved exclusively for
     buttons and primary CTAs**. Do **not** spread the button color into
     backgrounds, body copy, tags, borders, icons, or decorative gradients.
2. **Depth from shades only:** Create hierarchy, hover states, borders, and
   elevation using lighter and darker shades/opacities of the two primary
   colors (and hover/active shades of the button color)—never by introducing
   extra hues.
3. **Forbidden hues:** Never use **red, yellow, or green**—especially for tags,
   badges, chips, pills, or success/warning/error indicators. For statuses or
   form validation, use clear wording, a simple monochrome icon, and palette
   shades.
4. **Contrast first:** Maintain readable text contrast against every surface,
   including glass panels, gradients, and 3D canvases.

---

## 3. Typography

- Use **at most two font families** matched to the domain:
  - One display/heading font.
  - One clean body/UI font.
- Establish a clear size, weight, and line-height hierarchy. Load every font
  family you reference.

---

## 4. Shape, Structure & Spacing

- **Curved corners everywhere:** Apply curves to cards, containers, buttons,
  inputs, images, modals, the top bar, sidebars, bottom bars, and footer panels.
  Avoid sharp `0px` corners.
- **One consistent radius scale:** Define shared tokens (for example: `sm: 12px`,
  `md: 18px`, `lg: 28px`, `xl: 36px`, `pill: 9999px`) and reuse them
  consistently.
- **Minimal & airy:** Generous padding, clear visual grouping, and clean
  alignment.

---

## 5. 3D Depth, Scroll Storytelling & Cursor Motion

- **3D over flat 2D:** Build tangible depth with layered surfaces, soft elevation
  shadows, CSS 3D perspective/transforms, and subject-relevant 3D scenes (e.g.,
  Three.js) where helpful.
- **Scroll-driven story (landing pages & portfolios):** Structure sections as
  consecutive chapters that flow naturally from opening to call-to-action, with
  scroll-linked depth/motion (parallax, reveal choreography, progressive scale
  or translation).
- **Pointer-responsive interactions:** Give cursor movement subtle, responsive
  feedback across the page—3D tilt, lift, shifting specular highlights on cards,
  magnetic/tactile hover states on buttons, and gentle pointer drift on 3D
  elements.
- **Usability & accessibility:**
  - Keep animations smooth (`transform`/`opacity`, GPU-composited).
  - On touch devices, replace cursor tilt with clean scroll or tap transitions.
  - Respect `prefers-reduced-motion: reduce`.
  - Never hide essential information behind hover-only states.

---

## 6. Content Discipline

- **Keep the surface light:** Lead with the clearest, highest-value summary of
  what the product or person does and why it matters.
- **Progressive disclosure:** When rich detail exists (full specs, skill lists,
  case-study bullets, extended history), keep cards scannable and reveal deeper
  content on demand (expandable panels, drawers, or modals).
- **No developer meta-notes in UI chrome:** Never display "Built with React /
  Three.js", library badges, internal API/model notes, or technical build
  commentary as decorative page chrome or footer text. (Keep real user-supplied
  project/resume details accurate inside content sections.)

---

## 7. Footer Requirements

Include a complete, useful footer containing:
- Brand / person name and short plain-language description.
- Main navigation links.
- Contact details (email, phone/location when provided).
- Social links.
- Privacy and Terms links (use clear placeholders if destinations are missing).
- Copyright line.

Use only the user's real details; mark missing items clearly as placeholders
rather than inventing data.

---

## 8. Anti-Patterns to Avoid

- Traffic-light badges/tags (red/yellow/green).
- Invented testimonials or filler metrics.
- Emoji used as UI icons (use clean SVG/line icons).
- Gratuitous decoration unrelated to the subject.
- Sharp rectangular boxes or inconsistent corner radii.
- Overcrowded walls of text on initial load.

---

## 9. Verification Checklist (Run Before Finishing)

- [ ] Strictly 3 base colors (2 primary + 1 button-only accent) with shades only; zero red, yellow, or green.
- [ ] Maximum 2 font families, both actually loaded.
- [ ] Every container, card, button, modal, input, image, navbar, and bar uses the curved radius scale.
- [ ] 3D depth, scroll storytelling, and pointer-responsive interactions work smoothly.
- [ ] Touch fallback and `prefers-reduced-motion` are respected.
- [ ] Copy is concise, scannable, and progressive; no "built with" developer meta-notes.
- [ ] Footer includes brand, description, nav, contact, socials, privacy/terms, and copyright.
- [ ] Production build succeeds with zero errors.
