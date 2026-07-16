import type { Question } from "@/types";

// 15 Workflow 工作流编排
export const T15: Question[] = [
  // ===== 概念级单选/判断 =====
  {
    id: "t15-q01",
    topicId: 15,
    type: "single",
    difficulty: 1,
    question: "DAG（有向无环图）与状态机在工作流编排中的关键区别是？",
    options: [
      "DAG 无环，适合线性/树状流程；状态机支持自环，适合有循环的流程",
      "两者完全等价可以互换",
      "DAG 只用于前端，状态机只用于后端",
      "状态机不能表达分支"
    ],
    answer: 0,
    tags: ["DAG", "状态机"],
    explanation: "DAG 的核心约束是无环，这对 Task 依赖建模非常重要（有环 = 死锁）。状态机允许节点自环和任意迁移，适合有循环等待或反复尝试的场景（如 Human-in-the-loop 审批）。"
  },
  {
    id: "t15-q02",
    topicId: 15,
    type: "single",
    difficulty: 2,
    question: "Temporal / Step Functions 等工作流引擎的核心价值在于？",
    options: [
      "替代 LLM 推理",
      "持久化执行状态 + 可靠的定时器 + 自动重试 + 补偿事务",
      "减少代码量",
      "提供图形化界面"
    ],
    answer: 1,
    tags: ["编排引擎"],
    explanation: "工作流引擎解决的核心问题：分布式环境下的状态持久化（进程崩了状态不丢）、可靠定时器（秒级精度）、失败重试 + 补偿（Saga 模式）。这些是手写编排代码极易出错的地方。"
  },
  {
    id: "t15-q03",
    topicId: 15,
    type: "judge",
    difficulty: 1,
    question: "工作流引擎适合处理需要可靠定时触发的长时运行业务流程。",
    answer: true,
    tags: ["概念"],
    explanation: "正确。Temporal 等引擎的持久化定时器可以在进程重启后仍然准确触发，这是手写 setTimeout + 数据库轮询无法可靠做到的。"
  },
  // ===== 场景应用题 =====
  {
    id: "t15-q04",
    topicId: 15,
    type: "single",
    difficulty: 3,
    question: "一个工作流：数据采集 → 清洗 → 分析 → 报告。清洗步骤耗时不稳定（5s-5min），分析依赖清洗的完整输出。以下哪种设计最合理？",
    options: [
      "分析步骤轮询检查清洗是否完成",
      "清洗完成后发送事件/消息，触发分析步骤执行",
      "设置固定 3 分钟延迟后执行分析",
      "跳过清洗直接分析"
    ],
    answer: 1,
    tags: ["编排模式"],
    explanation: "事件驱动触发是解耦耗时步骤的最佳实践。轮询浪费资源，固定延迟在耗时波动时不可靠（短了数据不全，长了浪费）。事件机制精确表达「A 完成 → B 开始」的依赖关系。"
  },
  {
    id: "t15-q05",
    topicId: 15,
    type: "multi",
    difficulty: 3,
    question: "你设计了一个 Agent 工作流：LLM 生成代码 → 安全检查 → 沙箱执行 → 收集结果。以下哪些节点出错时应该走不同的处理路径？",
    options: [
      "安全检查发现致命漏洞 → 终止流程并通知用户",
      "沙箱执行超时 → 重试一次，再次超时则降级为静态分析",
      "LLM 生成失败 → 自动重试 3 次",
      "所有错误统一忽略继续执行"
    ],
    answer: [0, 1, 2],
    tags: ["容错"],
    explanation: "不同节点的错误语义完全不同：安全失败是硬性终止，超时可能重试，模型失败可重试。工作流需要为每个节点声明独立的容错策略（retry/skip/fail/compensate），而非统一处理。"
  },
  {
    id: "t15-q06",
    topicId: 15,
    type: "single",
    difficulty: 4,
    question: "你的工作流中有一个全局计数器（如剩余调用配额），多个并行 Task 都会递减它。如何保证正确性？",
    options: [
      "全局变量直接 --，JavaScript 是单线程的没问题",
      "用原子操作或分布式锁保护计数器的读写",
      "让每个 Task 自己独立计数最后汇总",
      "不用计数器，去掉配额限制"
    ],
    answer: 1,
    tags: ["并发"],
    explanation: "工作流节点可能运行在不同进程/机器上，不是单线程环境。全局计数器的递减需要原子 CAS 操作或分布式锁保护。独立计数后汇总会延迟发现配额超限。"
  },
  {
    id: "t15-q07",
    topicId: 15,
    type: "multi",
    difficulty: 4,
    question: "以下哪些场景适合用工作流引擎的「补偿事务（Saga）」模式？",
    options: [
      "Agent 预订机票后需要取消 → 发取消请求 + 退款",
      "Agent 创建了数据库记录后发现前置校验失败 → 删除该记录",
      "Agent 发送了通知邮件后发现内容有误 → 发送更正邮件",
      "Agent 完成了纯计算任务 → 删除计算结果重新计算"
    ],
    answer: [0, 1, 2],
    tags: ["Saga"],
    explanation: "Saga 模式的核心：当工作流某步失败时，为已执行的步骤执行「补偿操作」回退副作用。纯计算没有外部副作用，不需要补偿。发送更正邮件是邮件步骤的补偿操作。"
  },
  // ===== 坑点/反模式题 =====
  {
    id: "t15-q08",
    topicId: 15,
    type: "single",
    difficulty: 4,
    question: "一个 Agent 工作流用数据库行锁实现任务互斥。随着 QPS 增长，大量请求争抢同一行锁导致数据库 CPU 飙高。正确的优化方向是？",
    options: [
      "加大数据库实例规格",
      "用 Redis 分布式锁 + 任务分片（按 user_id hash），减少争抢粒度",
      "去掉互斥逻辑，让所有请求并发执行",
      "把工作流改成单线程串行"
    ],
    answer: 1,
    tags: ["性能"],
    explanation: "行锁争抢的根因是锁粒度太粗。用 Redis 实现细粒度锁（per-user 或 per-task-type），配合任务分片，可以把争抢分散到多个 key。这是分布式锁的高频优化模式。"
  },
  {
    id: "t15-q09",
    topicId: 15,
    type: "single",
    difficulty: 4,
    question: "开发者在工作流中写了「如果 API 调用失败 → 重试 100 次」的死循环式重试逻辑。这种做法的最大风险是？",
    options: [
      "代码太长",
      "下游服务可能已经被打挂，无限重试会持续施压造成雪崩",
      "LLM 会报错",
      "日志文件变大"
    ],
    answer: 1,
    tags: ["反模式"],
    explanation: "无限重试 = 对下游服务的 DDoS。正确做法：有限重试（如 3 次）+ 指数退避 + 熔断器（连续失败 N 次后暂停一段时间）。熔断保护下游，也保护自己不被下游拖死。"
  },
  {
    id: "t15-q10",
    topicId: 15,
    type: "multi",
    difficulty: 5,
    question: "以下哪些是手动编排代码（不用工作流引擎）在生产中的常见翻车点？",
    options: [
      "进程重启后，内存中的任务状态丢失，不知道哪些任务已完成",
      "setTimeout 的定时任务在进程重启后不再触发",
      "并发任务的执行顺序不确定，但代码假设了固定顺序",
      "任务执行到一半崩溃，没有记录断点导致无法续跑"
    ],
    answer: [0, 1, 2, 3],
    tags: ["反模式"],
    explanation: "全部是手动编排的经典故障。这些正是工作流引擎（Temporal/Cadence）通过持久化状态、可靠定时器、确定性重放等技术解决的问题。"
  },
  // ===== 代码题 =====
  {
    id: "t15-q11",
    topicId: 15,
    type: "code",
    difficulty: 4,
    lang: "javascript",
    question: "实现 DAG 拓扑排序（Kahn 算法）。输入边列表 [{from, to}, ...]，返回拓扑排序结果数组。如果有环（无法排序所有节点），返回 null。",
    template: `// DAG 拓扑排序（Kahn 算法）
function topoSort(edges) {
  // edges: [{from, to}, ...]
  // TODO: 返回排序后的节点数组，有环返回 null
}

// 测试
const dag1 = [{from:'A',to:'B'},{from:'B',to:'C'},{from:'A',to:'C'}];
console.log(JSON.stringify(topoSort(dag1)));

const hasCycle = [{from:'A',to:'B'},{from:'B',to:'C'},{from:'C',to:'A'}];
console.log(topoSort(hasCycle));

const complex = [{from:'compile',to:'test'},{from:'lint',to:'test'},{from:'init',to:'compile'},{from:'init',to:'lint'}];
console.log(JSON.stringify(topoSort(complex)));`,
    expected: ["[\"A\",\"B\",\"C\"]", "null", "[\"init\",\"compile\",\"lint\",\"test\"]"],
    explanation: "Kahn 算法：1) 计算每个节点的入度；2) 入度为 0 的节点入队；3) 出队时减少邻居入度，新 0 入队；4) 若排序结果长度 != 总节点数则存在环。这是工作流引擎调度 DAG Task 的基础算法。"
  },
  {
    id: "t15-q12",
    topicId: 15,
    type: "code",
    difficulty: 5,
    lang: "javascript",
    question: "实现 DAG 并行执行器。给定 DAG 的边列表和各节点的异步执行函数（nodeRunners），按拓扑顺序并行执行（无依赖的节点可同时执行），返回所有节点的执行结果。",
    template: `// DAG 并行执行器
async function executeDAG(edges, nodeRunners) {
  // edges: [{from, to}, ...]
  // nodeRunners: {[nodeId]: async () => result}
  // TODO: 拓扑排序 + 按层级并行执行
  // 返回 {[nodeId]: result}
}

// 测试
const edges = [
  {from:'A',to:'C'},{from:'B',to:'C'},{from:'C',to:'D'}
];
const runners = {
  A: async () => { await sleep(50); return 'a-result'; },
  B: async () => { await sleep(30); return 'b-result'; },
  C: async () => { await sleep(10); return 'c-result'; },
  D: async () => { await sleep(10); return 'd-result'; },
};
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

(async () => {
  const results = await executeDAG(edges, runners);
  console.log(JSON.stringify(Object.keys(results).sort()));
  console.log(results['D']);
})();`,
    expected: ["[\"A\",\"B\",\"C\",\"D\"]", "d-result"],
    explanation: "DAG 并行执行器是工作流引擎的核心。算法：1) 拓扑分层（BFS），每层节点可并行执行；2) 层间严格串行（等上层全部完成）；3) 单节点失败时传播错误。生产环境中还需加入超时控制和失败补偿。"
  }
];
