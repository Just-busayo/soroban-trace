import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const skip = new Set(["node_modules", ".git", "dist"]);
const linkRe = /(?<!!)\[[^\]]+\]\(([^)]+)\)/g;
const broken = [];
let count = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".md")) {
      count++;
      const raw = fs.readFileSync(full, "utf-8").replace(/```[\s\S]*?```/g, "");
      let match;
      while ((match = linkRe.exec(raw)) !== null) {
        const target = match[1].trim().split(/\s+/)[0];
        if (!target || /^(#|https?:|mailto:)/.test(target)) continue;
        const clean = target.split("#")[0];
        if (!clean) continue;
        if (!fs.existsSync(path.resolve(path.dirname(full), clean))) {
          broken.push(`${path.relative(root, full)} -> ${target}`);
        }
      }
    }
  }
}

walk(root);
if (broken.length > 0) {
  console.error("Broken doc links:", broken);
  process.exit(1);
}
console.log(`Checked ${count} Markdown files: all relative links valid.`);
