import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const skip = new Set(["node_modules", ".git", "dist"]);
const marker = /^(<<<<<<< |=======$|>>>>>>> )/m;
let errors = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (skip.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(ts|js|mjs|json|md|yml|yaml)$/.test(entry.name)) {
      const content = fs.readFileSync(full, "utf-8");
      if (marker.test(content)) {
        console.error(`Merge conflict marker in ${path.relative(root, full)}`);
        errors++;
      }
      if (entry.name.endsWith(".json")) {
        try {
          JSON.parse(content);
        } catch (err) {
          console.error(`Invalid JSON in ${path.relative(root, full)}: ${err.message}`);
          errors++;
        }
      }
    }
  }
}

walk(root);
if (errors > 0) process.exit(1);
console.log("Lint passed.");
