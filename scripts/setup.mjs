import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const npmCmd = process.platform === "win32" ? "npm.cmd" : "npm";
const args = fs.existsSync(path.join(process.cwd(), "package-lock.json")) ? ["ci"] : ["install"];
const res = spawnSync(npmCmd, args, { stdio: "inherit", shell: process.platform === "win32" });
if (res.status !== 0) process.exit(res.status ?? 1);
console.log("Setup complete. Run `npm test` to build and verify soroban-trace.");
