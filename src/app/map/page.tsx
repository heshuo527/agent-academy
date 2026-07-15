"use client";
import Link from "next/link";
import { useProgress } from "@/store/progress";
import { TOPICS } from "@/data/topics";
import { getQuestionsByTopic } from "@/data/questions";
import { pct } from "@/lib/format";

export default function MapPage() {
  const unlocked = useProgress((s) => s.unlockedTopicIds);
  const srs = useProgress((s) => s.srs);

  const cats = ["foundation", "core", "engineering", "advanced"] as const;
  const catNames = { foundation: "基础层", core: "核心层", engineering: "工程层", advanced: "进阶层" };
  const catColors = { foundation: "#22d3ee", core: "#a855f7", engineering: "#f59e0b", advanced: "#ec4899" };

  return (
    <main className="px-4 pt-5 sm:px-6">
      <h2 className="text-lg font-bold text-ink-high">话题地图</h2>
      <p className="mt-1 text-xs text-ink-mid">解锁全部 30 个话题，拼装你的 AI Agent</p>
      <div className="mt-5 space-y-6">
        {cats.map((cat) => {
          const items = TOPICS.filter((t) => t.category === cat);
          return (
            <div key={cat}>
              <div className="mb-3 flex items-center gap-2">
                <div className="h-px flex-1" style={{ backgroundColor: catColors[cat] + "40" }} />
                <span className="text-xs font-semibold" style={{ color: catColors[cat] }}>{catNames[cat]}</span>
                <div className="h-px flex-1" style={{ backgroundColor: catColors[cat] + "40" }} />
              </div>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {items.map((t) => {
                  const locked = !unlocked.includes(t.id);
                  const qs = getQuestionsByTopic(t.id);
                  const known = qs.filter((q) => (srs[q.id]?.correctCount || 0) > 0).length;
                  const progress = pct(known, Math.max(qs.length, 1));
                  return (
                    <Link key={t.id} href={locked ? "#" : `/learn?topic=${t.id}`}
                      className={`group relative overflow-hidden rounded-2xl border p-3 transition-all ${locked ? "border-white/5 bg-white/2 cursor-not-allowed opacity-50" : "border-white/10 bg-bg-card hover:border-white/25"}`}
                      style={!locked ? { boxShadow: known > 0 ? `inset 0 0 0 1px ${t.color}50` : undefined } : undefined}
                      onClick={(e) => locked && e.preventDefault()}>
                      <div className="font-mono text-[10px] text-ink-low">{t.code}</div>
                      <div className="mt-1 text-xs font-semibold leading-tight" style={{ color: locked ? "var(--tw-colors-ink-dim)" : t.color }}>{t.name}</div>
                      {!locked && (
                        <>
                          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
                            <div className="h-full rounded-full" style={{ width: `${progress}%`, backgroundColor: t.color }} />
                          </div>
                          <div className="mt-1 text-[10px] text-ink-dim">{known}/{qs.length}</div>
                        </>
                      )}
                      {locked && <div className="absolute right-2 top-2 text-xs">🔒</div>}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
