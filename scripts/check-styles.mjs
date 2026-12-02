#!/usr/bin/env node
// Fails unless reference/styles.json holds exactly the 20 numbered styles, each with a name, summary and [subject] prompt.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const file = path.join(root, "skills", "aigent-design", "reference", "styles.json");
const errors = [];
let styles;
try {
  styles = JSON.parse(fs.readFileSync(file, "utf8"));
} catch (error) {
  console.error(`FAIL: ${path.relative(root, file)} does not parse: ${error.message}`);
  process.exit(1);
}
if (!Array.isArray(styles) || styles.length !== 20) errors.push(`expected 20 styles, found ${Array.isArray(styles) ? styles.length : "a non-array"}`);
const list = Array.isArray(styles) ? styles : [];
list.forEach((style, index) => {
  if (style.number !== index + 1) errors.push(`entry ${index + 1} is numbered ${style.number}`);
  for (const key of ["name", "summary", "prompt"]) {
    if (typeof style[key] !== "string" || !style[key].trim()) errors.push(`style ${index + 1} has no ${key}`);
  }
  if (typeof style.prompt === "string" && !style.prompt.includes("[subject]")) errors.push(`style ${index + 1} prompt has no [subject]`);
});
if (new Set(list.map((style) => String(style.name).toLowerCase())).size !== list.length) errors.push("style names repeat");
if (errors.length) {
  for (const error of errors) console.error(`FAIL: ${error}`);
  process.exit(1);
}
console.log(`PASS: ${list.length} styles, numbered 1 to ${list.length}, each with a name, summary and [subject] prompt.`);
