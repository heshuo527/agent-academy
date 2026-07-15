// 前端代码评判：JS 通过 Web Worker 真实跑（沙箱截获 console.log），
// Python 仅做静态答案匹配（用户提交字符串与 answer 对比）。
"use client";

import type { CodeQuestion } from "@/types";

export interface RunResult {
  ok: boolean;
  stdout: string[];
  error?: string;
}

const workerSource = `
self.onmessage = function (e) {
  var logs = [];
  var origLog = self.console.log;
  self.console.log = function () {
    var parts = [];
    for (var i = 0; i < arguments.length; i++) {
      try {
        parts.push(typeof arguments[i] === "object" ? JSON.stringify(arguments[i]) : String(arguments[i]));
      } catch (err) {
        parts.push("[Unserializable]");
      }
    }
    logs.push(parts.join(" "));
  };
  try {
    var fn = new Function(e.data.code);
    var result = fn();
    if (result !== undefined) {
      self.console.log(result);
    }
    self.postMessage({ ok: true, logs: logs });
  } catch (err) {
    self.postMessage({ ok: false, logs: logs, error: String(err && err.message ? err.message : err) });
  } finally {
    self.console.log = origLog;
  }
};
`;

function makeWorker(): Worker {
  const blob = new Blob([workerSource], { type: "application/javascript" });
  return new Worker(URL.createObjectURL(blob));
}

export function runJavaScript(code: string, timeoutMs = 3000): Promise<RunResult> {
  return new Promise((resolve) => {
    const worker = makeWorker();
    const timer = setTimeout(() => {
      worker.terminate();
      resolve({ ok: false, stdout: [], error: "执行超时（3s）" });
    }, timeoutMs);
    worker.onmessage = (e: MessageEvent) => {
      clearTimeout(timer);
      worker.terminate();
      const data = e.data as { ok: boolean; logs: string[]; error?: string };
      resolve({ ok: data.ok, stdout: data.logs, error: data.error });
    };
    worker.onerror = (e) => {
      clearTimeout(timer);
      worker.terminate();
      resolve({ ok: false, stdout: [], error: e.message });
    };
    worker.postMessage({ code });
  });
}

export function gradePython(q: CodeQuestion, userCode: string): { correct: boolean; detail: string } {
  if (!q.answer) return { correct: false, detail: "题目缺少标准答案" };
  const norm = (s: string) => s.replace(/\s+/g, "").toLowerCase();
  const correct = norm(userCode) === norm(q.answer);
  return {
    correct,
    detail: correct ? "答案匹配 OK" : "参考实现：\n" + q.answer
  };
}

export async function gradeJavaScriptQuestion(
  q: CodeQuestion,
  userCode: string
): Promise<{ correct: boolean; detail: string; result: RunResult }> {
  const result = await runJavaScript(userCode);
  if (!result.ok) {
    return { correct: false, detail: "运行错误：" + (result.error || "未知"), result };
  }
  if (q.expected) {
    const a = result.stdout;
    const b = q.expected;
    const correct = a.length === b.length && a.every((v, i) => v.trim() === b[i].trim());
    return {
      correct,
      detail: correct
        ? "输出匹配 OK"
        : "期望输出：\n" + b.join("\n") + "\n\n你的输出：\n" + a.join("\n"),
      result
    };
  }
  return { correct: true, detail: "已运行通过（无固定输出）", result };
}
