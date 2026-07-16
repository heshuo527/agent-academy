"use client";
import { memo, useState, useMemo, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, Lock, CheckCircle2 } from "lucide-react";
import { useProgress } from "@/store/progress";
import { TOPICS } from "@/data/topics";
import { getQuestionsByTopic } from "@/data/questions";
import { shuffle } from "@/lib/shuffle";
import GlossaryTooltip from "@/components/GlossaryTooltip";
import type { Question } from "@/types";

function LearnPageInner() {
  const searchParams = useSearchParams();
  const initTopic = Number(searchParams.get("topic") || "1");
  const [topicId, setTopicId] = useState(initTopic);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [fillAnswers, setFillAnswers] = useState<string[]>([]);
  const answer = useProgress((s) => s.answer);
  const unlocked = useProgress((s) => s.unlockedTopicIds);
  const srs = useProgress((s) => s.srs);
  const questions = useMemo(() => shuffle(getQuestionsByTopic(topicId)), [topicId]);
  const topic = TOPICS.find((t) => t.id === topicId) || TOPICS[0];
  const q: Question = questions[qIndex] || questions[0];
  const known = questions.filter((x) => (srs[x.id]?.correctCount || 0) > 0).length;
  const canGo = unlocked.includes(topicId);

  function checkNow(correct: boolean) {
    answer(q.id, correct);
    setRevealed(true);
  }

  function renderOpts() {
    if (q.type === "fill") {
      return (
        <div className="space-y-2">
          {(q as any).blanks.map((_: string, i: number) => (
            <input key={i} className="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-sm text-ink-high outline-none focus:border-accent-cyan/60"
              placeholder={`第 ${i + 1} 空`} value={fillAnswers[i] || ""}
              onChange={(e) => { const a = [...fillAnswers]; a[i] = e.target.value; setFillAnswers(a); }}
              disabled={revealed} />
          ))}
          <button onClick={() => {
            const correct = (q as any).answer.every((a: string, i: number) => fillAnswers[i]?.trim() === a.trim());
            checkNow(correct);
          }} disabled={revealed || fillAnswers.length < (q as any).blanks.length}
            className="w-full rounded-2xl bg-accent-cyan/20 py-3 text-center text-sm font-semibold text-accent-cyan disabled:opacity-40">确认答案</button>
        </div>
      );
    }
    if (q.type === "judge") {
      return (
        <div className="flex gap-3">
          {[true, false].map((v, i) => {
            const isCorrect = v === (q as any).answer;
            const isSelected = revealed ? (i === 0 ? (q as any).answer === true : (q as any).answer === false) : selected[0] === i;
            let cls = "flex-1 rounded-2xl border border-white/15 bg-white/5 py-5 text-center text-base font-semibold text-ink-high";
            if (revealed) {
              if (isCorrect) cls = "flex-1 rounded-2xl border border-green-500 bg-green-500/20 py-5 text-center text-base font-semibold text-green-400";
              else if (selected[0] === i) cls = "flex-1 rounded-2xl border border-red-500 bg-red-500/20 py-5 text-center text-base font-semibold text-red-400";
            }
            return (
              <button key={i} onClick={() => { if (!revealed) { setSelected([i]); checkNow(v); } }}
                className={cls}>{v ? "正确 ✓" : "错误 ✗"}</button>
            );
          })}
        </div>
      );
    }
    const opts: string[] = (q as any).options || [];
    return (
      <div className="space-y-2">
        {opts.map((opt, i) => {
          const ansArr: number[] = q.type === "multi" ? (q as any).answer : [((q as any).answer as number)];
          const isCorrect = ansArr.includes(i);
          const isSelected = selected.includes(i);
          let cls = "w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3.5 text-left text-sm text-ink-high hover:border-white/25 transition-all";
          if (revealed) {
            if (isCorrect) cls = isSelected ? "w-full rounded-xl border border-green-500 bg-green-500/15 px-4 py-3.5 text-left text-sm text-green-400" : "w-full rounded-xl border border-green-500/30 bg-green-500/5 px-4 py-3.5 text-left text-sm text-green-400/50";
            else if (isSelected) cls = "w-full rounded-xl border border-red-500 bg-red-500/15 px-4 py-3.5 text-left text-sm text-red-400";
            else cls = "w-full rounded-xl border border-white/5 bg-white/2 px-4 py-3.5 text-left text-sm text-ink-dim";
          } else if (isSelected) cls = "w-full rounded-xl border border-accent-cyan/60 bg-accent-cyan/10 px-4 py-3.5 text-left text-sm text-accent-cyan";
          return (
            <button key={i} onClick={() => {
              if (revealed) return;
              const ns = q.type === "multi" ? (selected.includes(i) ? selected.filter(x => x !== i) : [...selected, i]) : [i];
              setSelected(ns);
              if (q.type !== "multi") checkNow(ns[0] === ((q as any).answer as number));
            }} className={cls}>
              <span className="mr-3 font-mono text-xs opacity-50">{String.fromCharCode(65 + i)}.</span>{opt}
            </button>
          );
        })}
        {q.type === "multi" && (
          <button onClick={() => {
            const correct = JSON.stringify([...(q as any).answer as number[]].sort()) === JSON.stringify([...selected].sort());
            checkNow(correct);
          }} disabled={selected.length === 0 || revealed}
            className="w-full rounded-2xl bg-accent-cyan/20 py-3 text-center text-sm font-semibold text-accent-cyan disabled:opacity-40">确认答案</button>
        )}
      </div>
    );
  }

  function switchTopic(id: number) {
    if (!unlocked.includes(id)) return;
    setTopicId(id); setQIndex(0); setSelected([]); setFillAnswers([]); setRevealed(false);
  }

  return (
    <main className="px-4 pt-5 sm:px-6">
      <div className="mb-4 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hidden">
        {TOPICS.map(t => {
          const locked = !unlocked.includes(t.id);
          const active = t.id === topicId;
          return (
            <button key={t.id} onClick={() => switchTopic(t.id)}
              className={`shrink-0 rounded-2xl border px-3 py-1.5 text-xs font-medium transition-all ${active ? "border-accent-cyan/60 bg-accent-cyan/15 text-accent-cyan" : locked ? "border-white/5 bg-white/2 text-ink-dim cursor-not-allowed" : "border-white/10 bg-white/5 text-ink-mid hover:border-white/20"}`}>
              {locked && <Lock size={9} className="mr-1 inline" />}{t.code}
            </button>
          );
        })}
      </div>

      {!canGo ? (
        <div className="mt-24 text-center">
          <Lock size={52} className="mx-auto text-ink-dim" />
          <p className="mt-4 text-ink-mid">完成更多题目解锁此话题</p>
          <Link href="/map" className="mt-3 inline-block text-sm text-accent-cyan">查看话题地图 →</Link>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <div>
              <div className="font-mono text-xs text-ink-low">{topic.code}</div>
              <h2 className="text-lg font-bold" style={{ color: topic.color }}>{topic.name}</h2>
            </div>
            <div className="text-right">
              <div className="text-xs text-ink-mid">{qIndex + 1} / {questions.length}</div>
              <div className="flex items-center gap-1 text-xs text-green-400"><CheckCircle2 size={12} /><span>{known} 已掌握</span></div>
            </div>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-accent-cyan to-accent-purple"
              animate={{ width: `${(qIndex / Math.max(questions.length - 1, 1)) * 100}%` }}
              transition={{ duration: 0.3 }} />
          </div>
          <div className="mt-3 flex gap-1.5">
            {q.tags?.map(tag => <span key={tag} className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-ink-low">{tag}</span>)}
            <span className="ml-auto rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-ink-dim">{[null,"★","★★","★★★","★★★★","★★★★★"][q.difficulty]}</span>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={q.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="mt-5">
              <div className="rounded-2xl border border-white/10 bg-bg-card p-5">
                <div className="text-base leading-relaxed text-ink-high"><GlossaryTooltip text={q.question} /></div>
                <div className="mt-5">{renderOpts()}</div>
              </div>
              {revealed && (
                <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  className="mt-4 rounded-2xl border border-accent-purple/30 bg-accent-purple/10 p-4">
                  <div className="text-sm font-semibold text-accent-purple">📖 解析</div>
                  <div className="mt-2 text-sm leading-relaxed text-ink-mid"><GlossaryTooltip text={q.explanation} /></div>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-5 flex items-center justify-between">
            <button onClick={() => { if (qIndex > 0) { setQIndex(qIndex - 1); setSelected([]); setFillAnswers([]); setRevealed(false); } }}
              disabled={qIndex === 0} className="flex items-center gap-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-ink-mid disabled:opacity-30">
              <ChevronLeft size={16} />上一题
            </button>
            <button onClick={() => { if (qIndex < questions.length - 1) { setQIndex(qIndex + 1); setSelected([]); setFillAnswers([]); setRevealed(false); } }}
              disabled={qIndex === questions.length - 1} className="flex items-center gap-1 rounded-2xl border border-accent-cyan/30 bg-accent-cyan/10 px-4 py-2.5 text-sm text-accent-cyan disabled:opacity-30">
              下一题<ChevronRight size={16} />
            </button>
          </div>
        </>
      )}
    </main>
  );
}
export default function LearnPage() {
  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><div className="h-8 w-8 animate-pulse rounded-full bg-accent-cyan/30" /></div>}>
      <LearnPageInner />
    </Suspense>
  );
}
