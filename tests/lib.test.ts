import { describe, it, expect } from "vitest";
import { applyAnswer, isDue, defaultSRS } from "@/lib/srs";
import { shuffle, todayKey, diffDays } from "@/lib/shuffle";
import { calcLevel, pct } from "@/lib/format";

describe("SRS", () => {
  it("applyAnswer correct: increases streak", () => {
    const r = defaultSRS("q1");
    const u = applyAnswer(r, true, 1000);
    expect(u.streak).toBe(1);
    expect(u.correctCount).toBe(1);
    expect(u.nextReviewAt).toBeGreaterThan(1000);
  });
  it("applyAnswer wrong: resets streak", () => {
    const r = { ...defaultSRS("q1"), streak: 3 };
    const u = applyAnswer(r, false, 1000);
    expect(u.streak).toBe(0);
    expect(u.correctCount).toBe(0);
  });
  it("isDue returns true only when review time passed", () => {
    const r = { ...defaultSRS("q1"), attempts: 1, nextReviewAt: Date.now() - 1000 };
    expect(isDue(r)).toBe(true);
    const r2 = { ...defaultSRS("q1"), attempts: 1, nextReviewAt: Date.now() + 1000000 };
    expect(isDue(r2)).toBe(false);
  });
});

describe("Shuffle", () => {
  it("shuffle returns array of same length", () => {
    const arr = [1, 2, 3, 4, 5];
    const s = shuffle(arr);
    expect(s.length).toBe(5);
    expect([...s].sort()).toEqual(arr);
  });
  it("shuffle with seed is deterministic", () => {
    const arr = [1, 2, 3, 4, 5];
    const a = shuffle(arr, 42);
    const b = shuffle([...arr], 42);
    expect(a).toEqual(b);
  });
  it("todayKey format", () => {
    const k = todayKey(new Date("2025-01-15"));
    expect(k).toBe("2025-01-15");
  });
});

describe("Format", () => {
  it("calcLevel increases level by XP", () => {
    const l1 = calcLevel(0);
    const l2 = calcLevel(150);
    expect(l2.level).toBeGreaterThan(l1.level);
  });
  it("pct returns 0 for zero whole", () => {
    expect(pct(5, 0)).toBe(0);
  });
});
