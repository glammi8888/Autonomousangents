// usage: node i11-cover-text.mjs <CoverStudioText.tsx> [env PUBLISH=1]
// Adds (or updates) the text block under the Cover Studio tool on /cover-studio. Never edits CoverStudio.tsx.
import { connect } from "framer-api";
import fs from "fs";
const code = fs.readFileSync(process.argv[2], "utf8");
const NAME = "CoverStudioText.tsx";
const f = await connect("https://framer.com/projects/NexApp-copy--37tiwNB9SSyPzkNCFNlD", process.env.FRAMER_API_KEY_ISSUE11landing);
const paths = async () => { const c = await f.getChangedPaths(); return [...(c.added || []), ...(c.removed || []), ...(c.modified || [])]; };
try {
  const before = await paths();
  if (before.some((p) => p !== "/cover-studio")) { console.log("STOP: other unpublished page changes", before); process.exit(2); }
  let file = (await f.getCodeFiles()).find((c) => c.name === NAME);
  if (file) { if (file.content !== code) file = await file.setFileContent(code); } else file = await f.createCodeFile(NAME, code);
  let url;
  for (let i = 0; i < 15 && !url; i++) {
    file = (await f.getCodeFiles()).find((c) => c.name === NAME);
    url = file?.exports?.find((e) => e.isDefaultExport)?.insertURL;
    if (!url) await new Promise((r) => setTimeout(r, 1500));
  }
  if (!url) throw new Error("no insert url");
  console.log("component", url);
  const page = (await f.getNodesWithType("WebPageNode")).find((p) => p.path === "/cover-studio");
  const desktop = (await page.getChildren()).find((n) => n.isPrimaryBreakpoint);
  let kids = await desktop.getChildren();
  let node = kids.find((k) => k.name === "Cover Studio Text");
  if (!node) {
    const step = async (label, fn) => { try { const r = await fn(); console.log("ok", label); return r; } catch (e) { console.log("FAILED", label, String(e.message).slice(0, 300)); throw new Error(label); } };
    await step("open page", () => page.navigateTo());
    await new Promise((r) => setTimeout(r, 2500));
    node = await step("insert", () => f.addComponentInstance({ url, parentId: desktop.id }));
    console.log("inserted", node.id, "parent", (await node.getParent())?.id, node.position, node.width, node.height);
    await step("position", () => f.setAttributes(node.id, { name: "Cover Studio Text", position: "relative" }));
    await step("size", () => f.setAttributes(node.id, { width: "1fr", height: "fit-content" }));
  }
  kids = await desktop.getChildren();
  console.log("order", kids.map((k) => `${k.name} ${k.position} ${k.width} ${k.height}`));
  const after = await paths();
  console.log("changed pages", after);
  if (process.env.PUBLISH) {
    if (after.some((p) => p !== "/cover-studio")) { console.log("STOP: not publishing, other pages changed"); process.exit(2); }
    const p = await f.publish();
    await f.deploy(p.deployment.id);
    console.log("published", p.deployment.id);
  }
} catch (e) { console.log("ERROR", String(e.message).slice(0, 300)); process.exitCode = 1; } finally { await f.disconnect(); }
