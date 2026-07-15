import type { Question } from "@/types";

// 17 记忆系统
export const T17: Question[] = [
  {
    id: "t17-q01", topicId: 17, type: "single", difficulty: 2,
    question: "Agent 中短期记忆的实现方式是？",
    options: ["写入向量数据库", "在当前上下文中保留最近 N 轮对话", "写入 Redis", "每次重启清空"],
    answer: 1,
    tags: ["记忆"], explanation: "短期记忆 = 当前上下文窗口中的对话历史，窗口关闭即消失。"
  },
  {
    id: "t17-q02", topicId: 17, type: "single", difficulty: 2,
    question: "长期记忆写入向量数据库后，检索方式是？",
    options: ["精确匹配 ID", "基于语义相似性向量检索", "全表扫描", "按时间倒序"],
    answer: 1,
    tags: ["长期记忆"], explanation: "长期记忆以 embedding 存储，检索依赖相似性向量搜索。"
  },
  {
    id: "t17-q03", topicId: 17, type: "single", difficulty: 3,
    question: "情景记忆（Episodic Memory）通常记录什么？",
    options: ["用户偏好标签", "Agent 与用户交互的完整历史片段", "Token 统计", "系统配置"],
    answer: 1,
    tags: ["情景记忆"], explanation: "Episodic Memory 存储可检索的交互历史片段，支撑'你上次问我...'类场景。"
  },
  {
    id: "t17-q04", topicId: 17, type: "multi", difficulty: 3,
    question: "记忆压缩（Memory Compaction）的常用策略有？",
    options: ["LLM 摘要历史对话", "保留关键实体与结论", "分层：详记近 N 轮 + 摘要远期", "无限追加不压缩"],
    answer: [0, 1, 2],
    tags: ["压缩"], explanation: "无限追加会撑爆上下文，压缩是必要策略。"
  },
  {
    id: "t17-q05", topicId: 17, type: "judge", difficulty: 1,
    question: "Agent 的记忆系统越完整越好。",
    answer: false,
    tags: ["记忆"], explanation: "过多记忆引入噪声且浪费 Token，应保留高价值信息。"
  },
  {
    id: "t17-q06", topicId: 17, type: "code", difficulty: 2, lang: "javascript",
    question: "实现 LRU 缓存：get/set，容量满时淘汰最久未用的。",
    template: "class LRUCache{\n  constructor(n){this.n=n;this.m=new Map();}\n  get(k){ /* TODO */ }\n  set(k,v){ /* TODO */ }\n}\nconst c=new LRUCache(2);c.set(1,1);c.set(2,2);console.log(c.get(1));c.set(3,3);console.log(c.get(2));",
    expected: ["1", "null"],
    explanation: "解法：Map 保证插入顺序。get 时 delete+set 更新顺序；set 时若超容量删第一个。"
  }
];
