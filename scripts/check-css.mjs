// CSS has no ESLint, so this checks it: raw colours and font names live only in themes.css.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = "apps/web/src";
const ALLOWED = new Set([join(ROOT, "styles/themes.css")]);
const COLOUR = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/;
const FONT = /font-family\s*:(?!\s*var\()/;
const bad = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".css") && !ALLOWED.has(p)) {
      readFileSync(p, "utf8").split("\n").forEach((line, i) => {
        if (COLOUR.test(line) || FONT.test(line)) bad.push(`${p}:${i + 1}: ${line.trim()}`);
      });
    }
  }
}
walk(ROOT);
if (bad.length) {
  console.error("Raw colours or fonts outside themes.css:\n" + bad.join("\n"));
  process.exit(1);
}
console.log("css ok");
