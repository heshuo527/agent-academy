import type { Question } from "@/types";

// 20 后端服务（API 设计）
export const T20: Question[] = [
  {
    id: "t20-q01", topicId: 20, type: "single", difficulty: 2,
    question: "Agent 后端服务中 '/v1/chat/completions' 的流式响应通常用哪个 header 标记？",
    options: ["Content-Type: application/json", "Content-Type: text/event-stream", "Transfer-Encoding: chunked + event/stream", "X-Accel-Redirect"],
    answer: 2,
    tags: ["API", "SSE"], explanation: "SSE 用 Content-Type: text/event-stream + Transfer-Encoding: chunked 联合标记。"
  },
  {
    id: "t20-q02", topicId: 20, type: "single", difficulty: 2,
    question: "多租户 Agent 服务的 API Key 设计重点是？",
    options: ["所有租户共用一个 Key", "每租户独立 Key + 用量限额 + 审计", "Key 不需要记录", "Key 可以明文日志"],
    answer: 1,
    tags: ["API", "安全"], explanation: "独立 Key + 用量控制 + 审计是 SaaS API 的基本安全要求。"
  },
  {
    id: "t20-q03", topicId: 20, type: "single", difficulty: 3,
    question: "Agent API 的背压（Backpressure）控制策略是？",
    options: ["请求无条件入队等待", "限流 + 队列长度监控 + 快速失败 + 用户通知", "直接丢弃请求", "无限扩容"],
    answer: 1,
    tags: ["可靠性"], explanation: "背压是保护系统的关键机制，避免雪崩效应。"
  },
  {
    id: "t20-q04", topicId: 20, type: "multi", difficulty: 3,
    question: "Agent API 的幂等性设计重点是？",
    options: ["Tool 执行结果可缓存并用 request_id 去重", "POST 请求天然幂等", "所有请求都应可重试", "幂等主要在前端实现"],
    answer: [0],
    tags: ["幂等"], explanation: "POST 非幂等（除非用 PUT/POST+idempotency-key）；幂等主要在后端 Tool 层实现。"
  },
  {
    id: "t20-q05", topicId: 20, type: "judge", difficulty: 1,
    question: "REST API 适合所有 Agent 通信场景。",
    answer: false,
    tags: ["API"], explanation: "需要双向实时通信时 WebSocket/SSE 更合适；简单调用 REST 足够。"
  },
  {
    id: "t20-q06", topicId: 20, type: "code", difficulty: 2, lang: "javascript",
    question: "实现简单限流器：每分钟最多 n 次，超限返回 false，否则返回 true 并计数。",
    template: "function rateLimit(n){\n  // TODO\n}\nconst rl=rateLimit(3);\nconsole.log(rl(),rl(),rl(),rl());",
    expected: ["true,true,true,false"],
    explanation: "解法：计数器+时间窗口清零，或用滑动窗口 Map。简化：this.c++>n?false:true。"
  }
];
