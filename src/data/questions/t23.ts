import type { Question } from "@/types";

// 23 可观测性
export const T23: Question[] = [
  {
    id: "t23-q01", topicId: 23, type: "single", difficulty: 2,
    question: "Agent 可观测性三大支柱（Three Pillars）是什么？",
    options: ["Metrics、Traces、Logs", "CPU、Memory、Disk", "输入、输出、延迟", "Token、请求数、用户数"],
    answer: 0,
    tags: ["基础概念"],
    explanation: "Metrics 提供聚合量化指标（如 P99 延迟），Traces 串联单次请求的完整调用链，Logs 记录离散事件详情。三者互补构成完整的可观测性体系。"
  },
  {
    id: "t23-q02", topicId: 23, type: "single", difficulty: 2,
    question: "在 Agent 系统中，一个 Trace（链路）通常包含哪些 Span？",
    options: ["User Request → LLM Call → Tool Call → Tool Result → LLM Call → Response", "仅数据库查询", "仅网络请求", "仅前端渲染"],
    answer: 0,
    tags: ["Trace", "概念"],
    explanation: "Agent 的每次请求会触发多个 Span：用户请求入口、LLM API 调用、Tool 执行（可能包含多个子 Tool）、二次 LLM 推理（带 Tool 结果）、最终响应。每个 Span 记录耗时、输入输出、状态。"
  },
  {
    id: "t23-q03", topicId: 23, type: "single", difficulty: 3,
    question: "OpenTelemetry 在 Agent 可观测性中的核心价值是什么？",
    options: ["负责模型训练", "提供厂商无关的 traces/metrics/logs 采集标准和 SDK", "替代 LangSmith", "只用于前端监控"],
    answer: 1,
    tags: ["OTel"],
    explanation: "OpenTelemetry 是 CNCF 孵化项目，定义了统一的可观测性数据采集协议。Agent 框架集成 OTel 后可以无缝对接 Jaeger、Grafana、Datadog 等任意后端，避免被单一监控厂商锁定。"
  },
  {
    id: "t23-q04", topicId: 23, type: "judge", difficulty: 1,
    question: "可观测性只需要在生产环境配置，开发和测试阶段不需要。",
    answer: false,
    tags: ["可观测性"],
    explanation: "开发阶段埋点能提前发现 N+1 查询、Token 浪费、Tool 调用链异常等问题。在生产环境才第一次查看 Trace 往往意味着排查成本和 MTTR 大幅增加。"
  },
  {
    id: "t23-q05", topicId: 23, type: "single", difficulty: 3,
    question: "某 Agent 的 Token 消耗突然翻倍，但 QPS 未变化。最可能的原因是？",
    options: ["用户数增加", "Prompt 模板意外包含了大量上下文（如 RAG 召回了过长文档）", "模型升级", "网络延迟增加"],
    answer: 1,
    tags: ["场景", "成本"],
    explanation: "QPS 不变但 Token 翻倍，说明单次请求的 Token 消耗增加。常见根因是被注入过多上下文（如 RAG chunk 数配置错误、对话历史未做截断），导致每次 LLM 调用的 input_tokens 暴增。"
  },
  {
    id: "t23-q06", topicId: 23, type: "multi", difficulty: 3,
    question: "Agent 系统应设置哪些关键告警？",
    options: ["LLM API 调用失败率 > 5%", "Tool 调用超时率 > 10%", "单 session Token 消耗超过预设上限（如 50K）", "所有 4xx 错误都告警"],
    answer: [0, 1, 2],
    tags: ["场景", "告警"],
    explanation: "4xx 错误中很多是预期的客户端错误（如参数校验失败），不需要告警。关键告警应聚焦在服务质量（失败率、超时率）和成本异常（Token 暴涨）上。"
  },
  {
    id: "t23-q07", topicId: 23, type: "single", difficulty: 4,
    question: "在实现按 session 归因 Token 消耗时，你把 token 计数写在 LLM 调用的 response 回调中，但发现多个并发的 Agent step 共用同一 session 时计数错乱。原因是什么？",
    options: ["闭包捕获了错误的变量引用，应使用 session 维度的原子累加器", "并发无法处理", "Token 计数不对", "SDK bug"],
    answer: 0,
    tags: ["场景", "并发"],
    explanation: "Node.js 单线程但事件循环中多个异步 step 可能交错执行。如果 token 计数写在闭包中使用局部变量累加，会出现竞态。正确做法是用 Map<sessionId, AtomicCounter> 配合互斥或数据库的原子更新（如 MongoDB $inc）。"
  },
  {
    id: "t23-q08", topicId: 23, type: "multi", difficulty: 4,
    question: "以下哪些是 Agent 可观测性实施中的常见坑？",
    options: ["只记录了 LLM 调用延迟，忽略了 Tool 执行耗时，导致无法定位瓶颈", "日志中打印了完整的 LLM 响应内容，导致敏感信息泄露和日志存储暴涨", "使用 console.log 代替结构化日志，无法按字段检索和聚合", "把所有 Span 都标记为同一种类型，失去了 Trace 的分层价值"],
    answer: [0, 1, 2, 3],
    tags: ["坑点"],
    explanation: "四个选项全是现实中的高频翻车点。Tool 耗时往往占总延迟大头却容易被忽略；LLM 响应可能含用户 PII；console.log 不可检索且输出到 stdout 无持久化；Span 类型缺失让 Trace 变成平铺列表而失去了调用链分析能力。"
  },
  {
    id: "t23-q09", topicId: 23, type: "judge", difficulty: 2,
    question: "在 Agent 系统中，每个 Tool 调用的输入参数和返回结果都应该记录到 Trace 的 Span Attributes 中以便排查问题。",
    answer: true,
    tags: ["最佳实践"],
    explanation: "Tool 的输入输出是排查「Agent 为什么调错了 Tool」「为什么 Tool 返回了异常结果」的关键信息。但需要注意对敏感参数做脱敏处理（如 API key、用户手机号等），避免将敏感数据写入日志系统。"
  },
  {
    id: "t23-q10", topicId: 23, type: "single", difficulty: 4,
    question: "使用 LangSmith / LangFuse 等 Agent 可观测性平台时，哪种行为会导致成本失控？",
    options: ["按 session 归因", "把每次 LLM 调用的完整 prompt（含 100 页 RAG 文档）作为 trace metadata 上传", "只记录 metadata", "使用采样"],
    answer: 1,
    tags: ["反模式", "成本"],
    explanation: "可观测性平台通常按事件量或数据量计费。如果把每次 LLM 调用的完整 prompt（可能数万 tokens）上传为 trace metadata，会产生巨大的存储和传输成本。应该只记录 prompt 的哈希、长度或摘要。"
  },
  {
    id: "t23-q11", topicId: 23, type: "code", difficulty: 4, lang: "javascript",
    question: "实现 Token 消耗追踪器：封装 TokenTracker 类，支持按 sessionId 归因累计 input/output tokens 和成本（$0.01/1K input，$0.03/1K output）。要求线程安全（使用 Map 存储），提供 getUsage(sessionId) 和 reset(sessionId) 方法。",
    template: `class TokenTracker {
  constructor() {
    this.sessions = new Map(); // Map<sessionId, { input, output }>
  }
  track(sessionId, usage) {
    // usage: { inputTokens: number, outputTokens: number }
    // TODO: 按 sessionId 累加 input/output tokens
  }
  getUsage(sessionId) {
    // TODO: 返回 { inputTokens, outputTokens, cost }
    // cost = inputTokens/1000 * 0.01 + outputTokens/1000 * 0.03
  }
  getTotalCost(sessionId) {
    // TODO: 返回该 session 的总成本，保留 4 位小数
  }
  reset(sessionId) {
    // TODO: 清除该 session 的记录
  }
}

// 测试用例
const tracker = new TokenTracker();
tracker.track('s1', { inputTokens: 5000, outputTokens: 2000 });
tracker.track('s1', { inputTokens: 3000, outputTokens: 1000 });
const usage = tracker.getUsage('s1');
// input: 8000, output: 3000, cost = 8*0.01 + 3*0.03 = 0.08 + 0.09 = 0.17
console.log(usage.inputTokens === 8000);
console.log(usage.outputTokens === 3000);
console.log(Math.abs(tracker.getTotalCost('s1') - 0.17) < 0.001);`,
    expected: ["true", "true", "true"],
    explanation: "核心实现：track 中从 Map 获取或初始化 session 记录，累加 input/output。getUsage 返回 { inputTokens, outputTokens, cost }。getTotalCost 计算 cost = (inputTokens / 1000) * 0.01 + (outputTokens / 1000) * 0.03。Map 在 Node.js 单线程中是安全的。生产环境应持久化到数据库并配合 $inc 原子操作。"
  }
];
