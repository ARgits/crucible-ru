import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const [enPath, systemPath, thirdPath, supplementPath = fileURLToPath(new URL("../lang/ru.json", import.meta.url))] = process.argv.slice(2);
if (!enPath || !systemPath || !thirdPath) {
  console.error("Usage: node scripts/check-localization.mjs en.json system-ru.json ru-ru-crucible.json [supplement.json]");
  process.exit(2);
}
function flatten(obj, prefix = "", out = new Map()) {
  for (const [key, value] of Object.entries(obj)) {
    const full = prefix + key;
    if (value !== null && typeof value === "object" && !Array.isArray(value)) flatten(value, full + ".", out);
    else {
      if (out.has(full)) throw new Error("Duplicate flattened key: " + full);
      out.set(full, value);
    }
  }
  return out;
}
const read = path => flatten(JSON.parse(readFileSync(path, "utf8").replace(/^\uFEFF/, "")));
const tokens = text => JSON.stringify((text.replace(/(@[\w.]+\[[^\]]*\])\{[^{}]*\}/g, "$1")
  .match(/\{[^{}]*\}|@[\w.]+\[[^\]]*\]|<[^>]+>|&\w+;|%[sd]/g) || []).sort());
const [en, sys, third, supplement] = [enPath, systemPath, thirdPath, supplementPath].map(read);
const base = new Map([...sys, ...third]);
const merged = new Map([...base, ...supplement]);
const categories = {
  "Overlapping keys": [...supplement.keys()].filter(k => base.has(k)),
  "Unknown keys": [...supplement.keys()].filter(k => !en.has(k)),
  "Empty or invalid supplemental values": [...supplement].filter(([k, v]) => typeof v !== "string" || !v.trim()).map(([k]) => k),
  "Token mismatches": [...supplement].filter(([k, v]) => en.has(k) && typeof v === "string" && tokens(v) !== tokens(en.get(k))).map(([k]) => k),
  "Missing nonempty keys": [...en].filter(([k, v]) => v && !merged.get(k)).map(([k]) => k)
};
for (const [label, keys] of Object.entries(categories)) {
  console.log(label + ": " + keys.length);
  for (const key of keys.sort()) console.log("  " + key);
}
console.log("English keys: " + en.size + "; supplementary keys: " + supplement.size);
process.exitCode = Object.values(categories).some(x => x.length) ? 1 : 0;
