// 极简 SM-2 风格间隔重复算法。
// ease 初始 2.5，答对 +0.1，答错 -0.2（不低于 1.3）
// 答对：streak += 1；答错：streak = 0
// 间隔 = ease * 2^(streak-1) 天（streak=1 即 ease 天），封顶 30 天
import type { SRSRecord } from "@/types";

const DAY_MS = 24 * 60 * 60 * 1000;

export function defaultSRS(questionId: string): SRSRecord {
  return {
    questionId,
    nextReviewAt: 0,
    streak: 0,
    ease: 2.5,
    lastAnsweredAt: 0,
    lastCorrect: false,
    attempts: 0,
    correctCount: 0
  };
}

export function applyAnswer(record: SRSRecord, correct: boolean, now: number = Date.now()): SRSRecord {
  const attempts = record.attempts + 1;
  const correctCount = record.correctCount + (correct ? 1 : 0);
  const ease = Math.max(1.3, record.ease + (correct ? 0.1 : -0.2));
  const streak = correct ? record.streak + 1 : 0;
  // streak=1 -> ease 天, streak=2 -> ease*2 天 ... 封顶 30 天
  const intervalDays = streak === 0 ? 0 : Math.min(30, Math.round(ease * Math.pow(2, streak - 1)));
  return {
    ...record,
    streak,
    ease,
    attempts,
    correctCount,
    lastAnsweredAt: now,
    lastCorrect: correct,
    nextReviewAt: now + intervalDays * DAY_MS
  };
}

export function isDue(record: SRSRecord, now: number = Date.now()): boolean {
  if (record.attempts === 0) return false; // 从未答过不出现在复习列表
  return record.nextReviewAt <= now;
}

export function sortByDue(records: SRSRecord[], now: number = Date.now()): SRSRecord[] {
  return [...records].sort((a, b) => {
    const aOverdue = a.nextReviewAt < now ? -1 : 1;
    const bOverdue = b.nextReviewAt < now ? -1 : 1;
    if (aOverdue !== bOverdue) return aOverdue - bOverdue;
    return a.nextReviewAt - b.nextReviewAt;
  });
}
