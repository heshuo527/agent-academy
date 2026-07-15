import type { Question } from "@/types";

// 14 多 Agent 协同
export const T14: Question[] = [
  {
    id: "t14-q01", topicId: 14, type: "single", difficulty: 2,
    question: "多 Agent 通信中 'Shared Intent' 的作用是？",
    options: ["让每个 Agent 随机行动", "通过共享目标/上下文协调各 Agent 行为", "减少 Token 消耗", "替代 LLM 推理"],
    answer: 1,
    tags: ["协同"], explanation: "Shared Intent 让每个 Agent 都能对齐全局目标，避免各自为政。"
  },
  {
    id: "t14-q02", topicId: 14, type: "single", difficulty: 2,
    question: "Supervisor 模式中 Supervisor 的职责是？",
    options: ["执行具体 Tool", "接收任务、协调子 Agent、汇总结果", "只负责日志", "替代用户交互"],
    answer: 1,
    tags: ["架构"], explanation: "Supervisor 是编排者，不做具体执行，只负责任务分发与结果聚合。"
  },
  {
    id: "t14-q03", topicId: 14, type: "single", difficulty: 3,
    question: "多 Agent 冲突解决策略通常不包括？",
    options: ["投票/仲裁", "优先级覆盖", "随机选一个", "基于上下文的语义排序"],
    answer: 2,
    tags: ["冲突"], explanation: "随机选择缺乏系统性，生产环境应基于语义或优先级解决冲突。"
  },
  {
    id: "t14-q04", topicId: 14, type: "multi", difficulty: 3,
    question: "多 Agent 协同系统的可扩展瓶颈包括？",
    options: ["Agent 数量指数增加通信开销", "共享消息队列的吞吐", "中央协调者的单点", "CSS 样式"],
    answer: [0, 1, 2],
    tags: ["扩展性"], explanation: "CSS 样式与系统扩展性无关。"
  },
  {
    id: "t14-q05", topicId: 14, type: "judge", difficulty: 1,
    question: "多 Agent 系统天然比单 Agent 更可靠。",
    answer: false,
    tags: ["基础"], explanation: "多 Agent 引入协调复杂度，需精心设计通信与冲突机制，否则更容易出错。"
  },
  {
    id: "t14-q06", topicId: 14, type: "code", difficulty: 3, lang: "javascript",
    question: "实现简单投票器：votes ['A','B','A','C','A'] → 返回多数票 A。",
    template: "function vote(results){\n  // TODO\n}\nconsole.log(vote(['A','B','A','C','A']));",
    expected: ["A"],
    explanation: "解法：return Object.entries(results.reduce((a,v)=>{a[v]=(a[v]||0)+1;return a;},{})).sort((a,b)=>b[1]-a[1])[0][0];"
  }
];
