import { readFileSync } from "node:fs";
const read = path => JSON.parse(readFileSync(path, "utf8"));
const base = read(process.argv[2]);
const supplement = read("compendium/crucible.rules.json");
let count = 0;
for (const [entry, value] of Object.entries(supplement.entries)) {
  if (!base.entries[entry]) throw Error("Unknown base entry: " + entry);
  if (Object.keys(value).some(k => k !== "pages")) throw Error("Entry-level override: " + entry);
  for (const [page, translation] of Object.entries(value.pages)) {
    if (Object.hasOwn(base.entries[entry].pages, page)) throw Error("Overlapping page: " + entry + "/" + page);
    if (typeof translation.name !== "string" || !translation.name.trim() || typeof translation.text !== "string" || !translation.text.trim()) throw Error("Incomplete page: " + entry + "/" + page);
    count++;
  }
}
console.log("Supplementary rule pages:", count);
if (!count) process.exitCode = 1;

const sourceByEntry = { Equipment: process.argv[3], Exploration: process.argv[4] };
const tokens = text => text.match(/<[^>]+>|@[\w.]+\[[^\]]*\]|\[\[[^\]]+\]\]/g) || [];
for (const [entry, value] of Object.entries(supplement.entries)) {
  const path = sourceByEntry[entry];
  if (!path) continue;
  const source = readFileSync(path, "utf8");
  for (const [page, translation] of Object.entries(value.pages)) {
    const chunk = source.split(/^  - /m).slice(1).find(p =>
      p.match(/^(?:    )?name: (.*)$/m)?.[1] === page);
    const html = chunk?.match(/^      content: [>|][-+]?.*\n((?:^        .*(?:\n|$)|^\s*\n)+)/m)?.[1];
    if (!html) throw Error("Missing source HTML: " + entry + "/" + page);
    const sourceTokens = tokens(html.replace(/\s+/g, " ").trim());
    if (JSON.stringify(sourceTokens) !== JSON.stringify(tokens(translation.text))) {
      throw Error("HTML/link mismatch: " + entry + "/" + page);
    }
  }
}
console.log("Rule source structure checked.");
