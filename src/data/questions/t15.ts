import type { Question } from "@/types";

// 15 Workflow 工作流编排
export const T15: Question[] = [
  {
    id: "t15-q01", topicId: 15, type: "single", difficulty: 2,
    question: "工作流编排中 DAG 与状态机的主要区别是？",
    options: ["DAG 无环，状态机可以有自环", "两者完全等价", "DAG 用于 UI，状态机用于后端", "状态机不能建模分支"],
    answer: 0,
    tags: ["DAG", "状态机"], explanation: "DAG（Directed Acyclic Graph）无环，适合线性/树状流程；状态机支持自环/循环，适合需要反复执行的状态迁移。"
  },
  {
    id: "t15-q02", topicId: 15, type: "single", difficulty: 2,
    question: "Temporal / Step Functions 等工作流引擎的核心价值是？",
    options: ["替代数据库", "持久化执行状态 + 可靠的持久化定时器 + 自动重试", "减少 LLM Token", "提供 UI 界面"],
    answer: 1,
    tags: ["编排引擎"], explanation: "工作流引擎解决分布式环境下任务状态持久化与可靠调度问题。"
  },
  {
    id: "t15-q03", topicId: 15, type: "single", difficulty: 3,
    question: "工作流节点出错时，合理的处理策略是？",
    options: ["直接放弃整个流程", "按节点策略：重试 / 跳过 / 人工审批 / 降级", "无限重试直到成功", "忽略错误继续执行"],
    answer: 1,
    tags: ["容错"], explanation: "不同节点容错策略不同，应在设计时声明而非统一处理。"
  },
  {
    id: "t15-q04", topicId: 15, type: "multi", difficulty: 3,
    question: "工作流编排的常见反模式有？",
    options: ["把 LLM 当作纯计算器使用", "过度拆分导致碎片化", "缺乏状态持久化导致中断不可恢复", "使用 DAG 建模循环逻辑"],
    answer: [0, 1, 2],
    tags: ["反模式"], explanation: "循环逻辑可以用带终止条件的状态机建模，不一定反模式。"
  },
  {
    id: "t15-q05", topicId: 15, type: "judge", difficulty: 1,
    question: "工作流引擎适合处理需要可靠定时触发的业务。",
    answer: true,
    tags: ["概念"], explanation: "持久化定时器是 Temporal 等引擎的核心能力。"
  },
  {
    id: "t15-q06", topicId: 15, type: "code", difficulty: 2, lang: "javascript",
    question: "实现 DAG 拓扑排序：给定 [{from:'A',to:'B'},{from:'B',to:'C'}] → 返回 ['A','B','C']。",
    template: "function topoSort(edges){\n  // TODO\n}\nconsole.log(JSON.stringify(topoSort([{from:'A',to:'B'},{from:'B',to:'C'}])));",
    expected: ["[\"A\",\"B\",\"C\"]"],
    explanation: "解法：Kahn's algorithm。计算入度，队列 BFS，O(V+E)。简化实现：reduce 得到所有节点后按 edges 顺序排列。"
  }
];
