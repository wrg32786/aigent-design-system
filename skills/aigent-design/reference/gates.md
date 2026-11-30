# Gates

Load before final review of a substantial page. `craft-floor.md` is the short must-pass list; this file adds review tiers, a pre-build critique, a wider set of concrete generated-design tells, and two fresh-context reviews.

Adapted from `nutlope/hallmark` (MIT), with copy and layout tells from `leonxlnx/taste-skill` (MIT). See `../NOTICE.md`.

## 1. Tiers

Not every rule binds the same way. Classify each finding:

- **Floor**: correctness, access, honesty. Never waived. Ship nothing with an open Floor finding.
- **Reflex**: a default a model falls into. Fix it, or waive it on the record with evidence specific to this page.
- **Finish**: craft detail invisible at arm's length. Answer it; it never blocks.

A waiver has three parts: the rule, the evidence that the exception holds, and a reason that names something on this page. Boilerplate reasons do not count. The same rule waived on three builds in a row is a house style and belongs in `DESIGN.md` or `.aigent/design-direction.md`, not in waivers.

Product truth and an approved direction still outrank this file. A Reflex rule the brand deliberately breaks is a waiver, not a defect.

## 2. Pre-build critique

Before the build sweep, score the planned page 1 to 5 on six axes. Anything under 3 is revised first.

| Axis | 3 | 5 |
| --- | --- | --- |
| Philosophy | has a tone | has an argument a reader could disagree with |
| Hierarchy | needs a second look | survives the squint test |
| Execution | two or three loose details | would pass the gates first time |
| Specificity | fits the category | could belong to no other product |
| Restraint | keeps one decoration too many | lost something you liked |
| Variety | differs from recent builds on three of six structural axes | shares almost nothing with them |

Name the weakest axis and the fix taken. Never invent a weakness to fill the field, and straight fives should name what was cut to earn them.

**Mirror test**: would a neighbouring prompt in the same category get this exact combination of structure, hero, nav, and close? If yes, change one decision and say which.

## 3. Floor tells

- colour and font literals scattered past the token block; every colour and family goes through a token, including colours in canvas and SVG drawing script and in SVG `stroke` and `fill` attributes, which CSS linters do not read. Drawing script reads its colours from the custom properties.
- a component custom property with a name a system token can shadow. A gauge read its fill from `--g` and inherited a grid's `--g: 24px` gap. `scaleX(24px)` is invalid, so `transform` fell back to `none`, and a score of zero painted a full bar. Prefix component properties with their component (`--gauge-fill`). The same name hides a value on the way down too: a media rule set `--sw` on a block for the picture inside to size by, the picture's base rule already declared its own `--sw`, and the picture kept that, so the override did nothing and nothing reported it. Give a value a parent hands down a name no descendant declares.
- a custom property that points at another (`--accent: var(--color-accent)` on `:root`) read inside a subtree that overrides only the inner one. It is resolved where it is declared, so the subtree keeps the root's colour: lit words on one light panel read 2.94:1 until the panel set `--accent` as well (5.19:1). Read the computed colour of every text on a panel that changes the ground.
- fluid and component tokens left unregistered. Register them with `@property`: a `syntax`, an absolute `initial-value` such as `0px` (a `clamp()` there invalidates the whole rule, silently), and `inherits: false` only for a value the component sets on itself. A registered token falls back to a known value instead of an inherited one, and checkers read a computed length instead of a raw `clamp()` string. Compare computed styles before and after registering; nothing on the page should change.
- a declaration that mixes `var()` with other values and computes to nothing. The browser checks such a declaration only when it computes, so one missing space (`0color-mix(...)`) silently reset the whole property to its default. Read the computed value of each one.
- `transition: all`, or animating `width`, `height`, `top`, `left`
- hero sized in `vh` instead of `svh` or `dvh`
- horizontal scroll at any width from 320 to 1920; use `overflow-x: clip` on `html` and `body`, never `100vw` widths. The clip hides overflow without fixing it, so also measure each text block's right edge against the viewport: behind a clean scroll width, one footer line lost its last word and a half at 320.
- image-bearing grid tracks on bare `1fr`; use `minmax(0, 1fr)`, and give display heads `overflow-wrap: break-word; min-width: 0`
- at 1920 the container is uncapped or grids gain columns; cap and centre, let gutters grow
- the hero's headline, one support line, primary action, and focal visual are not all visible at 1280 x 800
- two `position: sticky; top: 0` elements fighting under the nav
- content hidden at rest that depends on JavaScript to appear; hide only under a `.js` class or animate from visible
- a focus ring that fades in; focus is instant and at least 3:1 against what it is drawn on, on every ground it can land on (one ring measured 1.14:1 on a dark closing band). A focused control never lands under a fixed header: give the root a `scroll-padding-top` of the header's height plus a margin, and walk the page with Shift+Tab as well as Tab.
- tooltip focus delay equal to hover delay; focus shows immediately
- auto-rotating content with no pause on hover and focus, or moving past 5 seconds with no pause control
- autoplay video without `muted`; `loading="lazy"` on the largest contentful element
- an input whose border width shifts between states, a focus ring built from `border`, or disabled shown by opacity alone
- a button label or primary nav link that wraps at any width
- a decorative `svg` or `canvas` with neither `aria-hidden` nor a label
- an emoji standing in for an icon
- a hand-drawn browser bar or OS window frame around fake content
- the fake send: a form that prints "Sent" or "You're on the list" with no request behind it
- invented metrics, testimonials, logo walls, or case-study counts

## 4. Reflex tells

Layout and chrome:

- the AI template: hero, three features, call to action, four-column footer
- the default nav (wordmark left, links, button right, hairline under) and footer (link columns, social row, copyright) used without being decided
- every section separated the same way with the same gap
- section heads crowded nearer what precedes them than what they head
- a thin section: a narrow column with nothing that has mass beside it
- a dead band of empty space between the hero's content and the fold
- more than about 80 words in any one screen at 1440, or a hero with more than two text blocks before its actions
- the stock anatomy: hero beside a picture, a figure row, three steps, a split, a showcase, an email band, in the same order as every other site. Compare against what real sites in the category are built around (the menu, the lineup, the issues, the record).

Type:

- one italic or accent-coloured word inside an otherwise plain heading
- uppercase display heads that can wrap with line-height under 1.0
- monospace as costume on labels, captions, and meta rows when the content is not code or measurement
- running prose wider than about 75 characters
- more than three font families

Colour and surface:

- framework default palettes (indigo-500, violet-600, slate-900) used as the brand
- zero-chroma greys on a page that has an anchor hue
- an accent covering more than a small share of any viewport without a declared reason
- aurora blobs, blurred orbs, chromatic halos, or zero-offset coloured glow behind text
- the named look on an unthemed build: cream paper, high-contrast serif display, terracotta accent

Chrome and copy:

- template punctuation: meta strings joined with middle dots, arrows glued to link text, decorative status dots
- tracked small caps or all-caps labels above headings
- decoration text: scroll cues, `01 / 06` counters, version pills in the hero, rotated vertical text
- the echo: one fact printed in four or more sections, or a section's last line restating its heading
- more than five empty media slots on a page; set the set in type instead
- a drawn illustration or an empty coloured box where a photograph or the real product should be (a brief that rules out photographs earns a drawn subject of the real object; see `media.md`, A drawn subject when photographs are ruled out)
- a built mock of a product that already exists; capture the real screens instead

Motion:

- the same hover lift on every card, or more than one hover effect on an element
- bounce or overshoot easing on UI state
- more than one scroll-linked pattern on a page (see `scroll.md`)
- parallax or scroll motion on body text

## 5. Fresh-context reviews

The thread that built a page is its weakest reviewer. When a subagent or second reviewer is available, run two reviews with no inherited transcript. Pass only the listed inputs; do not explain intent.

**Hero review**, after the first screen is built and before sections below it exist. Inputs: desktop and mobile first-screen captures, the approved direction's one-line idea, the material inventory (what is real, what is a stand-in, what is absent). Questions:

- Does the headline say something only this product could say, in about seven words?
- Is the real material (the product, the place, the photograph) on this screen and large enough to matter? Remove it mentally: if the screen says the same thing, it is too weak.
- Does anything read as a template: a centred stack, a pill above the headline, a gradient blob, an empty box where a picture should be, two filled buttons side by side?
- Is the content placed deliberately in its screen, or does it stop early over empty space?

First line of the answer: `ship` or `fix`, then at most five findings, worst first.

**Finish review**, after Resolve has produced captures. Inputs: the Resolve captures at each viewport, the page source, the approved direction, the hero review's findings and how each was settled. Process: scroll the full-page desktop capture one screen at a time first. A screen with nothing big enough to be its reason outranks every detail finding. Then read every heading and name any that would pass unchanged on a competitor's page.

First line: `recapture` (a capture is missing, blank, or wrong; list what and stop), `rebuild` (the first screen fails the direction wholesale), `fix`, or `ship`. Then at most eight findings, ranked by cost to the page. Close with one line naming what must not be diluted while fixing. On a redesign, add: what did the old page do better?

After fixing, recapture the same views and score each finding yourself as resolved, partial, or unresolved. Record the outcome in the Vision review. When no second reviewer exists, re-read the captures cold against these prompts and say the review was in-thread.

A reviewer's `ship` clears that review and nothing more. Until the owner has looked at the page, report it as "reviewer passed"; only the owner's own look approves it.

### Checks to include in a browser pass

Each of these was missing from a round that reported a pass, and a later round caught the defect.

- **Click with a pointer.** Keyboard activation proves the link works. A pointer click proves a mouse can reach it. Use a click that fails when another element intercepts it, or ask the browser which element sits at the centre of each nav link; an invisible overlay that takes pointer events returns itself.
- **Opacity 0 still takes clicks and focus.** A transparent caption list over the hero copy blocked its main button, and Tab landed on five invisible colour buttons. Give hidden and decorative layers `pointer-events: none`, make faded controls, rotated-away faces, and the page behind a full-screen overlay `inert`, and switch a panel's `visibility` at once, not through a transition, before it takes focus, or `focus()` fails. Text works the other way: keep every step of a scroll story in the accessibility tree at every position (hide steps with opacity only), keep an animated counter `aria-hidden` beside its true figure, and give split text one intact copy for assistive tech.
- **State classes are global.** A bare `.done` written for one component also styled another that used the same class name, and turned a 2px loading bar into a 30px band. Scope a state class to its component.
- **Test between and beyond the breakpoints.** Run the widths just under each breakpoint in landscape, a phone held sideways, and 1680 and 2560 after any gutter change. Layouts tend to break in the band the grid was not designed for. Run short windows too: laptop browser windows lose 100px or more to toolbars (1366 x 650, 1280 x 650, 1536 x 730), phones show their bars (390 x 664, 393 x 659), and turned phones run from 568 x 320 to 932 x 430. A grid of about a hundred window sizes with a pairwise overlap test of text, plates, and controls is cheap, and it catches collisions that only short windows produce. A picture sized to cover runs out of wall under its subject at the extremes, so shoot 2560 x 1080 and 844 x 390 as well: at 2560 x 1080 one readout sat on the window frame in the photograph it was meant to sit below (1.24:1), and at 844 x 390 it crossed the rail under the frame. Rate a finding by the sizes visitors use before calling it an edge case. One defect rated minor on a phone held sideways showed for 48 to 66 percent of a walk on six laptop windows, among them 1366 x 657, the browser viewport of a 1366 x 768 laptop.
- **After a spacing change, rescan every overlay.** Measure the real text extent of each label against the element it must clear, at every width, and compare with the scan from before the change. Rescan when a drawn object gets heavier, too: a 2.2px line over a list's notes could be read through, and a 7px cord with a pin on the same path hid the notes' first letters on phones and tablets (up to 251 pixels of one note at full alpha).
- **Change a rule in every state it has.** A stage's rules live in several states (the live mode, reduced motion, scripting off, each media block), and the static ones can sit far from the rest. Before changing a stage, grep every rule for the element in each state. One headline fix applied under the live class left the reduced-motion headline crossing a blind at 1280 x 800 and 1440 x 900, and the next fix, scoped to wide screens, left it crossing on phones. After guarding a rule, count its matches with `querySelectorAll` and shoot the layouts the guard was not meant to touch against the previous build: `html:not(.wide) .live` matched nothing, because `.live` sat on the root itself (the compound selector is `html:not(.wide).live`), and every upright screen lost its readout position and its scrim for a round.
- **Test cover by geometry, against the ink.** A hit test cannot see a layer with `pointer-events: none`: `elementFromPoint` passes straight through a fixed canvas or cut-out, so a sweep built on it reports nothing. Test the object's own pixels or outline against every text line instead (an alpha map with the transforms inverted per sample, or each clipped piece's box), and take each line's ink from a Range, since an element's box can be far wider than its text. A Range still spans the font's whole ascent and descent, well above the glyphs on a giant figure, so check a near miss against the shot. Over a WebGL canvas, read its alpha under each line with the drawing buffer kept: a canvas without `preserveDrawingBuffer` reads back blank, and that probe can never fail.
- **Break things on purpose.** Stub the observer so it never calls back. Make the main script throw. Load with scripting off, block each data file, web font, and CDN library in turn, and force a WebGL context loss. The page must still show its content and its form each time, every control on screen must work or be hidden, and every readout must describe what is actually showing.
- **Measure every target.** Links and controls outside running text are at least 44px tall, contact links set on their own line, the logo, and script-free fallbacks included; the `font` shorthand resets `line-height` and cut one brand link from 33 to 25px. A check that fails only crowded targets passes a lone small link, so measure each one, and after header controls grow, confirm that the wordmark and the main action still fit at 320.
- **Prove what you report.** Reproduce a defect with raw input against a control run before reporting it: Playwright's `page.click` scrolls its target into view before it clicks, which once made a page seem to jump 390px. After each fix, compare the previous build with the new one at the same sizes, positions, and modes, and require no change outside the fix: on one page, four fixes in a row each caused the next defect.
- **Probe at rest.** A page with `scroll-behavior: smooth` is still travelling when a script reads it straight after `scrollTo`: one probe reported frames in the middle of the screen at a rest position. Scroll with `behavior: 'instant'` in probes, and wait out colour transitions before a screenshot; text coming back from a hidden colour was once shot nearly invisible.
- **See the probe fail on the old build.** Before trusting a pass, run the same probe on the previous build and get the reported number. One contrast probe read 3.63:1 there, the reviewer's own figure, and 5.45:1 on the fix.
- **Know the mode a linter renders in.** A density rule failed on a layout whose spacing existed only with motion on, because a linter that renders the page drew it with motion reduced. Read its screenshots before changing the page.
- **Check a rebuild prompt section by section.** Where a prompt or spec rebuilds the page, read every section of it against the page after each round. One prompt still asked for six stages in a row two rounds after the section became three across and two down. Every rule, count and direction a prompt states is a claim to check again after each change to the motion: a prompt said no more than three things change in any tenth of a screen, and a new travel made it four; "the lamp leans toward the pointer" was the wrong way round, since the lamp moved away; "every other gap (never the last)" put the last gap on the wrong layer for a six-word knot. Measure the move, or read the sign in the code, before writing toward or away. The prompt's opening list names every media path the code hard-codes: a cut-out named only in a script table would have shipped the reference build's picture to anyone who replaced everything the list named.
- **Time a seek to the frame on screen.** The `seeked` event fires before the new picture is drawn: a probe that timed it read 0 ms on a film with one keyframe and on its fix alike. Time from setting `currentTime` to the next `requestVideoFrameCallback`, and check the `mediaTime` it reports against the target.
- **Measure a leaning element by its own box.** `getBoundingClientRect` on a skewed or rotated element returns the box around the leaning shape, so heights and line counts read large: every row of a label leaning 7 degrees counted as two lines. Read `offsetHeight` and `offsetWidth` for the element's own size. A sticky element misleads in a similar way: its rectangle moves while it holds, so take scroll targets from its container.
- **Test find-in-page with a text fragment.** A headless browser has no find bar, but Chromium opens a closed `details` for a text fragment as it does for a find. Load the page with `#:~:text=` and a word from a closed answer, then read `details.open`. With the answer set to `display: none` the question stayed shut; with no height it opened.

## 6. Budget and honesty

Verification is budgeted: one batched inspection, one fix batch, at most one confirming round per review. A fabricated pass is itself generated slop. Report open findings, waivers with reasons, and anything that could not be checked.
