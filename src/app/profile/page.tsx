"use client";
import { useProgress } from "@/store/progress";
import { ALL_QUESTIONS, TOTAL_QUESTIONS } from "@/data/questions";
import { TOPICS } from "@/data/topics";
import { calcLevel, pct } from "@/lib/format";
import { ProgressRing } from "@/components/ProgressRing";
import { Flame, Zap, Award, BookOpen, Code2, Target, Trophy, RotateCcw } from "lucide-react";

const BADGES = [
  { id: "first", name: "初次启程", icon: "🎯", desc: "完成第一道题", check: (s: any) => s.totalAttempts >= 1 },
  { id: "streak3", name: "连续三日", icon: "🔥", desc: "连续打卡 3 天", check: (s: any) => s.streak >= 3 },
  { id: "streak7", name: "一周坚持", icon: "💎", desc: "连续打卡 7 天", check: (s: any) => s.streak >= 7 },
  { id: "code5", name: "代码先锋", icon: "⚡", desc: "完成 5 道代码题", check: (s: any) => s.codeChallenges >= 5 },
  { id: "topics10", name: "知识广度", icon: "🌐", desc: "解锁 10 个话题", check: (s: any) => s.masteredTopics >= 3 },
  { id: "perfect", name: "满分日", icon: "🏆", desc: "一天答对 5 题且全对", check: (s: any) => s.perfectDays >= 1 },
  { id: "level5", name: "五级学者", icon: "⭐", desc: "等级达到 5 级", check: (s: any) => s.level >= 5 },
  { id: "correct50", name: "五十题正确", icon: "🎓", desc: "累计答对 50 题", check: (s: any) => s.totalCorrect >= 50 },
];

export default function ProfilePage() {
  const progress = useProgress();
  const snapshot = progress.snapshot();
  const lvl = calcLevel(snapshot.xp);
  const totalAttempted = Object.values(progress.srs).reduce((a, r) => a + r.attempts, 0);
  const totalCorrect = Object.values(progress.srs).reduce((a, r) => a + r.correctCount, 0);
  const accuracy = pct(totalCorrect, totalAttempted);
  const masteredCount = TOPICS.filter((t) => {
    const qs = ALL_QUESTIONS.filter((q) => q.topicId === t.id);
    if (qs.length === 0) return false;
    const known = qs.filter((q) => (progress.srs[q.id]?.correctCount || 0) > 0).length;
    return known >= Math.ceil(qs.length * 0.6);
  }).length;

  return (
    <main className="px-4 pt-5 sm:px-6">
      {/* 头像卡片 */}
      <div className="glass relative overflow-hidden rounded-3xl p-5">
        <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-accent-purple/20 blur-3xl" />
        <div className="absolute -left-4 bottom-0 h-28 w-28 rounded-full bg-accent-cyan/20 blur-3xl" />
        <div className="relative flex items-center gap-5">
          <ProgressRing value={pct(snapshot.totalCorrect, TOTAL_QUESTIONS)} size={96} stroke={9} color="#a855f7" />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-accent-purple/20 px-3 py-1 text-sm font-bold text-accent-purple">Lv.{lvl.level}</span>
              <span className="text-xs text-ink-mid">Agent Academy 学者</span>
            </div>
            <div className="mt-2 text-xl font-bold text-ink-high">持续学习者</div>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gradient-to-r from-accent-purple to-accent-cyan"
                style={{ width: `${pct(lvl.xpInLevel, lvl.xpForNext)}%` }} />
            </div>
            <div className="mt-1 flex justify-between text-[10px] text-ink-low">
              <span>{lvl.xpInLevel} / {lvl.xpForNext} XP</span>
              <span>{snapshot.xp} 总 XP</span>
            </div>
          </div>
        </div>
      </div>

      {/* 数据卡片 */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          { icon: <Flame size={16} />, label: "连续打卡", value: snapshot.streak + "天", color: "text-amber-400" },
          { icon: <Zap size={16} />, label: "累计 XP", value: snapshot.xp, color: "text-accent-cyan" },
          { icon: <Trophy size={16} />, label: "解锁话题", value: progress.unlockedTopicIds.length + "/" + TOPICS.length, color: "text-accent-purple" },
          { icon: <BookOpen size={16} />, label: "掌握话题", value: masteredCount, color: "text-green-400" },
          { icon: <Target size={16} />, label: "正确率", value: accuracy + "%", color: "text-accent-pink" },
          { icon: <Award size={16} />, label: "获得徽章", value: progress.earnedBadges.length + "/" + BADGES.length, color: "text-amber-400" },
        ].map((item, i) => (
          <div key={i} className="rounded-2xl border border-white/10 bg-bg-card p-3 text-center">
            <div className={`flex justify-center ${item.color}`}>{item.icon}</div>
            <div className="mt-1 text-base font-bold text-ink-high">{item.value}</div>
            <div className="text-[10px] text-ink-mid">{item.label}</div>
          </div>
        ))}
      </div>

      {/* 徽章墙 */}
      <div className="mt-5">
        <h3 className="mb-3 text-sm font-semibold text-ink-mid">徽章墙</h3>
        <div className="grid grid-cols-4 gap-2">
          {BADGES.map((b) => {
            const earned = b.check(snapshot);
            return (
              <div key={b.id} className={`flex flex-col items-center rounded-2xl border p-3 text-center transition-all ${earned ? "border-accent-amber/40 bg-accent-amber/10" : "border-white/5 bg-white/2 opacity-40"}`}>
                <div className="text-2xl">{b.icon}</div>
                <div className="mt-1 text-[10px] font-medium text-ink-high">{b.name}</div>
                <div className="mt-0.5 text-[9px] text-ink-low">{b.desc}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 累计统计 */}
      <div className="mt-5 rounded-2xl border border-white/10 bg-bg-card p-4">
        <h3 className="text-sm font-semibold text-ink-mid">学习概览</h3>
        <div className="mt-3 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-ink-mid">总答题次数</span>
            <span className="text-sm font-semibold text-ink-high">{totalAttempted}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-ink-mid">答对次数</span>
            <span className="text-sm font-semibold text-green-400">{totalCorrect}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-ink-mid">总题目数</span>
            <span className="text-sm font-semibold text-ink-high">{TOTAL_QUESTIONS}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-ink-mid">进度</span>
            <span className="text-sm font-semibold text-accent-cyan">{pct(totalCorrect, TOTAL_QUESTIONS)}%</span>
          </div>
        </div>
      </div>

      {/* 重置 */}
      <div className="mt-6 mb-4 text-center">
        <button onClick={() => { if (confirm("确定要清除所有进度吗？此操作不可恢复。")) progress.resetAll(); }}
          className="flex items-center gap-2 rounded-2xl border border-red-500/30 bg-red-500/10 px-6 py-3 text-sm text-red-400">
          <RotateCcw size={14} />重置全部进度
        </button>
      </div>
    </main>
  );
}
