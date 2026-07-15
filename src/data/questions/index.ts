import type { Question } from "@/types";
import { T01 } from "./t01";
import { T02 } from "./t02";
import { T03 } from "./t03";
import { T04 } from "./t04";
import { T05 } from "./t05";
import { T06 } from "./t06";
import { T07 } from "./t07";
import { T08 } from "./t08";
import { T09 } from "./t09";
import { T10 } from "./t10";
import { T11 } from "./t11";
import { T12 } from "./t12";
// 后续批次：t13..t30
import { T13 } from "./t13";
import { T14 } from "./t14";
import { T15 } from "./t15";
import { T16 } from "./t16";
import { T17 } from "./t17";
import { T18 } from "./t18";
import { T19 } from "./t19";
import { T20 } from "./t20";
import { T21 } from "./t21";
import { T22 } from "./t22";
import { T23 } from "./t23";
import { T24 } from "./t24";
import { T25 } from "./t25";
import { T26 } from "./t26";
import { T27 } from "./t27";
import { T28 } from "./t28";
import { T29 } from "./t29";
import { T30 } from "./t30";

import { TOPICS } from "@/data/topics";

export const ALL_QUESTIONS: Question[] = [
  ...T01, ...T02, ...T03, ...T04, ...T05, ...T06, ...T07, ...T08, ...T09, ...T10, ...T11, ...T12,
  ...T13, ...T14, ...T15, ...T16, ...T17, ...T18, ...T19, ...T20, ...T21, ...T22, ...T23, ...T24, ...T25, ...T26,
  ...T27, ...T28, ...T29, ...T30
];

export function getQuestionsByTopic(topicId: number): Question[] {
  return ALL_QUESTIONS.filter((q) => q.topicId === topicId);
}

export function getCodeQuestions(): Question[] {
  return ALL_QUESTIONS.filter((q) => q.type === "code");
}

export function getQuestionById(id: string): Question | undefined {
  return ALL_QUESTIONS.find((q) => q.id === id);
}

// 启动时同步每个话题的 totalQuestions
TOPICS.forEach((t) => {
  t.totalQuestions = getQuestionsByTopic(t.id).length;
});

export const TOTAL_QUESTIONS = ALL_QUESTIONS.length;
