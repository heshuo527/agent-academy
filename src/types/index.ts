// 全局类型定义。题目、用户进度、徽章、话题共用。

export type QuestionType = "single" | "multi" | "judge" | "fill" | "code";

export type Difficulty = 1 | 2 | 3 | 4 | 5;

export interface BaseQuestion {
  id: string;
  topicId: number;
  type: QuestionType;
  difficulty: Difficulty;
  question: string;
  tags?: string[];
  explanation: string;
}

export interface SingleChoiceQuestion extends BaseQuestion {
  type: "single";
  options: string[];
  answer: number; // index
}

export interface MultiChoiceQuestion extends BaseQuestion {
  type: "multi";
  options: string[];
  answer: number[]; // indices
}

export interface JudgeQuestion extends BaseQuestion {
  type: "judge";
  answer: boolean;
}

export interface FillQuestion extends BaseQuestion {
  type: "fill";
  // 多个空按顺序填入，accept 数组大小 = blanks 数量
  blanks: string[]; // placeholder 提示，如 ["协议版本号"]
  answer: string[];
}

export interface CodeQuestion extends BaseQuestion {
  type: "code";
  lang: "javascript" | "python";
  template: string;
  // 评判方式：expected 输出（顺序匹配 console.log 输出）或 predicate 函数名
  expected?: string[];
  // JS 题目的代码会在 Web Worker 跑，Python 静态判定
  answer?: string;
}

export type Question =
  | SingleChoiceQuestion
  | MultiChoiceQuestion
  | JudgeQuestion
  | FillQuestion
  | CodeQuestion;

export interface Topic {
  id: number;
  code: string; // t01..t30
  name: string;
  enName: string;
  category: "foundation" | "core" | "engineering" | "advanced";
  icon: string; // lucide-react icon name
  color: string; // hex
  description: string;
  totalQuestions: number;
}

export interface SRSRecord {
  questionId: string;
  // 间隔重复：下一次复习时间（epoch ms）
  nextReviewAt: number;
  // 连续答对次数
  streak: number;
  // 难度因子（越大越简单）
  ease: number;
  // 最后答题时间
  lastAnsweredAt: number;
  // 最后结果
  lastCorrect: boolean;
  // 总尝试次数
  attempts: number;
  // 总正确次数
  correctCount: number;
}

export interface Badge {
  id: string;
  name: string;
  icon: string; // lucide-react name
  description: string;
  condition: (stats: StatsSnapshot) => boolean;
}

export interface StatsSnapshot {
  xp: number;
  level: number;
  streak: number;
  totalCorrect: number;
  totalAttempts: number;
  masteredTopics: number;
  totalTopics: number;
  codeChallenges: number;
  perfectDays: number;
}

export interface ProgressState {
  // 话题解锁进度
  unlockedTopicIds: number[];
  // SRS 记录表（key = questionId）
  srs: Record<string, SRSRecord>;
  // 已获得徽章
  earnedBadges: string[];
  // 总 XP
  xp: number;
  // 连续打卡天数
  streak: number;
  // 上次活跃日期（YYYY-MM-DD）
  lastActiveDate: string;
  // 今日已答题目数
  todayAnswered: number;
  todayCorrect: number;
  todayDate: string;
  // 历史每日统计
  dailyStats: Record<string, { answered: number; correct: number }>;
}
