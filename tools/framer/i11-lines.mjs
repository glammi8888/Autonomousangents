// usage: node i11-lines.mjs <lines.json {"slug":"<p>html</p>", ...}> <skip-if-contains>  [env PUBLISH=1]
// Adds one short line near the top of each post (after the "In short" box, or after the first paragraph). Skips posts that already contain <skip-if-contains>.
import { connect } from "framer-api";
import fs from "fs";
const [file, mark] = process.argv.slice(2);
const L = JSON.parse(fs.readFileSync(file, "utf8"));
const f = await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD", process.env.FRAMER_API_KEY_ISSUE11landing);
try {
  const bp = (await f.getCollections()).find((c) => c.name === "Blog Posts");
  const body = (await bp.getFields()).find((x) => x.type === "formattedText");
  const items = await bp.getItems();
  for (const [slug, html] of Object.entries(L)) {
    const it = items.find((i) => i.slug === slug);
    let v = String(it.fieldData[body.id].value);
    if (v.includes(mark)) { console.log("skip", slug); continue; }
    const s = v.indexOf("<strong>In short</strong>");
    const at = s > 0 ? v.indexOf("</blockquote>", s) + 13 : v.indexOf("</p>") + 4;
    v = v.slice(0, at) + html + v.slice(at);
    await bp.addItems([{ id: it.id, slug, draft: it.draft, fieldData: { [body.id]: { type: "formattedText", value: v } } }]);
    console.log("added", slug);
  }
  if (process.env.PUBLISH) {
    const ch = await f.getChangedPaths();
    const n = (ch.added || []).length + (ch.removed || []).length + (ch.modified || []).length;
    if (n > 0) console.log("ABORT publish: page changes pending", JSON.stringify(ch));
    else { const p = await f.publish(); await f.deploy(p.deployment.id); console.log("published", p.deployment.id); }
  }
} finally { await f.disconnect(); }
