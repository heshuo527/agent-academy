"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { useProgress } from "@/store/progress";
import { ALL_QUESTIONS } from "@/data/questions";
import { TOPICS } from "@/data/topics";
import { sortByDue } from "@/lib/srs";
import { Clock } from "lucide-react";
import GlossaryTooltip from "@/components/GlossaryTooltip";

export default function ReviewPage() {
  const srs = useProgress((s) => s.srs);
  const answer = useProgress((s) => s.answer);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [revealed, setRevealed] = useState(false);

  const dueRecords = useMemo(() => {
    return sortByDue(Object.values(srs).filter((r) => r.attempts > 0));
  }, [srs]);

  const dueQs = dueRecords.map((r) => ALL_QUESTIONS.find((q) => q.id === r.questionId)).filter(Boolean) as typeof ALL_QUESTIONS;

  function check() {
    const q = dueQs[idx];
    if (!q) return;
    let correct = false;
    if (q.type === "single") correct = selected[0] === (q as any).answer;
    else if (q.type === "multi") correct = JSON.stringify([...(q as any).answer as number[]].sort()) === JSON.stringify([...selected].sort());
    else if (q.type === "judge") correct = selected[0] === ((q as any).answer ? 0 : 1);
    answer(q.id, correct);
    setRevealed(true);
  }

  if (dueQs.length === 0) return (
    <main className="px-4 pt-10 text-center">
      <Clock size={52} className="mx-auto text-ink-dim" />
      <p className="mt-4 text-lg font-semibold text-ink-high">暂无待复习题目</p>
      <p className="mt-2 text-sm text-ink-mid">答对题目后，间隔复习会自动安排</p>
      <Link href="/learn" className="mt-5 inline-block rounded-2xl bg-accent-cyan/20 px-6 py-3 text-sm font-semibold text-accent-cyan">去学习 →</Link>
    </main>
  );

  const q = dueQs[idx];
  const topic = TOPICS.find((t) => t.id === q.topicId);

  return (
    <main className="px-4 pt-5 sm:px-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-accent-amber">间隔复习</h2>
          <p className="text-xs text-ink-mid">基于 SRS 间隔重复，高效巩固记忆</p>
        </div>
        <div className="rounded-2xl border border-accent-amber/30 bg-accent-amber/10 px-3 py-1.5 text-center">
          <div className="text-lg font-bold text-accent-amber">{dueQs.length}</div>
          <div className="text-[10px] text-ink-mid">待复习</div>
        </div>
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <div className="h-full rounded-full bg-gradient-to-r from-accent-amber to-accent-cyan"
          style={{ width: `${(idx / dueQs.length) * 100}%` }} />
      </div>

      <div className="mt-5 rounded-2xl border border-white/10 bg-bg-card p-5">
        <div className="flex items-center gap-2 text-xs text-ink-low">
          <span className="font-mono">{topic?.code}</span>
          <span>·</span>
          <span>{topic?.name}</span>
        </div>
        <p className="mt-3 text-base leading-relaxed text-ink-high">{q.question}</p>
      </div>

      <div className="mt-4 space-y-2">
        {(q as any).options?.map((opt: string, i: number) => {
          const isCorrect = q.type === "multi" ? ((q as any).answer as number[]).includes(i) : i === (q as any).answer;
          const isSelected = selected.includes(i);
          let cls = "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-left text-sm text-ink-high hover:border-white/25";
          if (revealed) {
            if (isCorrect) cls = isSelected ? "w-full rounded-xl border border-green-500 bg-green-500/15 px-4 py-3.5 text-left text-sm text-green-400" : "w-full rounded-xl border border-green-500/30 bg-green-500/5 px-4 py-3.5 text-left text-sm text-green-400/50";
            else if (isSelected) cls = "w-full rounded-xl border border-red-500 bg-red-500/15 px-4 py-3.5 text-left text-sm text-red-400";
            else cls = "w-full rounded-xl border border-white/5 bg-white/2 px-4 py-3.5 text-left text-sm text-ink-dim";
          } else if (isSelected) cls = "w-full rounded-xl border border-accent-cyan/60 bg-accent-cyan/10 px-4 py-3.5 text-left text-sm text-accent-cyan";
          return (
            <button key={i} onClick={() => { if (revealed) return; const ns = q.type === "multi" ? (selected.includes(i) ? selected.filter(x => x !== i) : [...selected, i]) : [i]; setSelected(ns); if (q.type !== "multi") { setRevealed(true); check(); } }}
              className={cls}>
              <span className="mr-3 font-mono text-xs opacity-50">{String.fromCharCode(65 + i)}.</span>{opt}
            </button>
          );
        })}
        {q.type === "multi" && (
          <button onClick={() => { setRevealed(true); check(); }} disabled={selected.length === 0}
            className="w-full rounded-2xl bg-accent-cyan/20 py-3 text-center text-sm font-semibold text-accent-cyan disabled:opacity-40">确认答案</button>
        )}
      </div>

      {revealed && (
        <div className="mt-4 rounded-2xl border border-accent-purple/30 bg-accent-purple/10 p-4">
          <div className="text-sm font-semibold text-accent-purple">📖 解析</div>
          <div className="mt-2 text-sm leading-relaxed text-ink-mid"><GlossaryTooltip text={q.explanation} /></div>
        </div>
      )}

      <div className="mt-5 flex items-center justify-between">
        <button onClick={() => { if (idx > 0) { setIdx(idx - 1); setSelected([]); setRevealed(false); } }}
          disabled={idx === 0} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-ink-mid disabled:opacity-30">上一题</button>
        <button onClick={() => { if (idx < dueQs.length - 1) { setIdx(idx + 1); setSelected([]); setRevealed(false); } }}
          disabled={idx === dueQs.length - 1} className="rounded-2xl border border-accent-cyan/30 bg-accent-cyan/10 px-4 py-2.5 text-sm text-accent-cyan disabled:opacity-30">下一题</button>
      </div>
    </main>
  );
}
