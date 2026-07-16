import type { Question } from "@/types";

// 11 LangGraph 框架
export const T11: Question[] = [
  // ===== 概念级单选/判断 =====
  {
    id: "t11-q01",
    topicId: 11,
    type: "single",
    difficulty: 1,
    question: "LangGraph 的核心抽象是？",
    options: ["有向图 (StateGraph) + Node + Edge", "数据库表", "CSS 动画", "Web Worker"],
    answer: 0,
    tags: ["LangGraph"],
    explanation: "LangGraph 以 StateGraph 为核心，通过 Node（处理函数）和 Edge（路由）构建 Agent 流程。StateGraph 显式管理共享状态，节点执行产生新状态，边控制下一步走向。"
  },
  {
    id: "t11-q02",
    topicId: 11,
    type: "single",
    difficulty: 2,
    question: "LangGraph 中 conditional_edge 的返回值通常是什么？",
    options: [
      "一个随机数",
      "下一个目标节点的名称字符串或节点名列表",
      "State 对象的副本",
      "Promise<void>"
    ],
    answer: 1,
    tags: ["LangGraph"],
    explanation: "条件边函数接收当前 State，返回字符串（单目标）或字符串数组（多目标并行）。这个返回值直接决定图的下一步路由，是分支/循环的核心机制。"
  },
  {
    id: "t11-q03",
    topicId: 11,
    type: "judge",
    difficulty: 1,
    question: "LangGraph 的 State 是全局可变的，任意 Node 都可以直接修改它。",
    answer: true,
    tags: ["State"],
    explanation: "正确。LangGraph 的 State 在节点间流转，每个节点返回部分 state patch，LangGraph 自动合并（reducer）。这是它与纯函数式 Chain 的关键区别。"
  },
  // ===== 场景应用题 =====
  {
    id: "t11-q04",
    topicId: 11,
    type: "single",
    difficulty: 3,
    question: "你要实现一个「反思-重写」Agent：生成 → 自我批评 → 如果通过则结束，否则回到生成。最适合用 LangGraph 的什么机制？",
    options: [
      "直线 Chain，顺序执行即可",
      "conditional_edge 检查质量 → 合格走 END，不合格走回生成节点",
      "用 parallel node 同时生成多个版本",
      "用 subgraph 嵌套"
    ],
    answer: 1,
    tags: ["LangGraph", "循环"],
    explanation: "反思-重写本质是带退出条件的循环。conditional_edge 检查 state 中的评分，合格路由到 END，不合格路由回生成节点，实现闭环迭代。subgraph 适合封装子流程，不是解决循环。"
  },
  {
    id: "t11-q05",
    topicId: 11,
    type: "single",
    difficulty: 3,
    question: "你在用 LangGraph 的 Checkpointer 做 human-in-the-loop。用户审批后，Agent 应该从哪里继续？",
    options: [
      "从头重新执行整个图",
      "从审批节点之后继续，因为 Checkpointer 保存了之前所有状态",
      "从图的第一个节点重新执行",
      "手动指定任意节点重新开始"
    ],
    answer: 1,
    tags: ["Checkpointer"],
    explanation: "Checkpointer 持久化了中断点的完整 State。用户审批后，Agent 从断点恢复执行，不需要重跑前面的节点。这就是「断点续跑」的核心价值。"
  },
  {
    id: "t11-q06",
    topicId: 11,
    type: "multi",
    difficulty: 4,
    question: "一个客服 Agent 的 LangGraph 图中有节点 query_db、call_api、respond。以下哪些场景适合用 conditional_edge？",
    options: [
      "根据用户意图（退款/查询/投诉）路由到不同处理节点",
      "检查 API 返回的 status 决定是否需要重试",
      "query_db 返回空结果时跳转到 fallback 节点",
      "所有节点执行完后自动结束"
    ],
    answer: [0, 1, 2],
    tags: ["LangGraph", "路由"],
    explanation: "conditional_edge 用于动态路由决策。选项 0-2 都需要根据运行时状态决定去向。选项 4 是固定的 END edge，不需要条件判断。"
  },
  {
    id: "t11-q07",
    topicId: 11,
    type: "single",
    difficulty: 4,
    question: "你设计了一个同时调用多个 API 再汇总的 Agent。LangGraph 中实现这个的正确方式是？",
    options: [
      "用 for 循环依次调用",
      "用 parallel node 同时分发，再用 reducer 合并结果到 State",
      "把 API 调用写在 conditional_edge 里",
      "在单个 node 里用 Promise.all"
    ],
    answer: 1,
    tags: ["LangGraph", "并行"],
    explanation: "LangGraph 的 parallel node 支持将多个节点同时调度，它们的输出通过 State 的 reducer 自动合并（如 append 到同一个列表）。这比在单个 node 内 Promise.all 更可观测、可中断、可单独重试。"
  },
  // ===== 坑点/反模式题 =====
  {
    id: "t11-q08",
    topicId: 11,
    type: "single",
    difficulty: 4,
    question: "在 LangGraph 的节点函数中直接调用 LLM 而不通过 Tool 机制，主要风险是？",
    options: [
      "代码更长",
      "失去 Tool 的可观测性、重试、超时和日志追踪能力",
      "执行变慢",
      "LLM 会拒绝回答"
    ],
    answer: 1,
    tags: ["反模式"],
    explanation: "在节点内裸调 LLM 绕过 Harness 层，等于放弃了超时控制、调用追踪、优雅降级等工程保障。生产环境务必通过 Tool 包装器调 LLM。"
  },
  {
    id: "t11-q09",
    topicId: 11,
    type: "single",
    difficulty: 4,
    question: "一个开发者把所有业务逻辑都塞进单个 LangGraph node 里。这种做法的最大问题是？",
    options: [
      "代码太长不好看",
      "失去图的细粒度控制：无法单独重试、并行、观测每个子步骤",
      "TypeScript 类型会报错",
      "需要更多内存"
    ],
    answer: 1,
    tags: ["反模式"],
    explanation: "LangGraph 的价值在于节点级别的控制——每个节点可以单独重试、观测、中断、并行。把所有逻辑塞进一个节点等于放弃这些能力，退化为普通脚本。"
  },
  {
    id: "t11-q10",
    topicId: 11,
    type: "multi",
    difficulty: 5,
    question: "以下哪些是 LangGraph 生产部署的常见坑点？",
    options: [
      "State 中放了大对象（如完整文档）导致 Checkpointer 序列化慢",
      "conditional_edge 内部做了有副作用的 I/O 操作",
      "没有为 Node 设置单独的超时，一个慢 Node 拖垮整个图",
      "图的节点太多导致可视化困难"
    ],
    answer: [0, 1, 2],
    tags: ["坑点"],
    explanation: "State 大数据导致 Checkpointer 性能问题；conditional_edge 应纯净、幂等，不应有 I/O 副作用；节点应分级超时。可视化困难不是工程坑点，而是 UX 问题。"
  },
  // ===== 代码题 =====
  {
    id: "t11-q11",
    topicId: 11,
    type: "code",
    difficulty: 4,
    lang: "javascript",
    question: "实现 LangGraph 的条件边路由函数。State 包含 {intent, confidence, retryCount}。路由规则：retryCount > 3 → '__end__'；intent 为 'refund' 且 confidence >= 0.7 → 'refundHandler'；intent 为 'query' → 'queryHandler'；其他 → 'fallback'。",
    template: `// 条件边路由函数：根据 state 选择下一节点名
function route(state) {
  // TODO: 实现路由逻辑
}

// 测试用例
console.log(route({ intent: 'refund', confidence: 0.8, retryCount: 0 }));
console.log(route({ intent: 'query', confidence: 0.5, retryCount: 0 }));
console.log(route({ intent: 'refund', confidence: 0.5, retryCount: 0 }));
console.log(route({ intent: 'unknown', confidence: 0.9, retryCount: 4 }));
console.log(route({ intent: 'unknown', confidence: 0.9, retryCount: 0 }));`,
    expected: ["refundHandler", "queryHandler", "fallback", "__end__", "fallback"],
    explanation: "LangGraph 条件边路由的核心：先检查终止条件（retryCount），再按 intent + confidence 分支，最后兜底 fallback。路由函数必须是纯函数，不应有副作用。返回 '__end__' 表示图终止。"
  },
  {
    id: "t11-q12",
    topicId: 11,
    type: "code",
    difficulty: 5,
    lang: "javascript",
    question: "实现 Agent 节点的 State reducer：合并并行 Tool 调用的结果。每个 Tool 返回 {toolName, result}，reducer 需要将结果追加到 state.toolResults 数组并去重（同名 Tool 只保留最新的结果）。",
    template: `// State reducer：合并并行 Tool 调用结果
function toolResultsReducer(state, update) {
  // state.toolResults = [{toolName, result}, ...]
  // update.toolResults = [{toolName, result}, ...]
  // TODO: 合并并去重（同名 tool 保留最新）
}

const state = { toolResults: [{ toolName: 'search', result: 'old' }] };
const update = { toolResults: [
  { toolName: 'search', result: 'new' },
  { toolName: 'calc', result: '42' }
] };
const merged = toolResultsReducer(state, update);
console.log(JSON.stringify(merged.toolResults));`,
    expected: ["[{\"toolName\":\"search\",\"result\":\"new\"},{\"toolName\":\"calc\",\"result\":\"42\"}]"],
    explanation: "Reducer 是 LangGraph State 更新的核心机制。并行节点可能同时写入同一字段，reducer 需要处理合并逻辑。这里用 Map 按 toolName 去重（后覆盖前），再转回数组，是 Agent 并行调用的常见模式。"
  }
];
