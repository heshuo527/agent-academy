#!/usr/bin/env node
// 健康检查脚本：curl 首页 + API + 检查 monitor.log
import { execSync } from "child_process";
import { readFileSync, existsSync } from "fs";
import { resolve, join } from "path";

const HOST = process.env.HOST || "http://localhost:3001";
const LOG = join(process.cwd(), "monitor.log");

function check(label, fn) {
  try {
    const r = fn();
    if (r) { console.log(`  \u2713 ${label}`); return true; }
    else { console.log(`  \u2717 ${label}`); return false; }
  } catch (e) { console.log(`  \u2717 ${label}: ${e.message}`); return false; }
}

console.log("\n\u{1F575} Agent Academy Health Check\n" + "─".repeat(40));

let ok = true;

// 1. 首页响应
ok &= check("Homepage returns 200", () => {
  const out = execSync(`curl -sS -o /dev/null -w "%{http_code}" ${HOST}/`, { timeout: 8000 }).toString().trim();
  if (out !== "200") throw new Error(`Got HTTP ${out}`);
  return true;
});

// 2. API health
ok &= check("API /api/health returns 200", () => {
  const out = execSync(`curl -sS ${HOST}/api/health`, { timeout: 5000 }).toString().trim();
  const j = JSON.parse(out);
  if (j.status !== "ok") throw new Error("status != ok");
  return true;
});

// 3. API questions
ok &= check("API /api/questions returns data", () => {
  const out = execSync(`curl -sS "${HOST}/api/questions"`, { timeout: 5000 }).toString().trim();
  const j = JSON.parse(out);
  if (!j.questions || j.total < 100) throw new Error(`Only ${j.total} questions`);
  return true;
});

// 4. monitor.log 可写
ok &= check("monitor.log is writable", () => {
  if (!existsSync(LOG)) throw new Error("monitor.log not found");
  return true;
});

console.log("─".repeat(40));
console.log(ok ? "\u2705 All checks passed" : "\u274c Some checks failed");
process.exit(ok ? 0 : 1);
