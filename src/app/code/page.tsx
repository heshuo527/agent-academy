"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Play, RotateCcw, Code2, CheckCircle2, XCircle } from "lucide-react";
import { useProgress } from "@/store/progress";
import { getCodeQuestions } from "@/data/questions";
import { gradePython } from "@/lib/codeRunner";
import type { CodeQuestion } from "@/types";

export default function CodePage() {
  const codeQs = getCodeQuestions().filter((q): q is CodeQuestion => q.type === "code");
  const [idx, setIdx] = useState(0);
  const [code, setCode] = useState("");
  const [result, setResult] = useState<{ ok: boolean; detail: string } | null>(null);
  const [running, setRunning] = useState(false);
  const answer = useProgress((s) => s.answer);
  const srs = useProgress((s) => s.srs);

  const q = codeQs[idx];
  useEffect(() => { if (q) setCode(q.template || ""); setResult(null); }, [q?.id]);

  async function runCode() {
    if (!q || running) return;
    setRunning(true);
    try {
      if (q.lang === "python") {
        const r = gradePython(q, code);
        setResult({ ok: r.correct, detail: r.detail });
        answer(q.id, r.correct);
      } else {
        const { gradeJavaScriptQuestion } = await import("@/lib/codeRunner");
        const r = await gradeJavaScriptQuestion(q, code);
        setResult({ ok: r.correct, detail: r.detail });
        answer(q.id, r.correct);
      }
    } finally {
      setRunning(false);
    }
  }

  if (codeQs.length === 0) return (
    <main className="px-4 pt-10 text-center"><Code2 size={48} className="mx-auto text-ink-dim" /><p className="mt-4 text-ink-mid">题库加载中...</p></main>
  );

  return (
    <main className="px-4 pt-5 sm:px-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-accent-purple">代码挑战</h2>
        <span className="text-xs text-ink-mid">{idx + 1} / {codeQs.length}</span>
      </div>
      <div className="mt-2 flex gap-1.5 overflow-x-auto pb-2 scrollbar-hidden">
        {codeQs.map((cq, i) => (
          <button key={cq.id} onClick={() => setIdx(i)}
            className={`shrink-0 rounded-xl border px-3 py-1 text-xs ${i === idx ? "border-accent-purple/60 bg-accent-purple/15 text-accent-purple" : "border-white/10 bg-white/5 text-ink-mid"}`}>
            {cq.lang === "python" ? "Py" : "JS"}-{i + 1}
          </button>
        ))}
      </div>

      {q && (
        <>
          <div className="mt-3 rounded-2xl border border-white/10 bg-bg-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`rounded-full border px-2 py-0.5 text-[10px] font-mono ${q.lang === "python" ? "border-blue-500/40 text-blue-400" : "border-amber-500/40 text-amber-400"}`}>
                  {q.lang === "python" ? "Python" : "JavaScript"}
                </span>
                <span className="text-xs text-ink-low">{q.tags?.join(", ")}</span>
              </div>
              <span className="text-[10px] text-ink-dim">{[null,"★","★★","★★★","★★★★","★★★★★"][q.difficulty]}</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-high">{q.question}</p>
          </div>

          <div className="mt-4">
            <textarea
              className="w-full rounded-2xl border border-white/15 bg-[#0d0d1a] p-4 font-mono text-sm text-green-400 outline-none focus:border-accent-cyan/40"
              rows={10}
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
            />
          </div>

          {result && (
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
              className={`mt-3 rounded-2xl border p-4 ${result.ok ? "border-green-500/40 bg-green-500/10" : "border-red-500/40 bg-red-500/10"}`}>
              <div className="flex items-center gap-2 text-sm font-semibold">
                {result.ok ? <><CheckCircle2 size={16} className="text-green-400" /> 正确</> : <><XCircle size={16} className="text-red-400" /> 错误</>}
              </div>
              <pre className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-ink-mid">{result.detail}</pre>
            </motion.div>
          )}

          <div className="mt-4 flex gap-3">
            <button onClick={runCode} disabled={running}
              className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-accent-purple/20 py-3 text-sm font-semibold text-accent-purple disabled:opacity-50">
              {running ? "运行中..." : <><Play size={16} />运行代码</>}
            </button>
            <button onClick={() => { setCode(q.template || ""); setResult(null); }}
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-ink-mid">
              <RotateCcw size={16} />重置
            </button>
          </div>
        </>
      )}
    </main>
  );
}
