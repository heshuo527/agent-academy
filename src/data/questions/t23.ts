import type { Question } from "@/types";

// 23 可观测性
export const T23: Question[] = [
  {
    id: "t23-q01", topicId: 23, type: "single", difficulty: 2,
    question: "Agent 可观测性中 'Trace'（链路追踪）记录的是什么？",
    options: ["单个 API 响应时间", "一次完整请求从用户发起 → LLM → Tool → 响应的完整调用链", "用户登录记录", "代码覆盖率"],
    answer: 1,
    tags: ["可观测性"], explanation: "Trace 串联一次请求的所有环节，是定位跨服务延迟与错误的利器。"
  },
  {
    id: "t23-q02", topicId: 23, type: "single", difficulty: 2,
    question: "Token 成本监控的核心指标是？",
    options: ["用户 IP 地址", "input_tokens / output_tokens / 总成本 per session", "模型的参数数量", "服务器温度"],
    answer: 1,
    tags: ["成本"], explanation: "Token 计费是 LLM API 成本的核心维度，需按 session/user 归因。"
  },
  {
    id: "t23-q03", topicId: 23, type: "single", difficulty: 3,
    question: "OpenTelemetry 在 Agent 监控中的角色是？",
    options: ["替代 Prometheus", "提供统一的 traces/metrics/logs 采集标准", "负责模型训练", "前端性能工具"],
    answer: 1,
    tags: ["OTel"], explanation: "OTel 是 CNCF 可观测性标准，Agent 框架集成 OTel 实现无厂商锁定。"
  },
  {
    id: "t23-q04", topicId: 23, type: "multi", difficulty: 3,
    question: "Agent 告警应覆盖哪些场景？",
    options: ["Tool 调用超时率突增", "Token 消耗异常暴涨", "错误率突增", "CPU 温度正常范围"],
    answer: [0, 1, 2],
    tags: ["告警"], explanation: "正常 CPU 温度无需告警。"
  },
  {
    id: "t23-q05", topicId: 23, type: "judge", difficulty: 1,
    question: "可观测性只在生产环境需要。",
    answer: false,
    tags: ["可观测性"], explanation: "开发阶段埋点可快速定位问题，避免上线后盲调。"
  },
  {
    id: "t23-q06", topicId: 23, type: "code", difficulty: 2, lang: "javascript",
    question: "实现 Token 计数器（简化版）：countTokens(text) 返回空格分隔的词数。",
    template: "function countTokens(text){\n  // TODO\n}\nconsole.log(countTokens('hello world from agent academy'));",
    expected: ["5"],
    explanation: "解法：return text.trim().split(/\\s+/).length;  简化近似，实际用 tiktoken 等分词器。"
  }
];
