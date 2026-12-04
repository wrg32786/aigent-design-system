---
version: alpha
name: Aigent Design System
description: >-
  Neutral-core design tokens with an included Aigent preset. Color roles come from six channel tokens
  (--ds-*-rgb), so one change recolors everything. Display type is a condensed grotesk, body is a
  readable workhorse sans, mono is only for status and instrumentation. Default theme is graphite
  (matte near-black with a coral accent); aigent, ember, cobalt and paper are named alternates.
  Colors, font families, sizes, radii and spacing are generated from tokens/system.css; weights, line heights and
  component sizes are written by hand in scripts/build-design-md.mjs. Use the CSS variables (var(--ds-*)) in code.
colors:
  canvas: "#0d0e0d"
  surface: "#1b1c19"
  surface-raised: "#272823"
  text: "#f0ede3"
  text-muted: "#b0afa7"
  text-soft: "#7a7974"
  primary: "#dc6948"
  on-primary: "#160b08"
  secondary: "#6fa697"
  rule: "#f0ede329"
  rule-strong: "#f0ede34d"
  rule-accent: "#dc694880"
typography:
  display:
    fontFamily: "Archivo Narrow"
    fontSize: 121.6px
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: -0.02em
  lead:
    fontFamily: "Public Sans"
    fontSize: 21.12px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0em
  body:
    fontFamily: "Public Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  body-medium:
    fontFamily: "Public Sans"
    fontSize: 16px
    fontWeight: 560
    lineHeight: 1.6
    letterSpacing: 0em
  body-sm:
    fontFamily: "Public Sans"
    fontSize: 13.76px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  button:
    fontFamily: "Public Sans"
    fontSize: 15.04px
    fontWeight: 700
    lineHeight: 1
    letterSpacing: 0em
  label-mono:
    fontFamily: "Martian Mono"
    fontSize: 11.52px
    fontWeight: 650
    lineHeight: 1.35
    letterSpacing: 0.12em
rounded:
  xs: 3px
  sm: 6px
  control: 7px
  md: 10px
  lg: 16px
  full: 999px
spacing:
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 80px
  container: 1180px
components:
  button:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    height: "48px"
    padding: "0 24px"
  button-solid:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    height: "48px"
    padding: "0 24px"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.text-muted}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    height: "48px"
    padding: "0 24px"
  panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
  panel-raised:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
  eyebrow:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.primary}"
    typography: "{typography.label-mono}"
  divider:
    backgroundColor: "{colors.rule}"
    height: "1px"
  divider-strong:
    backgroundColor: "{colors.rule-strong}"
    height: "1px"
  divider-accent:
    backgroundColor: "{colors.rule-accent}"
    height: "1px"
  rule-row:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.text-muted}"
    typography: "{typography.body-medium}"
    padding: "22px 0"
---

# Aigent Design System

This file is the visual contract for the Aigent design system, written for coding agents. The block at the top is machine-readable (typed tokens). Colors, font families, sizes, radii and spacing are generated from `tokens/system.css`; weights, line heights and component sizes are written by hand in `scripts/build-design-md.mjs`, so a change to those in the CSS needs a matching edit there. The sections below say how to use them. Product truth lives in `PRODUCT.md`. If your project already has its own `DESIGN.md`, brand docs or rendered visual authority, that wins over this file; this one never replaces it.

To build a page from this file: read the tokens, write CSS that uses `var(--ds-*)` instead of the hex values, and pick the theme with `data-theme` on the root element. Hex values below exist so you can reason about contrast and look. Do not paste them into code. Load the tokens and fonts first: put `class="ds-shell"` on `<body>` (that sets the page font and text color), link `tokens/system.css`, and load the font stylesheet the way `templates/modular-scroll-starter/index.html` does, including the 700 weight of Public Sans that buttons use. The root `index.html` is a shorter demo and does not load that weight. Without those, no `var(--ds-*)` will resolve.

## Overview

The system has two layers. The neutral core is a set of semantic roles (canvas, surface, text, primary, secondary), a few type roles, restrained spacing and radius scales, and small accessible primitives (`.ds-button`, `.ds-panel`, `.ds-eyebrow`, `.ds-rule-list`). It demonstrates craft without becoming a house style. The Aigent preset (`data-theme="aigent"`) is an included theme with a specific identity: an editorial command center at night, mixing a late-night operations room, an independent technology publication, and a cinematic control deck.

The default theme is graphite: a matte, near-black, slightly green ground with warm cream text and one coral accent. It should feel calm, precise and a little cinematic, never glossy or playful.

Pick the surface mode before styling: Persuade (visitor decides), Operate (visitor completes a task), Read (visitor understands material) or Experience (the artifact leads). Operate surfaces use one type family, fixed type roles and quick, quiet motion. Persuade and Experience surfaces may use a more expressive display voice when the world earns it.

## Colors

Colors are roles, not brand names. Six channel tokens drive everything (`--ds-bg-rgb`, `--ds-surface-rgb`, `--ds-surface-2-rgb`, `--ds-text-rgb`, `--ds-accent-rgb`, plus `--ds-accent-2-rgb`). Each is three numbers separated by spaces, such as `220 105 72`. To recolor a project, change the channels, then set `--ds-color-accent-ink` so text on a solid accent stays readable.

- **canvas** is the page ground. Never flat `#000`; it is always slightly tinted.
- **surface** is the panel color. **surface-raised** is a step up for stacked layers; a raised panel (`data-material="raised"`) keeps the normal surface color and adds a shadow, it does not fill with surface-raised.
- **text** is the main reading color. **text-muted** (72% of text) is for secondary copy. **text-soft** (48%) is for disabled states and decoration only. On graphite it measures 4.43:1 against canvas, just under WCAG AA, so never use it for text a visitor must read.
- **primary** is the single accent: calls to action, active state, focus rings, eyebrows. **on-primary** is the text color to put on a solid primary fill.
- **secondary** is a counterpoint used sparingly as an editorial second voice. It never competes with primary on the same control.
- **rule**, **rule-strong** and **rule-accent** are hairlines (text at 16% and 30%, accent at 50%). Use rules and spacing before reaching for another box.

Glow belongs to emitted light or active instrumentation. Do not use it as decoration.

### Themes

Every theme overrides the same channel tokens, so components never change. Only `data-theme` changes.

<!-- design-md:themes:start (generated by scripts/build-design-md.mjs) -->
| Theme | Mode | canvas | surface | text | primary | secondary | on-primary |
|---|---|---|---|---|---|---|---|
| graphite (default) | dark | `#0d0e0d` | `#1b1c19` | `#f0ede3` | `#dc6948` | `#6fa697` | `#160b08` |
| aigent | dark | `#030807` | `#081411` | `#f5f2ea` | `#65f4df` | `#f0b04d` | `#04100e` |
| ember | dark | `#130a07` | `#2b150e` | `#fff3e2` | `#ff7745` | `#f4cb74` | `#1c0803` |
| cobalt | dark | `#060c1c` | `#101d3a` | `#edf3ff` | `#59a1ff` | `#b5ed63` | `#050d1e` |
| paper | light | `#f2eee4` | `#fcf9f0` | `#1e1f1f` | `#a7353d` | `#1f6267` | `#ffffff` |
<!-- design-md:themes:end -->

The Aigent preset ties cyan (primary) to a green-black ground with amber as the counterpoint. Do not use the Aigent preset as the default for an unrelated product; use graphite or a theme you define from the project's own brand.

## Typography

Three families, three jobs:

- **Display** (`--ds-font-display`, Archivo Narrow with Arial Narrow fallback): a condensed grotesk for identity and scale. Used for the hero, chapter openers and large numbers.
- **Body** (`--ds-font-body`, Public Sans): a readable workhorse for everything else. `body-sm` is `--ds-size-sm`. `body-medium` (weight 560) is the rule-row text style.
- **Mono** (`--ds-font-mono`, Martian Mono): status, measurements, labels, code and instrumentation only. Uppercase with 0.12em tracking (`label-mono`, which is `--ds-size-xs`, used by `.ds-eyebrow`).

Rules an agent should follow:

- Use the fewest roles that make the hierarchy unmistakable: display, body, lead, label. A new surface rarely needs more.
- `display` is fluid in CSS (`--ds-size-title` is `clamp(3.2rem, 8vw, 7.6rem)`); the token above records the maximum. Use the CSS variable, not the pixel value.
- Keep tracking no tighter than `-0.04em`. Keep prose to 45 to 75 characters per line (`--ds-reading-measure` is 70ch).
- Serif contrast is a deliberate choice, never an automatic premium move.
- Stress-test long headings, 200% zoom, narrow containers, missing weights and fallback fonts before calling type done.

## Layout

- Content width is `--ds-container` (1180px) and never wider than the window minus 44px in total, so each side keeps 22px of margin; under 720px it is the window minus 32px, 16px a side (`.ds-container`).
- Spacing is a seven-step scale (`--ds-space-1` to `--ds-space-7`, 8px to 80px). The token names above map in order: xs, sm, md, lg, xl, xxl, section.
- Use proximity and rules before containers. Reach for a card only when content is a set of bounded peers.
- Negative space is structural. One focal point leads each chapter or work region.
- The first viewport is the identity, the offer, the artifact or the task. It is never a generic hero with a stock image.
- Visual order, DOM order and keyboard order must agree.

## Elevation & Depth

Matte surfaces and crisp rules are the base. Depth comes from the surface step (canvas, surface, surface-raised), not from stacked shadows.

- `--ds-shadow-raised` is for `data-material="raised"` panels. A raised panel drops its border; it does not use both a border and a shadow to announce the same elevation.
- `--ds-shadow-accent` is a soft accent glow for hover on interactive controls.
- Glass (`data-material="glass"`, 22px blur) is reserved for controls or content sitting over valuable moving media. Not a default panel style.

## Shapes

Radius is small and consistent: `xs` 3px, `sm` 6px, `control` 7px (buttons), `md` 10px (panels), `lg` 16px, `full` (`--ds-radius-pill`) for pills. Pills are compact controls (the theme picker) or an intentional brand action, not the default container. Do not mix several radii inside one component.

## Motion

Motion acknowledges an action, explains a state or spatial change, directs attention to a meaningful moment, or embodies the chosen world. A generic fade-and-rise is not a motion idea.

- 100 to 150ms for immediate feedback (buttons use 160ms), 150 to 300ms for routine state changes, 300 to 500ms for layout or view transitions, 500 to 900ms only for an authored focal sequence (scroll reveals use 680ms with `cubic-bezier(0.16, 1, 0.3, 1)`; the tokens are `--ds-duration-fast`, `--ds-duration-reveal`, `--ds-ease-out`).
- Exit faster than entrance. No bounce or elastic curves by reflex.
- Animate `transform` and `opacity`. Pause loops that are offscreen or hidden.
- `prefers-reduced-motion` collapses durations and shows `data-reveal` content. Do not fight it; hierarchy and state must survive without motion.

## Components

Use the primitives in `tokens/system.css` before inventing anything. They are styled only from tokens.

- **button** (`.ds-button`): 48px tall, 7px radius, transparent with a strong rule border. Hover lifts 2px and picks up the accent border and glow. `data-variant="solid"` fills with primary and `on-primary` text; on hover the fill becomes the text color and the label becomes canvas-colored. `data-variant="quiet"` is a muted text button with a thin rule border. One solid button per view.
- **panel** (`.ds-panel`): hairline border, 10px radius, surface at 90%, no padding of its own. `data-material="raised"` or `"glass"` change the material.
- **eyebrow / status** (`.ds-eyebrow`, `.ds-status`): primary-colored mono label above a heading or beside a state.
- **rule list** (`.ds-rule-list`, `.ds-rule-row`): label and text on one hairline row. Collapses to one column under 720px. Prefer it to a grid of cards for specs and rules.
- **skip link** and **theme picker** (`.ds-skip-link`, `.ds-theme-picker`): include the skip link on every page. Focus uses a 3px primary outline with 4px offset.

Standard interaction (menus, dialogs, tabs, comboboxes) should come from a mature accessible headless library, restyled into these tokens. Do not combine two libraries' default skins.

Every interactive component needs default, hover, focus-visible, active, disabled, loading, empty, error and success states where they apply. The tokens above describe default and variants; the other states reuse the same tokens.

## Do's and Don'ts

Do

- use `var(--ds-*)` for every color, space, radius, type size and font
- change `data-theme` or the channel tokens to theme; leave component CSS alone
- put one primary action in each view
- keep body text at `text` or `text-muted` on `canvas` or `surface` (both pass WCAG AA)
- run `npm run taste -- <page>` and `npm run resolve -- --url <url>` before calling a page done, and look at the rendered result

Don't

- hardcode hex values, pixel radii or font names from this file
- use `text-soft` for reading text
- use the Aigent preset as the default for an unrelated brand, or copy its copy, logos or section order
- add a fourth surface tone, a third accent, or a gradient to make something feel premium
- put a border and a shadow on the same surface
- stack cards inside cards, or wrap everything in pills
- animate on page load just to have motion

## Responsive behavior

The system has one structural breakpoint at 720px: side margins tighten to 16px, buttons keep a 48px hit area, and rule rows collapse to a single column. Past that, layouts should change structure, not just shrink. Check 360px, 768px, 1280px and 200% text zoom. Touch targets stay at least 44px (the theme buttons are 44px, buttons are 48px).

## Iteration guide

1. Work on one component or one section at a time and say which token it uses.
2. If a token you need is missing, add it to `tokens/system.css` first, run `npm run tokens`, then `npm run design-md`, then use it.
3. Never edit the YAML front matter or the theme table by hand; `npm run design-md` rewrites them and `npm run check` fails if they are stale.
4. When a render looks generic, change composition or type before adding color or effects.
5. Validate the file itself with `npx @google/design.md lint DESIGN.md`.

## Using this file in other tools

The front matter follows the open DESIGN.md format, so other tools can read it directly. For example, `npx @google/design.md export --format css-tailwind DESIGN.md` emits Tailwind v4 theme CSS and `--format dtcg` emits W3C design tokens. In this repo, `tokens/tokens.json` and `docs/agent-usage.md` remain the richer source for CSS variables and theme overrides.

## Agent prompt guide

Quick reference, generated from the tokens. Use the CSS variable in code; the value is here so you can judge contrast and look.

<!-- design-md:roles:start (generated by scripts/build-design-md.mjs) -->
| Role | CSS variable | Graphite value | Use |
|---|---|---|---|
| canvas | `var(--ds-color-bg)` | `#0d0e0d` | page ground |
| surface | `var(--ds-color-surface)` | `#1b1c19` | panels |
| surface-raised | `var(--ds-color-surface-2)` | `#272823` | a step up for stacked layers (raised panels keep the normal surface color and add a shadow) |
| text | `var(--ds-color-text)` | `#f0ede3` | main reading text |
| text-muted | `var(--ds-color-muted)` | `#b0afa7` | secondary copy |
| text-soft | `var(--ds-color-soft)` | `#7a7974` | disabled and decoration only |
| primary | `var(--ds-color-accent)` | `#dc6948` | the one accent: actions, active state, focus, eyebrows |
| on-primary | `var(--ds-color-accent-ink)` | `#160b08` | text on a solid primary fill |
| secondary | `var(--ds-color-accent-2)` | `#6fa697` | rare counterpoint |
| rule | `var(--ds-color-rule)` | `#f0ede329` | hairlines |
| rule-strong | `var(--ds-color-rule-strong)` | `#f0ede34d` | stronger dividers and button borders |
| rule-accent | `var(--ds-color-rule-accent)` | `#dc694880` | accent hairlines and focus tint |
<!-- design-md:roles:end -->

Ready-to-use prompts. Paste one, then add the page or component you want.

- "Build this with the Aigent design system. Read DESIGN.md first. Use only `var(--ds-*)` tokens and the `.ds-*` primitives from `tokens/system.css`, set `data-theme` on the root, and keep one solid primary button per view."
- "Restyle this page to the paper theme. Change only `data-theme`; do not edit component CSS. Check that body text stays readable and that on-primary text sits on primary buttons."
- "Make a new theme called `<name>` from this brand color `<rgb>`. Override the six `-rgb` channel tokens (three numbers separated by spaces, such as `220 105 72`) and `--ds-color-accent-ink` in a `[data-theme]` block, add it to `tokens/system.css`, then run `npm run tokens` and `npm run design-md`."
- "Review this page against DESIGN.md. List every hardcoded color, radius, space or font, every extra accent, and every border plus shadow on one surface, then fix them with tokens."

## Direction and process

The sections below are the Aigent design-intelligence rules that sit behind the tokens: how to choose a direction before styling, how to use references without copying them, how to treat media and motion, and the quality floor a page must clear. This file records durable visual, media, interaction, design-intelligence, and inspiration-synthesis decisions. Product truth lives in `PRODUCT.md`. Route-specific exceptions belong with the page or interface.

### 1. Two visual layers

#### Neutral core

The public `ds-*` API provides semantic roles, not a finished identity:

- color roles rather than brand names
- display, body, accent, and data type roles
- restrained surface, rule, spacing, radius, and motion tokens
- small accessible primitives
- native motion modules that publish scroll and viewport state

The neutral starter demonstrates craft without becoming a second house style.

#### The Aigent preset

The Aigent identity remains an included theme and compatibility layer. It is an established world, not the default answer for outside projects.

### 2. The Aigent visual world

**Creative north star:** an editorial command center at night.

It combines a late-night operations room, an independent technology publication, and a cinematic control deck.

#### Color

- Green-black ground, never flat neutral black.
- Warm cream text.
- Cyan signals active state, direction, proof, and system status.
- Amber adds warmth, caution, or editorial counterpoint.
- Glow belongs to emitted light or active instrumentation.

#### Typography

- Condensed or tightly composed grotesk display type carries identity and scale.
- Body uses a readable workhorse sans.
- Mono is reserved for status, measurements, labels, code, and instrumentation.
- Serif contrast is deliberate, never an automatic premium move.
- Tracking does not go tighter than `-0.04em`.

#### Composition

- The first viewport is the identity, offer, artifact, or task.
- One focal point leads each chapter or work region.
- Fixed instrumentation may persist when it communicates progress or state.
- Numbered chapters are allowed when sequence carries meaning.
- Utility surfaces use rules, lists, and direct labels before cards.
- Negative space is structural.

#### Material

- Matte dark surfaces and crisp rules are the base.
- Glass is reserved for controls or content over valuable moving media.
- Border and shadow do not both announce the same elevation.
- Pills are compact controls or intentional brand actions, not the default container.

#### Motion

- One continuous authored idea carries a marketing or experience surface.
- On `theaigent.xyz`, the idea is descent through a cinematic system.
- On `tools.theaigent.xyz`, motion supports orientation and access.
- Product UI uses fast motion for state and continuity, not page-load theater.
- Reduced motion preserves hierarchy, state, and access.

### 3. Design intelligence before layout code

A new surface begins with a product brief and an inspectable plan.

The planner must resolve:

- visitor mode
- primary reading or task path
- grouping and density
- layout grammar
- type roles and stress tests
- focal motion and supporting motion
- media route
- runtime
- compatible component sources
- mobile behavior
- anti-patterns
- production deliverables
- verification

The recommended direction is not the only option. Every plan also includes a seeded exploration and a conventional fallback. Product truth and user authority can override the plan.

#### Layout assessment

Before moving boxes, identify:

- primary and secondary elements under a squint test
- meaningful groups and separation
- tight and generous spacing rhythm
- topology appropriate to content and task
- density appropriate to frequency and complexity
- narrow, intermediate, wide, zoomed, localized, empty, and overflow behavior
- agreement between visual, DOM, keyboard, and assistive-technology order

Use proximity before another container. Use cards only when the content is truly a set of bounded peers.

#### Typography assessment

Typography is a role system:

- display
- heading
- body
- label
- metadata
- data or code

Use the fewest families and roles that make hierarchy unmistakable. Keep prose near 45–75 characters. Stress-test long headings, localization, 200% zoom, narrow containers, missing weights, and fallback metrics.

Operate surfaces usually prefer one stable family and a fixed scale. Persuade and Experience surfaces may use a more expressive display voice when the world earns it.

### 4. Inspiration before synthesis

A reference is evidence, not an implementation specification.

#### Capture

Prefer a live URL when it is public and authorized because it can reveal:

- DOM and reading order
- layout geometry
- computed visual roles
- fixed and sticky regions
- responsive changes
- interaction states
- media and runtime hints
- animation timing and keyframes
- loading, network, and browser errors

A screenshot cannot prove hidden states, breakpoints, exact fonts, DOM order, accessibility, or animation timing. A motion clip cannot prove interaction semantics, responsive behavior, or source implementation. Record confidence by dimension instead of filling gaps with invented certainty.

Store local captures under `.aigent/inspiration`. Do not commit third-party screenshots, authenticated pages, private records, extracted source copy, or downloaded source packages.

#### Normalize

Every reference becomes Design DNA across six dimensions:

```text
structure
typography
material
motion
interaction
media
```

Keep deterministic measurements separate from interpretation. Preserve source identity, capture date, evidence paths, confidence, and a copy fingerprint rather than copied content.

#### Synthesize

Whole-surface work uses at least three references. No source controls more than two dimensions.

Every reference-matrix assignment records:

- source
- extracted principle
- target-product reason
- required transformation
- excluded source expression
- mapped Aigent patterns
- mobile and reduced-motion implications

The result must replace:

- source copy and claims
- photographs, video, 3D assets, audio, icons, logos, and marks
- exact section order
- exact typography pairing and scale
- exact animation timing, keyframes, camera path, and transition sequence
- source HTML, CSS, JavaScript, shaders, and private implementation

The target must make sense without knowing the references.

#### Influence ledger

Every reference-driven project records:

- which source influenced each dimension
- which source elements were explicitly excluded
- transformations planned and implemented
- original asset and copy ownership
- audit status

The ledger is a design and governance record, not a claim of legal clearance.

#### Originality review

After implementation, compare target Design DNA against every reference. Review:

- source dominance
- copy overlap
- structural similarity
- palette and typography convergence
- repeated animation logic
- reused source assets or marks
- whether each required transformation was actually implemented
- whether mobile and reduced motion are original and product-appropriate

Similarity scores are review heuristics, not legal conclusions. Rights-sensitive work still requires appropriate human and legal review.

### 5. Media is part of the direction

A cinematic page needs one dominant asset system, not a collection of effects.

Define:

- medium
- subject
- physical material
- camera
- focal point
- motion
- text-safe region
- start and end state
- loop, scrub, interaction, or still behavior
- desktop and mobile composition
- reduced-motion state
- loading and failure state

#### Medium ladder

Use the lightest route that carries the idea:

1. still
2. CSS motion
3. encoded video
4. frame sequence
5. model-viewer
6. Spline
7. Three.js
8. custom renderer

Offline Blender or Remotion rendering is often preferable to live 3D when the camera is fixed and art direction matters more than manipulation.

#### Asset coherence

A page usually needs one environment, camera language, material family, grade, and transition logic. Random stock clips, floating objects, and unrelated overlays destroy the world.

### 6. Surface modes

- **Persuade** — the visitor decides and acts.
- **Operate** — the visitor completes a task.
- **Read** — the visitor understands material.
- **Experience** — the artifact or world leads.

A homepage can be Persuade while its dashboard is Operate. A resource directory is Operate + Read. A cinematic sales deck is Persuade + Experience with controlled navigation.

#### Operate rules

- familiar interaction is a feature
- one type family is often right
- fixed type roles beat fluid marketing scale
- complete hover, focus, active, disabled, loading, empty, error, and success states
- responsive behavior changes structure rather than merely shrinking it
- 120–250ms routine transitions
- no decorative page-load sequence
- overlays must escape clipping containers

### 7. Component-source discipline

Use mature accessible primitives for standard interaction before inventing replacements.

- choose one visible component language
- prefer headless behavior for interfaces
- install only what the task needs
- restyle external components into the project's type, spacing, surface, icon, and state system
- do not combine multiple libraries' default skins
- record the source and current license
- do not vendor restricted code through the Aigent registry

The product-specific value comes from composition, content, media, interaction, and finish—not another custom button implementation.

### 8. Motion thesis

Before implementation, state:

- focal moment
- continuity relationships
- feedback states
- performance budget

Motion must acknowledge action, explain state or spatial relationship, direct attention at a meaningful moment, or embody the chosen world. A generic fade-and-rise is not a motion thesis.

Typical timing:

- 100–150ms immediate feedback
- 150–300ms routine state change
- 300–500ms layout or view transition
- 500–900ms authored focal sequence

Exit faster than entrance. Avoid bounce and elastic curves by reflex. Pause nonessential loops offscreen and hidden.

### 9. Direction before styling

Before building:

1. Who is here and what success means.
2. What the surface must prove.
3. Which mode owns it.
4. Which physical or cultural scene shapes the world.
5. The category default and anti-references.
6. Which references inform each dimension.
7. What must be transformed and excluded.
8. Palette strategy and type character.
9. Dominant composition.
10. Primary asset system.
11. One signature interaction.
12. Component-source strategy.
13. Mobile and reduced-motion plan.

Use `docs/project-context.md`, Design Forensics, the reference matrix, and the design planner.

### 10. Production quality floor

A result is not ready until:

- the first viewport is clear within seconds
- body contrast reaches WCAG AA
- hierarchy and measure are deliberate
- related items group tightly and chapters separate generously
- motion has one primary idea
- focus, loading, error, empty, and disabled states exist where needed
- real copy works at desktop and mobile widths
- media loading follows use
- video has poster and failure states
- 3D has loading, fallback, bounded pixel ratio, and offscreen pause
- external components feel native to one visual world
- every public asset has a manifest
- rights and attribution are resolved
- inspiration influence and transformations are recorded
- source dominance and copy overlap are reviewed
- no private records, captures, or credentials are public
- the page could not be relabeled for an unrelated product
- the result does not depend on recognizing its references
- browser smoke and visual capture complete
- the Resolve gate passes and its top-ranked findings are cleared or explicitly reviewed
- every required original and annotated capture has a structured Vision review
- no open P0/P1 visual finding remains

Mechanical checks are a floor. Human review decides product clarity, specificity, composition, typography, motion/media, originality, and final coherence.

### 11. Resolve before completion

The final loop is:

```text
render → detect → rank → repair → rerender → review
```

Resolve must read product truth, visual authority, and the current inspiration plan before ranking changes. It checks desktop, tablet, mobile, 200% text sizing, reduced motion, runtime failures, focus, hit areas, contrast, overflow, clipping, fixed chrome, and media stability.

Repair one coherent root-cause group at a time. Fix shared primitives before instances. Do not flatten a distinctive composition, remove meaningful motion, hide overflow, or change the visual world merely to silence a detector.

Mechanical passage requires the configured score, error, and warning limits. Completion still requires explicit review of product clarity, specificity, composition, typography, motion/media, originality, and finish.

### 12. See the rendered result

Aigent Vision must open both original and annotated desktop, tablet, mobile, and reduced-motion captures. The numbered overlay is evidence, not decoration: every visual finding should point to `E###` elements when the issue has an identifiable rendered owner.

Review product clarity, hierarchy, composition, typography, color/material, motion/media, interaction, product specificity, originality, responsive quality, trust/usability, and finish. Do not replace this with a hidden taste score or infer it from DOM metrics.

A valid finding states the visible relationship, evidence, priority, repair, confidence, and preservation contract. Merge mechanical and visual findings, then repair the highest shared cause. Completion requires no open P0/P1 visual finding and a final verdict of `pass` or `pass-with-notes`.

### 13. Reuse

Extract only after the same intent appears in multiple real surfaces. Reuse existing tokens, modules, patterns, registry items, recipes, and skills before adding another layer. Keep inspiration evidence local unless the source and redistribution rights are explicitly clear.
