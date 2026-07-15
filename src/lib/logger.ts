// 服务端日志：写入项目根目录 monitor.log。
// 生产代码严禁 console.log，统一走这里。
import fs from "node:fs";
import path from "node:path";

const LOG_PATH = path.resolve(process.cwd(), "monitor.log");

function timestamp(): string {
  return new Date().toISOString();
}

function ensureFile(): void {
  if (!fs.existsSync(LOG_PATH)) {
    fs.writeFileSync(LOG_PATH, `# agent-academy monitor log\n# created ${timestamp()}\n`);
  }
}

function writeLine(level: string, scope: string, msg: string, extra?: Record<string, unknown>): void {
  try {
    ensureFile();
    const payload = extra ? ` ${JSON.stringify(extra)}` : "";
    fs.appendFileSync(LOG_PATH, `[${timestamp()}] [${level}] [${scope}] ${msg}${payload}\n`);
  } catch {
    // logger 自身故障不抛错，避免影响主流程
  }
}

export const logger = {
  info(scope: string, msg: string, extra?: Record<string, unknown>): void {
    writeLine("INFO", scope, msg, extra);
  },
  warn(scope: string, msg: string, extra?: Record<string, unknown>): void {
    writeLine("WARN", scope, msg, extra);
  },
  error(scope: string, msg: string, extra?: Record<string, unknown>): void {
    writeLine("ERROR", scope, msg, extra);
  },
  path(): string {
    return LOG_PATH;
  }
};
