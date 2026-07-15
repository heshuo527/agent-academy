import type { Question } from "@/types";

// 11 LangGraph 框架
export const T11: Question[] = [
  {
    id: "t11-q01",
    topicId: 11,
    type: "single",
    difficulty: 2,
    question: "LangGraph 的核心抽象是？",
    options: ["有向图 (StateGraph) + Node + Edge", "数据库表", "CSS 动画", "Web Worker"],
    answer: 0,
    tags: ["LangGraph"],
    explanation: "LangGraph 用状态机构建 Agent 流程，节点是函数，边决定下一步去向。"
  },
  {
    id: "t11-q02",
    topicId: 11,
    type: "single",
    difficulty: 2,
    question: "LangGraph 中 conditional edge 的作用是？",
    options: [
      "随机跳转",
      "根据状态动态决定下一节点",
      "终止图",
      "并行执行所有节点"
    ],
    answer: 1,
    tags: ["LangGraph"],
    explanation: "条件边让路由由 state 函数返回值决定，是分支/循环的关键。"
  },
  {
    id: "t11-q03",
    topicId: 11,
    type: "single",
    difficulty: 3,
    question: "LangGraph 的 Checkpointer 主要解决？",
    options: [
      "数据库连接池",
      "持久化 state，支持 time-travel 与断点续跑",
      "缓存静态资源",
      "压缩日志"
    ],
    answer: 1,
    tags: ["LangGraph"],
    explanation: "Checkpointer 持久化状态，支持 human-in-the-loop、回放与恢复。"
  },
  {
    id: "t11-q04",
    topicId: 11,
    type: "multi",
    difficulty: 3,
    question: "LangGraph 相对纯 Chain 的优势是？",
    options: [
      "天然支持循环",
      "状态显式可观察/可恢复",
      "细粒度分支控制",
      "必须使用 GPU"
    ],
    answer: [0, 1, 2],
    tags: ["LangGraph"],
    explanation: "GPU 不是 LangGraph 的前置条件。"
  },
  {
    id: "t11-q05",
    topicId: 11,
    type: "judge",
    difficulty: 1,
    question: "LangGraph 是 LangChain 团队推出的有状态编排框架。",
    answer: true,
    tags: ["LangGraph"],
    explanation: "LangGraph 由 LangChain 团队开发，是 LangChain 生态的状态化扩展。"
  },
  {
    id: "t11-q06",
    topicId: 11,
    type: "code",
    difficulty: 3,
    lang: "javascript",
    question: "实现简化 router：state.counter<3 走 nodeA，否则 nodeB，返回下一个节点名。",
    template: "function route(state){\n  // TODO\n}\nconsole.log(route({counter:1}));\nconsole.log(route({counter:5}));",
    expected: ["nodeA", "nodeB"],
    explanation: "解法：return state.counter<3?'nodeA':'nodeB';"
  }
];
