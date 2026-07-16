"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, ChevronDown, ChevronUp, MessageSquare, Target, Wrench, Trophy, Search } from "lucide-react";
import { SCENARIOS, type Scenario } from "@/data/scenarios";
import { TOPICS, topicById } from "@/data/topics";
import GlossaryTooltip from "@/components/GlossaryTooltip";

export default function ScenariosPage() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filterTopic, setFilterTopic] = useState<number | null>(null);

  const filtered = useMemo(() => {
    let list = SCENARIOS;
    if (filterTopic) list = list.filter((s) => s.topicId === filterTopic);
    if (search.trim()) {
      const kw = search.toLowerCase();
      list = list.filter((s) =>
        s.title.toLowerCase().includes(kw) ||
        s.situation.toLowerCase().includes(kw) ||
        s.tags.some((t) => t.toLowerCase().includes(kw))
      );
    }
    return list;
  }, [search, filterTopic]);

  return (
    <main className="px-4 pt-5 sm:px-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-ink-high">实战场景</h2>
          <p className="mt-1 text-xs text-ink-mid">30 个话题的真实项目案例 · STAR 面试话术</p>
        </div>
      </div>

      {/* 搜索 + 话题筛选 */}
      <div className="mt-4 flex gap-2">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-low" />
          <input
            className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 pl-9 pr-3 text-sm text-ink-high placeholder-ink-low outline-none focus:border-accent-cyan/40"
            placeholder="搜索场景、技术栈..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm text-ink-high outline-none focus:border-accent-cyan/40"
          value={filterTopic || ""}
          onChange={(e) => setFilterTopic(e.target.value ? Number(e.target.value) : null)}
        >
          <option value="">全部话题</option>
          {TOPICS.map((t) => (
            <option key={t.id} value={t.id}>{t.code} {t.name}</option>
          ))}
        </select>
      </div>

      {/* 列表 */}
      <div className="mt-4 space-y-3">
        {filtered.length === 0 && (
          <div className="py-20 text-center text-ink-mid">
            <BookOpen size={48} className="mx-auto text-ink-dim" />
            <p className="mt-4">没有匹配的场景，换个关键词试试</p>
          </div>
        )}
        {filtered.map((s) => {
          const topic = topicById(s.topicId);
          if (!topic) return null;
          const isOpen = expanded === s.id;
          return (
            <div key={s.id} className="overflow-hidden rounded-2xl border border-white/10 bg-bg-card">
              {/* Header */}
              <button
                onClick={() => setExpanded(isOpen ? null : s.id)}
                className="flex w-full items-center justify-between p-4 text-left"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-mono" style={{ backgroundColor: topic.color + "20", color: topic.color }}>
                      {topic.code}
                    </span>
                    <span className="text-sm font-semibold text-ink-high truncate">{s.title}</span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {s.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-ink-low">{tag}</span>
                    ))}
                    <span className="ml-auto text-[10px] text-ink-dim">难度 {"⭐".repeat(s.difficulty)}</span>
                  </div>
                </div>
                <div className="ml-3 shrink-0 text-ink-low">
                  {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
              </button>

              {/* Body */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-4 border-t border-white/10 px-4 pb-5 pt-4">
                      {/* STAR 四段 */}
                      <StepBlock icon={<MessageSquare size={14} />} color="text-accent-cyan" label="情境 (Situation)" content={<GlossaryTooltip text={s.situation} />} />
                      <StepBlock icon={<Target size={14} />} color="text-accent-purple" label="任务 (Task)" content={s.task} />
                      <StepBlock icon={<Wrench size={14} />} color="text-amber-400" label="行动 (Action)" content={<GlossaryTooltip text={s.action} />} />
                      <StepBlock icon={<Trophy size={14} />} color="text-green-400" label="结果 (Result)" content={s.result} />

                      {/* STAR 话术模板 */}
                      <div className="rounded-2xl border border-accent-amber/30 bg-accent-amber/5 p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-semibold text-amber-400">🎤 面试话术（STAR 模板）</span>
                        </div>
                        <p className="text-sm leading-relaxed text-ink-mid">
                          <GlossaryTooltip text={s.starTemplate} />
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <div className="mt-8 text-center text-[10px] text-ink-dim pb-4">
        共 {filtered.length} 个实战场景
      </div>
    </main>
  );
}

function StepBlock({ icon, color, label, content }: { icon: React.ReactNode; color: string; label: string; content: React.ReactNode }) {
  return (
    <div>
      <div className={`flex items-center gap-1.5 ${color} mb-1`}>
        {icon}
        <span className="text-xs font-semibold">{label}</span>
      </div>
      <p className="text-sm leading-relaxed text-ink-mid">{content}</p>
    </div>
  );
}
