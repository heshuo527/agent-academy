"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Zap, Trophy, Flame, ArrowRight, Bot } from "lucide-react";
import { useProgress } from "@/store/progress";
import { TOPICS } from "@/data/topics";
import { ALL_QUESTIONS, TOTAL_QUESTIONS } from "@/data/questions";
import { calcLevel, pct } from "@/lib/format";
import { ProgressRing } from "@/components/ProgressRing";

export default function HomePage() {
  const xp = useProgress((s) => s.xp);
  const streak = useProgress((s) => s.streak);
  const todayAnswered = useProgress((s) => s.todayAnswered);
  const todayCorrect = useProgress((s) => s.todayCorrect);
  const unlocked = useProgress((s) => s.unlockedTopicIds);
  const srs = useProgress((s) => s.srs);
  const lvl = calcLevel(xp);

  const totalAttempted = Object.values(srs).reduce((a, r) => a + r.attempts, 0);
  const totalCorrect = Object.values(srs).reduce((a, r) => a + r.correctCount, 0);
  const dueCount = Object.values(srs).filter((r) => r.attempts > 0 && r.nextReviewAt <= Date.now()).length;

  return (
    <main className="px-4 pt-6 sm:px-6">
      {/* Hero / Agent Avatar */}
      <section className="glass relative overflow-hidden rounded-3xl p-5">
        <div className="absolute -right-6 -top-6 h-32 w-32 rounded-full bg-accent-purple/30 blur-3xl" />
        <div className="absolute -left-6 bottom-0 h-24 w-24 rounded-full bg-accent-cyan/30 blur-3xl" />
        <div className="relative flex items-center gap-4">
          <ProgressRing value={pct(totalCorrect, TOTAL_QUESTIONS)} size={88} stroke={8} />
          <div className="flex-1">
            <div className="flex items-center gap-2 text-ink-mid text-xs">
              <Bot size={14} className="text-accent-cyan" />
              <span>我的 AI Agent</span>
              <span className="rounded-full bg-accent-cyan/15 px-2 py-0.5 text-[10px] text-accent-cyan">Lv.{lvl.level}</span>
            </div>
            <h1 className="mt-1 text-2xl font-bold tracking-tight">
              <span className="bg-gradient-to-r from-accent-cyan to-accent-purple bg-clip-text text-transparent">
                Agent Academy
              </span>
            </h1>
            <p className="mt-1 text-xs text-ink-low">答对题目 = 获得能力晶片，逐步拼装出 AI Agent</p>
          </div>
        </div>
        <div className="relative mt-4 grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-white/5 p-2">
            <div className="flex items-center justify-center gap-1 text-amber-400">
              <Flame size={14} />
              <span className="text-base font-semibold">{streak}</span>
            </div>
            <div className="text-[10px] text-ink-mid">连续打卡</div>
          </div>
          <div className="rounded-xl bg-white/5 p-2">
            <div className="flex items-center justify-center gap-1 text-accent-cyan">
              <Zap size={14} />
              <span className="text-base font-semibold">{xp}</span>
            </div>
            <div className="text-[10px] text-ink-mid">总 XP</div>
          </div>
          <div className="rounded-xl bg-white/5 p-2">
            <div className="flex items-center justify-center gap-1 text-accent-purple">
              <Trophy size={14} />
              <span className="text-base font-semibold">{unlocked.length}</span>
            </div>
            <div className="text-[10px] text-ink-mid">已解锁话题</div>
          </div>
        </div>
        <div className="relative mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-accent-cyan to-accent-purple transition-all"
            style={{ width: `${pct(lvl.xpInLevel, lvl.xpForNext)}%` }}
          />
        </div>
        <div className="relative mt-1 flex justify-between text-[10px] text-ink-low">
          <span>Lv.{lvl.level} · {lvl.xpInLevel}/{lvl.xpForNext} XP</span>
          <span>今日 {todayAnswered} 题 · 正确 {todayCorrect}</span>
        </div>
      </section>

      {/* 今日任务 */}
      <section className="mt-5">
        <h2 className="px-1 text-sm font-semibold text-ink-mid">今日任务</h2>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          <ActionCard
            href="/learn"
            tone="cyan"
            icon={<Sparkles size={18} />}
            title="开始每日闯关"
            subtitle={`${dueCount > 0 ? `${dueCount} 道题待复习` : "5~8 题，每日 3 分钟"}`}
          />
          <ActionCard
            href="/code"
            tone="purple"
            icon={<CodeIcon />}
            title="代码挑战"
            subtitle="前端跑 JS，Python 静态判"
          />
          <ActionCard
            href="/review"
            tone="amber"
            icon={<Zap size={18} />}
            title="错题复习"
            subtitle={`${dueCount} 道 SRS 待复习`}
          />
          <ActionCard
            href="/map"
            tone="pink"
            icon={<MapIcon />}
            title="话题地图"
            subtitle={`30 个话题已解锁 ${unlocked.length}`}
          />
        </div>
      </section>

      {/* 话题快入口 */}
      <section className="mt-6">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-sm font-semibold text-ink-mid">话题速览</h2>
          <Link href="/map" className="text-xs text-accent-cyan">查看全部 →</Link>
        </div>
        <div className="scrollbar-hidden mt-2 flex gap-2 overflow-x-auto pb-2">
          {TOPICS.slice(0, 12).map((t) => {
            const known = ALL_QUESTIONS.filter((q) => q.topicId === t.id && (srs[q.id]?.correctCount || 0) > 0).length;
            const locked = !unlocked.includes(t.id);
            return (
              <Link
                key={t.id}
                href={locked ? "/map" : `/learn?topic=${t.id}`}
                className="relative min-w-[140px] shrink-0 rounded-2xl border border-white/10 bg-bg-card p-3"
                style={{ boxShadow: known > 0 ? `inset 0 0 0 1px ${t.color}40` : undefined }}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-ink-low">{t.code}</span>
                  {locked && <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px]">🔒</span>}
                </div>
                <div className="mt-1 text-sm font-medium" style={{ color: t.color }}>{t.name}</div>
                <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${pct(known, Math.max(1, t.totalQuestions))}%`, backgroundColor: t.color }}
                  />
                </div>
                <div className="mt-1 text-[10px] text-ink-low">{known}/{t.totalQuestions}</div>
              </Link>
            );
          })}
        </div>
      </section>

      <div className="mt-8 text-center text-[10px] text-ink-dim">
        Agent Academy · 持续更新 · {TOTAL_QUESTIONS} 题覆盖 {TOPICS.length} 话题
      </div>
    </main>
  );
}

function ActionCard({
  href,
  title,
  subtitle,
  icon,
  tone
}: {
  href: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  tone: "cyan" | "purple" | "amber" | "pink";
}) {
  const toneMap: Record<string, string> = {
    cyan: "from-accent-cyan/30 to-transparent text-accent-cyan",
    purple: "from-accent-purple/30 to-transparent text-accent-purple",
    amber: "from-accent-amber/30 to-transparent text-accent-amber",
    pink: "from-accent-pink/30 to-transparent text-accent-pink"
  };
  return (
    <motion.div whileTap={{ scale: 0.97 }}>
      <Link href={href} className="relative block overflow-hidden rounded-2xl border border-white/10 bg-bg-card p-3.5">
        <div className={`pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br ${toneMap[tone]} blur-2xl`} />
        <div className="relative flex items-center justify-between">
          <div className={`flex h-9 w-9 items-center justify-center rounded-xl bg-white/5 ${toneMap[tone].split(" ").pop()}`}>
            {icon}
          </div>
          <ArrowRight size={16} className="text-ink-low" />
        </div>
        <div className="relative mt-3 text-sm font-semibold text-ink-high">{title}</div>
        <div className="relative text-[11px] text-ink-mid">{subtitle}</div>
      </Link>
    </motion.div>
  );
}

function CodeIcon() {
  return <span className="font-mono text-sm">{"</>"}</span>;
}
function MapIcon() {
  return <span>🗺️</span>;
}
