# Using the tokens as an agent

The tokens live in `tokens/system.css`. The same list is in `tokens/tokens.json`, so you can read it as data instead of parsing CSS. Run `npm run tokens` after you change `system.css`, and `npm run check` (which CI runs) fails if the file is stale.

## Start with DESIGN.md

`DESIGN.md` at the repo root is the visual contract in the open DESIGN.md format: typed tokens in YAML front matter (colors, typography, rounded, spacing, components), a table of every theme, and prose on when and how to use them. The colors, font families, sizes, radii and spacing in it are generated from `tokens/system.css` and checked by `npm run check`; weights, line heights and component sizes are hand-written in `scripts/build-design-md.mjs`. Read it first, then write code against the `var(--ds-*)` variables, not the hex values. After you change `system.css`, run `npm run tokens` then `npm run design-md`. Check the file with `npx @google/design.md lint DESIGN.md`, or export it with `npx @google/design.md export --format css-tailwind DESIGN.md`.

## Rules

1. Use `var(--ds-*)` for color, spacing, radius, type size and fonts. Don't hardcode values.
2. To theme a project, override custom properties on `:root` or set `data-theme` on the root element. Don't edit component CSS.
3. To recolor, change the `-rgb` channel tokens (`--ds-accent-rgb`, `--ds-bg-rgb` and so on). The `--ds-color-*` tokens are built from them, so one change flows everywhere. The exception is `--ds-color-accent-ink` (text on solid accent buttons): it is a fixed value, so set it too when you change the accent.
4. If a token you need is missing, add it to `system.css` first, regenerate the manifest, then use it.
5. Respect `prefers-reduced-motion`. `system.css` already shortens animations and shows `data-reveal` content, so don't fight it.

## Reading the manifest

Each entry in `tokens.json` has a `name`, a `value` and a `group` (color, color-channel, font, type-size, radius, space, layout, shadow, motion, scene). `themes` lists the overrides for each named theme (aigent, ember, cobalt, paper). Graphite is the default and lives in the base tokens.

## Theming example

```css
:root {
  --ds-accent-rgb: 80 140 255;
  --ds-radius-md: 12px;
}
```

## Credit

The DESIGN.md format comes from [google-labs-code/design.md](https://github.com/google-labs-code/design.md) and the collection in [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (MIT, with the format spec from google-labs-code/design.md under Apache-2.0). Our generator and text are our own.

Putting a machine-readable manifest next to the human docs, and writing down short "how to use this" rules for agents, is a pattern we liked in [meta/astryx](https://github.com/meta/astryx) (MIT). We wrote our own generator and text. No Astryx code or docs were copied.
