// Keeps the machine-readable front matter of DESIGN.md (and the theme table) in step with
// tokens/tokens.json, so the agent-facing DESIGN.md never drifts from tokens/system.css.
// The format (YAML front matter of typed tokens, then prose sections in a fixed order) is the
// DESIGN.md convention used by google-labs-code/design.md (Apache-2.0) and collected in VoltAgent/awesome-design-md (MIT). We wrote our own generator and text; no code or prose was copied.
// `--check` fails when DESIGN.md is stale. Run `npm run design-md` to rewrite it.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const designFile = path.join(root, "DESIGN.md");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "tokens", "tokens.json"), "utf8"));

const base = Object.fromEntries(manifest.tokens.map((t) => [t.name, t.value]));

const hex = (n) => Math.round(n).toString(16).padStart(2, "0");
const channels = (value) => value.trim().split(/\s+/).map(Number);
const toHex = ([r, g, b]) => `#${hex(r)}${hex(g)}${hex(b)}`;
// Blend a channel color over the canvas so muted/soft text become solid hex colors (needed for contrast).
const mix = (fg, bg, alpha) => toHex(fg.map((c, i) => c * alpha + bg[i] * (1 - alpha)));
const withAlpha = (rgb, alpha) => `${toHex(rgb)}${hex(alpha * 255)}`;
const remToPx = (value) => (/px$/.test(String(value).trim()) ? String(value).trim() : `${Math.round(parseFloat(value) * 16 * 100) / 100}px`);
const clampMax = (value) => /clamp\(.*,\s*([\d.]+(?:rem|px))\s*\)/.exec(value)?.[1] || value;

// Read a --ds-color-* token (hex, rgb(var(--ds-*-rgb) / a), or a var() alias) and return a hex color.
// Alphas come from the token itself, so a CSS change is picked up by --check. Muted and soft text are
// mixed over the canvas so contrast can be judged; hairlines keep their alpha in an 8-digit hex.
const MIX_OVER_CANVAS = new Set(["text-muted", "text-soft"]);
function parseColor(vars, name, seen = new Set()) {
  if (seen.has(name)) throw new Error(`color alias cycle at ${name}`);
  const raw = vars[name];
  if (!raw) throw new Error(`missing token ${name}`);
  const v = String(raw).trim();
  if (v.startsWith("#")) return { hex: v };
  const alias = /^var\((--[\w-]+)\)$/.exec(v);
  if (alias) return parseColor(vars, alias[1], seen.add(name));
  const rgb = /^rgb\(\s*var\((--[\w-]+)\)\s*(?:\/\s*([\d.]+))?\s*\)$/.exec(v);
  if (!rgb) throw new Error(`cannot parse ${name}: ${v}`);
  const channelsOf = channels(vars[rgb[1]]);
  if (channelsOf.length < 3 || channelsOf.some((n) => !Number.isFinite(n))) throw new Error(`${name} points at a bad channel token`);
  return { rgb: channelsOf, alpha: rgb[2] != null ? +rgb[2] : 1 };
}
const COLOR_TOKENS = [
  ["canvas", "--ds-color-bg"],
  ["surface", "--ds-color-surface"],
  ["surface-raised", "--ds-color-surface-2"],
  ["text", "--ds-color-text"],
  ["text-muted", "--ds-color-muted"],
  ["text-soft", "--ds-color-soft"],
  ["primary", "--ds-color-accent"],
  ["on-primary", "--ds-color-accent-ink"],
  ["secondary", "--ds-color-accent-2"],
  ["rule", "--ds-color-rule"],
  ["rule-strong", "--ds-color-rule-strong"],
  ["rule-accent", "--ds-color-rule-accent"]
];
function themeColors(vars) {
  const bg = channels(vars["--ds-bg-rgb"]);
  const out = {};
  for (const [role, token] of COLOR_TOKENS) {
    const parsed = parseColor(vars, token);
    if (parsed.hex) { out[role] = parsed.hex; continue; }
    out[role] = parsed.alpha >= 1 ? toHex(parsed.rgb)
      : MIX_OVER_CANVAS.has(role) ? mix(parsed.rgb, bg, parsed.alpha) : withAlpha(parsed.rgb, parsed.alpha);
  }
  return out;
}

const q = (s) => JSON.stringify(s);
// First family only: tools that export the stack (for example to Tailwind) need one valid font name.
const family = (v) => v.split(",")[0].replace(/["']/g, "").trim();

function frontMatter() {
  const colors = themeColors(base);
  const display = base["--ds-font-display"];
  const body = base["--ds-font-body"];
  const mono = base["--ds-font-mono"];
  const size = (name) => remToPx(clampMax(base[name]));
  const lines = [
    "---",
    "version: alpha",
    "name: Aigent Design System",
    "description: >-",
    "  Neutral-core design tokens with an included Aigent preset. Color roles come from six channel tokens",
    "  (--ds-*-rgb), so one change recolors everything. Display type is a condensed grotesk, body is a",
    "  readable workhorse sans, mono is only for status and instrumentation. Default theme is graphite",
    "  (matte near-black with a coral accent); aigent, ember, cobalt and paper are named alternates.",
    "  Colors, font families, sizes, radii and spacing are generated from tokens/system.css; weights, line heights and",
    "  component sizes are written by hand in scripts/build-design-md.mjs. Use the CSS variables (var(--ds-*)) in code.",
    "colors:",
    ...Object.entries(colors).map(([k, v]) => `  ${k}: ${q(v)}`),
    "typography:",
    ...[
      ["display", display, size("--ds-size-title"), 700, 0.9, "-0.02em"],
      ["lead", body, size("--ds-size-lead"), 400, 1.5, "0em"],
      ["body", body, size("--ds-size-body"), 400, 1.6, "0em"],
      ["body-medium", body, size("--ds-size-body"), 560, 1.6, "0em"],
      ["body-sm", body, size("--ds-size-sm"), 400, 1.55, "0em"],
      ["button", body, "0.94rem", 700, 1, "0em"],
      ["label-mono", mono, size("--ds-size-xs"), 650, 1.35, "0.12em"]
    ].flatMap(([name, fam, fs_, weight, lh, ls]) => [
      `  ${name}:`,
      `    fontFamily: ${q(family(fam))}`,
      `    fontSize: ${/rem$/.test(fs_) ? remToPx(fs_) : fs_}`,
      `    fontWeight: ${weight}`,
      `    lineHeight: ${lh}`,
      `    letterSpacing: ${ls}`
    ]),
    "rounded:",
    `  xs: ${base["--ds-radius-xs"]}`,
    `  sm: ${base["--ds-radius-sm"]}`,
    `  control: ${base["--ds-radius-control"]}`,
    `  md: ${base["--ds-radius-md"]}`,
    `  lg: ${base["--ds-radius-lg"]}`,
    `  full: ${base["--ds-radius-pill"]}`,
    "spacing:",
    ...["1:xs", "2:sm", "3:md", "4:lg", "5:xl", "6:xxl", "7:section"].map((pair) => {
      const [n, name] = pair.split(":");
      return `  ${name}: ${remToPx(base[`--ds-space-${n}`])}`;
    }),
    `  container: ${base["--ds-container"]}`,
    "components:",
    "  button:",
    '    backgroundColor: "transparent"',
    '    textColor: "{colors.text}"',
    '    typography: "{typography.button}"',
    '    rounded: "{rounded.control}"',
    '    height: "48px"',
    '    padding: "0 24px"',
    "  button-solid:",
    '    backgroundColor: "{colors.primary}"',
    '    textColor: "{colors.on-primary}"',
    '    typography: "{typography.button}"',
    '    rounded: "{rounded.control}"',
    '    height: "48px"',
    '    padding: "0 24px"',
    "  button-quiet:",
    '    backgroundColor: "transparent"',
    '    textColor: "{colors.text-muted}"',
    '    typography: "{typography.button}"',
    '    rounded: "{rounded.control}"',
    '    height: "48px"',
    '    padding: "0 24px"',
    "  panel:",
    '    backgroundColor: "{colors.surface}"',
    '    textColor: "{colors.text}"',
    '    typography: "{typography.body}"',
    '    rounded: "{rounded.md}"',
    "  panel-raised:",
    '    backgroundColor: "{colors.surface}"',
    '    textColor: "{colors.text}"',
    '    typography: "{typography.body}"',
    '    rounded: "{rounded.md}"',
    "  eyebrow:",
    '    backgroundColor: "{colors.canvas}"',
    '    textColor: "{colors.primary}"',
    '    typography: "{typography.label-mono}"',
    "  divider:",
    '    backgroundColor: "{colors.rule}"',
    '    height: "1px"',
    "  divider-strong:",
    '    backgroundColor: "{colors.rule-strong}"',
    '    height: "1px"',
    "  divider-accent:",
    '    backgroundColor: "{colors.rule-accent}"',
    '    height: "1px"',
    "  rule-row:",
    '    backgroundColor: "{colors.canvas}"',
    '    textColor: "{colors.text-muted}"',
    '    typography: "{typography.body-medium}"',
    '    padding: "22px 0"',
    "---"
  ];
  return lines.join("\n");
}

function themeTable() {
  const rows = [["graphite (default)", base], ...Object.entries(manifest.themes).map(([name, vars]) => [name, { ...base, ...vars }])];
  const out = [
    "| Theme | Mode | canvas | surface | text | primary | secondary | on-primary |",
    "|---|---|---|---|---|---|---|---|"
  ];
  for (const [name, vars] of rows) {
    const c = themeColors(vars);
    const [r, g, b] = channels(vars["--ds-bg-rgb"]);
    const mode = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.5 ? "light" : "dark";
    out.push(`| ${name} | ${mode} | \`${c.canvas}\` | \`${c.surface}\` | \`${c.text}\` | \`${c.primary}\` | \`${c.secondary}\` | \`${c["on-primary"]}\` |`);
  }
  return out.join("\n");
}

// Each color role, the CSS variable that carries it, and what it is for. Generated so a renamed variable fails the check.
const ROLES = [
  ["canvas", "--ds-color-bg", "page ground"],
  ["surface", "--ds-color-surface", "panels"],
  ["surface-raised", "--ds-color-surface-2", "a step up for stacked layers (raised panels keep the normal surface color and add a shadow)"],
  ["text", "--ds-color-text", "main reading text"],
  ["text-muted", "--ds-color-muted", "secondary copy"],
  ["text-soft", "--ds-color-soft", "disabled and decoration only"],
  ["primary", "--ds-color-accent", "the one accent: actions, active state, focus, eyebrows"],
  ["on-primary", "--ds-color-accent-ink", "text on a solid primary fill"],
  ["secondary", "--ds-color-accent-2", "rare counterpoint"],
  ["rule", "--ds-color-rule", "hairlines"],
  ["rule-strong", "--ds-color-rule-strong", "stronger dividers and button borders"],
  ["rule-accent", "--ds-color-rule-accent", "accent hairlines and focus tint"]
];

function roleTable() {
  const colors = themeColors(base);
  const known = new Set(manifest.tokens.map((t) => t.name));
  const out = ["| Role | CSS variable | Graphite value | Use |", "|---|---|---|---|"];
  for (const [role, variable, use] of ROLES) {
    if (!known.has(variable)) throw new Error(`DESIGN.md role ${role} points at ${variable}, which is not in tokens/tokens.json.`);
    if (!(role in colors)) throw new Error(`DESIGN.md role ${role} has no color.`);
    out.push(`| ${role} | \`var(${variable})\` | \`${colors[role]}\` | ${use} |`);
  }
  return out.join("\n");
}

const BLOCKS = { themes: themeTable, roles: roleTable };

function render(current) {
  let text = current.replace(/\r\n/g, "\n");
  text = text.replace(/^---\n[\s\S]*?\n---/, frontMatter());
  for (const [name, build] of Object.entries(BLOCKS)) {
    const re = new RegExp(`<!-- design-md:${name}:start[^>]*-->[\\s\\S]*?<!-- design-md:${name}:end -->`);
    if (!re.test(text)) throw new Error(`DESIGN.md is missing the ${name} markers.`);
    text = text.replace(re, () => `<!-- design-md:${name}:start (generated by scripts/build-design-md.mjs) -->\n${build()}\n<!-- design-md:${name}:end -->`);
  }
  return text;
}

// Structural checks that mirror the DESIGN.md format rules, so CI catches mistakes without the external linter.
const CANONICAL = ["Overview", "Colors", "Typography", "Layout", "Elevation & Depth", "Shapes", "Motion", "Voice & Content Strategy", "Components", "Do's and Don'ts"];

// Hand-written component sizes and weights must still appear in system.css, or agents will be shown stale values.
const CSS_MARKERS = [
  "min-height: 48px",
  "padding: 0 24px",
  "font: 700 0.94rem/1",
  "font: 560 1rem/1.6",
  "font: 650 var(--ds-size-xs)/1.35",
  "padding: 22px 0",
  "--ds-radius-pill"
];
function cssMarkers(css) {
  return CSS_MARKERS.filter((m) => !css.includes(m)).map((m) => `component value "${m}" is not in tokens/system.css`);
}

function validate(text) {
  const problems = [];
  const fm = /^---\n([\s\S]*?)\n---/.exec(text)?.[1] || "";
  const topKeys = [...fm.matchAll(/^([A-Za-z][\w-]*):/gm)].map((m) => m[1]);
  for (const key of ["version", "name", "colors", "typography", "rounded", "spacing", "components"]) if (!topKeys.includes(key)) problems.push(`front matter is missing "${key}"`);
  const dupKeys = topKeys.filter((k, i) => topKeys.indexOf(k) !== i);
  if (dupKeys.length) problems.push(`duplicate top-level keys: ${dupKeys.join(", ")}`);
  const headings = [];
  let fenced = false;
  for (const line of text.slice(fm.length + 8).split("\n")) {
    if (line.startsWith("```")) fenced = !fenced;
    const m = !fenced && /^## (.+)$/.exec(line);
    if (m) headings.push(m[1].trim());
  }
  const dupHeadings = headings.filter((h, i) => headings.indexOf(h) !== i);
  if (dupHeadings.length) problems.push(`duplicate ## headings: ${dupHeadings.join(", ")}`);
  const order = headings.map((h) => CANONICAL.indexOf(h)).filter((i) => i >= 0);
  if (order.some((v, i) => i && v < order[i - 1])) problems.push("canonical sections are out of order");
  for (const required of ["Overview", "Colors", "Typography", "Components", "Do's and Don'ts"]) if (!headings.includes(required)) problems.push(`missing ## ${required}`);
  for (const ref of fm.matchAll(/\{(colors|typography|rounded|spacing)\.([\w-]+)\}/g)) {
    const group = new RegExp(`^${ref[1]}:\\n((?:[ ]{2,}.*\\n?)*)`, "m").exec(fm)?.[1] || "";
    if (!new RegExp(`^  ${ref[2]}:`, "m").test(group)) problems.push(`unresolved token reference ${ref[0]}`);
  }
  return problems;
}

{
  const current = fs.readFileSync(designFile, "utf8");
  if (!current.startsWith("---\n") && !current.startsWith("---\r\n")) throw new Error("DESIGN.md must start with YAML front matter.");
  const next = render(current);
  if (process.argv.includes("--check")) {
    if (next !== current.replace(/\r\n/g, "\n")) {
      console.error("DESIGN.md front matter or theme table is stale. Run: npm run design-md");
      process.exit(1);
    }
    const problems = [...validate(next), ...cssMarkers(fs.readFileSync(path.join(root, "tokens", "system.css"), "utf8"))];
    if (problems.length) {
      console.error(`DESIGN.md format problems:\n- ${problems.join("\n- ")}`);
      process.exit(1);
    }
    console.log("DESIGN.md is up to date with tokens/tokens.json and follows the DESIGN.md format");
  } else {
    fs.writeFileSync(designFile, next);
    console.log("wrote DESIGN.md");
  }
}
