import type { Question } from "@/types";

// 10 LangChain 框架
export const T10: Question[] = [
  {
    id: "t10-q01",
    topicId: 10,
    type: "single",
    difficulty: 1,
    question: "LangChain 的核心抽象是？",
    options: ["Chain / Runnable / LCEL", "Bean", "Servlet", "Controller"],
    answer: 0,
    tags: ["LangChain"],
    explanation: "Runnable + LCEL 是 LangChain v0.1+ 的核心，统一了 Chain/Model/Retriever。"
  },
  {
    id: "t10-q02",
    topicId: 10,
    type: "single",
    difficulty: 2,
    question: "LCEL 的 pipe 操作符相当于？",
    options: ["逻辑或", "compose 函数式组合", "赋值", "位运算"],
    answer: 1,
    tags: ["LCEL"],
    explanation: "A.pipe(B) 表示数据先经 A 处理再交给 B，函数式组合语义。"
  },
  {
    id: "t10-q03",
    topicId: 10,
    type: "single",
    difficulty: 3,
    question: "LangChain 的 Memory 主要解决？",
    options: ["磁盘加密", "跨轮对话状态管理", "模型训练", "GPU 调度"],
    answer: 1,
    tags: ["LangChain", "Memory"],
    explanation: "Memory 在 Chain 间传递历史，让模型具备上下文感知能力。"
  },
  {
    id: "t10-q04",
    topicId: 10,
    type: "multi",
    difficulty: 3,
    question: "LangChain 提供的主要组件有？",
    options: ["Models / Prompts", "Chains / LCEL", "Retrievers / VectorStores", "ORM 迁移"],
    answer: [0, 1, 2],
    tags: ["生态"],
    explanation: "ORM 迁移属于 SQLAlchemy 等 ORM 框架，非 LangChain 职责。"
  },
  {
    id: "t10-q05",
    topicId: 10,
    type: "judge",
    difficulty: 1,
    question: "LangChain 必须配合 OpenAI 才能使用。",
    answer: false,
    tags: ["LangChain"],
    explanation: "LangChain 是框架，集成多家模型供应商（OpenAI/Anthropic/通义/本地等）。"
  },
  {
    id: "t10-q06",
    topicId: 10,
    type: "code",
    difficulty: 2,
    lang: "javascript",
    question: "用 compose 函数模拟 LCEL pipe：pipe(f,g)(x) = g(f(x))。",
    template: "const pipe = (...fns) => x => /* TODO */;\nconst add1 = x => x + 1;\nconst mul2 = x => x * 2;\nconsole.log(pipe(add1, mul2)(3));",
    expected: ["8"],
    explanation: "解法：return fns.reduce((v, f) => f(v), x);  3+1=4 → 4*2=8。"
  }
];
