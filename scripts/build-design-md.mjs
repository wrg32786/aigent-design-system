// Keeps the machine-readable front matter of DESIGN.md (and the theme table) in step with
// tokens/tokens.json, so the agent-facing DESIGN.md never drifts from tokens/system.css.
// The format (YAML front matter of typed tokens, then prose sections in a fixed order) is the
// DESIGN.md convention used by google-labs-code/design.md and collected in VoltAgent/awesome-design-md
// (both MIT). We wrote our own generator and text; no code or prose was copied.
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
// Blend text-channel color over a background at an alpha so muted/soft text become solid hex colors.
const mix = (fg, bg, alpha) => toHex(fg.map((c, i) => c * alpha + bg[i] * (1 - alpha)));
const withAlpha = (rgb, alpha) => `${toHex(rgb)}${hex(alpha * 255)}`;
const remToPx = (value) => `${Math.round(parseFloat(value) * 16 * 100) / 100}px`;
const clampMax = (value) => /clamp\(.*,\s*([\d.]+rem)\s*\)/.exec(value)?.[1] || value;

export function themeColors(vars) {
  const bg = channels(vars["--ds-bg-rgb"]);
  const surface = channels(vars["--ds-surface-rgb"]);
  const surface2 = channels(vars["--ds-surface-2-rgb"]);
  const text = channels(vars["--ds-text-rgb"]);
  const accent = channels(vars["--ds-accent-rgb"]);
  const accent2 = channels(vars["--ds-accent-2-rgb"]);
  return {
    primary: toHex(accent),
    "on-primary": vars["--ds-color-accent-ink"],
    secondary: toHex(accent2),
    canvas: toHex(bg),
    surface: toHex(surface),
    "surface-raised": toHex(surface2),
    text: toHex(text),
    "text-muted": mix(text, bg, 0.72),
    "text-soft": mix(text, bg, 0.48),
    rule: withAlpha(text, 0.16),
    "rule-strong": withAlpha(text, 0.3),
    "rule-accent": withAlpha(accent, 0.5)
  };
}

const q = (s) => JSON.stringify(s);
const family = (v) => v.replace(/"/g, "");

export function frontMatter() {
  const colors = themeColors({ ...base, "--ds-color-accent-ink": base["--ds-color-accent-ink"] });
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
    "  Every value here is generated from tokens/system.css; use the CSS variables (var(--ds-*)) in code.",
    "colors:",
    ...Object.entries(colors).map(([k, v]) => `  ${k}: ${q(v)}`),
    "typography:",
    ...[
      ["display", display, size("--ds-size-title"), 700, 0.9, "-0.02em"],
      ["lead", body, size("--ds-size-lead"), 400, 1.5, "0em"],
      ["body", body, size("--ds-size-body"), 400, 1.6, "0em"],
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
    "  panel:",
    '    backgroundColor: "{colors.surface}"',
    '    textColor: "{colors.text}"',
    '    typography: "{typography.body}"',
    '    rounded: "{rounded.md}"',
    '    padding: "24px"',
    "  panel-raised:",
    '    backgroundColor: "{colors.surface-raised}"',
    '    textColor: "{colors.text}"',
    '    typography: "{typography.body}"',
    '    rounded: "{rounded.md}"',
    '    padding: "24px"',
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
    '    typography: "{typography.body}"',
    '    padding: "22px"',
    "---"
  ];
  return lines.join("\n");
}

export function themeTable() {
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

const THEMES_START = "<!-- design-md:themes:start (generated by scripts/build-design-md.mjs) -->";
const THEMES_END = "<!-- design-md:themes:end -->";

export function render(current) {
  let text = current.replace(/\r\n/g, "\n");
  text = text.replace(/^---\n[\s\S]*?\n---/, frontMatter());
  const re = /<!-- design-md:themes:start[^>]*-->[\s\S]*?<!-- design-md:themes:end -->/;
  if (!re.test(text)) throw new Error("DESIGN.md is missing the themes markers.");
  return text.replace(re, () => `${THEMES_START}\n${themeTable()}\n${THEMES_END}`);
}

// Structural checks that mirror the DESIGN.md format rules, so CI catches mistakes without the external linter.
const CANONICAL = ["Overview", "Colors", "Typography", "Layout", "Elevation & Depth", "Shapes", "Motion", "Voice & Content Strategy", "Components", "Do's and Don'ts"];
export function validate(text) {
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
    if (!new RegExp(`^  ${ref[2]}:`, "m").test(fm)) problems.push(`unresolved token reference ${ref[0]}`);
  }
  return problems;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const current = fs.readFileSync(designFile, "utf8");
  if (!current.startsWith("---\n") && !current.startsWith("---\r\n")) throw new Error("DESIGN.md must start with YAML front matter.");
  const next = render(current);
  if (process.argv.includes("--check")) {
    if (next !== current.replace(/\r\n/g, "\n")) {
      console.error("DESIGN.md front matter or theme table is stale. Run: npm run design-md");
      process.exit(1);
    }
    const problems = validate(next);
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
