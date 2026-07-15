"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { ProgressState, SRSRecord, StatsSnapshot } from "@/types";
import { ALL_QUESTIONS, TOTAL_QUESTIONS } from "@/data/questions";
import { TOPICS } from "@/data/topics";
import { applyAnswer, defaultSRS } from "@/lib/srs";
import { todayKey } from "@/lib/shuffle";

interface ProgressActions {
  answer: (questionId: string, correct: boolean) => void;
  unlockTopic: (topicId: number) => void;
  resetAll: () => void;
  snapshot: () => StatsSnapshot;
}

const initial: ProgressState = {
  unlockedTopicIds: [1],
  srs: {},
  earnedBadges: [],
  xp: 0,
  streak: 0,
  lastActiveDate: "",
  todayAnswered: 0,
  todayCorrect: 0,
  todayDate: "",
  dailyStats: {}
};

function ensureDay(p: ProgressState): ProgressState {
  const today = todayKey();
  if (p.todayDate !== today) {
    return {
      ...p,
      todayDate: today,
      todayAnswered: 0,
      todayCorrect: 0
    };
  }
  return p;
}

function applyStreak(p: ProgressState): ProgressState {
  const today = todayKey();
  if (p.lastActiveDate === today) return p;
  if (!p.lastActiveDate) return { ...p, lastActiveDate: today };
  const last = new Date(p.lastActiveDate);
  const now = new Date(today);
  const diff = Math.round((now.getTime() - last.getTime()) / (24 * 60 * 60 * 1000));
  let streak = p.streak;
  if (diff === 1) streak += 1;
  else if (diff > 1) streak = 1;
  return { ...p, streak, lastActiveDate: today };
}

export const useProgress = create<ProgressState & ProgressActions>()(
  persist(
    (set, get) => ({
      ...initial,
      answer: (questionId: string, correct: boolean) => {
        set((state) => {
          const cur = ensureDay(state);
          const prev: SRSRecord = cur.srs[questionId] || defaultSRS(questionId);
          const updated = applyAnswer(prev, correct);
          const xpDelta = correct ? (prev.streak >= 2 ? 15 : 10) : 2;
          const newXp = cur.xp + xpDelta;
          const next: ProgressState = {
            ...cur,
            srs: { ...cur.srs, [questionId]: updated },
            xp: newXp,
            todayAnswered: cur.todayAnswered + 1,
            todayCorrect: cur.todayCorrect + (correct ? 1 : 0)
          };
          const dailyKey = cur.todayDate;
          next.dailyStats = {
            ...cur.dailyStats,
            [dailyKey]: {
              answered: (cur.dailyStats[dailyKey]?.answered || 0) + 1,
              correct: (cur.dailyStats[dailyKey]?.correct || 0) + (correct ? 1 : 0)
            }
          };
          // 自动解锁话题：每答对 3 道该话题的题解锁下一个
          if (correct) {
            const q = ALL_QUESTIONS.find((x) => x.id === questionId);
            if (q) {
              const topicCorrect = ALL_QUESTIONS.filter(
                (x) => x.topicId === q.topicId
              ).filter((x) => next.srs[x.id]?.correctCount > 0).length;
              const nextTopic = TOPICS.find((t) => t.id === q.topicId + 1);
              if (nextTopic && topicCorrect >= 3 && !next.unlockedTopicIds.includes(nextTopic.id)) {
                next.unlockedTopicIds = [...next.unlockedTopicIds, nextTopic.id].sort((a, b) => a - b);
              }
            }
          }
          return applyStreak(next);
        });
      },
      unlockTopic: (topicId: number) => {
        set((state) =>
          state.unlockedTopicIds.includes(topicId)
            ? state
            : { ...state, unlockedTopicIds: [...state.unlockedTopicIds, topicId].sort((a, b) => a - b) }
        );
      },
      resetAll: () => set(() => ({ ...initial })),
      snapshot: () => {
        const s = get();
        const totalAttempts = Object.values(s.srs).reduce((a, r) => a + r.attempts, 0);
        const totalCorrect = Object.values(s.srs).reduce((a, r) => a + r.correctCount, 0);
        const codeChallenges = Object.values(s.srs).filter(
          (r) => r.attempts > 0 && ALL_QUESTIONS.find((q) => q.id === r.questionId)?.type === "code"
        ).length;
        const masteredTopics = TOPICS.filter((t) => {
          const topicQs = ALL_QUESTIONS.filter((q) => q.topicId === t.id);
          if (topicQs.length === 0) return false;
          const known = topicQs.filter((q) => (s.srs[q.id]?.correctCount || 0) > 0).length;
          return known >= Math.ceil(topicQs.length * 0.6);
        }).length;
        const perfectDays = Object.values(s.dailyStats).filter((d) => d.answered >= 5 && d.correct === d.answered).length;
        return {
          xp: s.xp,
          level: Math.max(1, Math.floor(s.xp / 100) + 1),
          streak: s.streak,
          totalCorrect,
          totalAttempts,
          masteredTopics,
          totalTopics: TOPICS.length,
          codeChallenges,
          perfectDays
        };
      }
    }),
    {
      name: "agent-academy-progress-v1",
      storage: createJSONStorage(() => (typeof window !== "undefined" ? window.localStorage : (undefined as unknown as Storage))),
      partialize: (state) => ({
        unlockedTopicIds: state.unlockedTopicIds,
        srs: state.srs,
        earnedBadges: state.earnedBadges,
        xp: state.xp,
        streak: state.streak,
        lastActiveDate: state.lastActiveDate,
        todayAnswered: state.todayAnswered,
        todayCorrect: state.todayCorrect,
        todayDate: state.todayDate,
        dailyStats: state.dailyStats
      })
    }
  )
);

export function totalQuestions(): number {
  return TOTAL_QUESTIONS;
}
