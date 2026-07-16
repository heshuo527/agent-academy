import type { Question } from "@/types";

// 20 后端服务（API 设计）
export const T20: Question[] = [
  // ===== 概念级单选/判断 =====
  {
    id: "t20-q01",
    topicId: 20,
    type: "single",
    difficulty: 1,
    question: "Agent 后端 API 中，流式响应的标准 Content-Type 是？",
    options: [
      "Content-Type: application/json",
      "Content-Type: text/event-stream",
      "Content-Type: application/octet-stream",
      "Content-Type: text/html"
    ],
    answer: 1,
    tags: ["SSE", "API"],
    explanation: "SSE（Server-Sent Events）的标准 Content-Type 是 text/event-stream。配合 Transfer-Encoding: chunked 和 Cache-Control: no-cache，实现服务端向客户端的单向流式推送。"
  },
  {
    id: "t20-q02",
    topicId: 20,
    type: "single",
    difficulty: 2,
    question: "多租户 Agent 服务的 API Key 管理，以下哪项是最佳实践？",
    options: [
      "所有租户共用一个 Key 简单省事",
      "每个租户独立 Key + 用量限额 + 访问审计日志",
      "Key 写入前端代码中",
      "Key 不需要过期时间"
    ],
    answer: 1,
    tags: ["安全"],
    explanation: "独立 Key 是 SaaS API 的基本安全要求。好处：按租户限流、泄露后只影响单租户、可独立吊销、用量可分别计费。配合短期轮换和审计日志，构成完整的 API 安全体系。"
  },
  {
    id: "t20-q03",
    topicId: 20,
    type: "judge",
    difficulty: 1,
    question: "REST API 适合 Agent 所有的通信场景。",
    answer: false,
    tags: ["API"],
    explanation: "错误。REST 适合请求-响应模式，但 Agent 需要流式输出（SSE）和持久连接（WebSocket）。长时间运行的 Agent 任务用 SSE 流式返回中间状态，必要时配合 WebSocket 做双向通知。"
  },
  // ===== 场景应用题 =====
  {
    id: "t20-q04",
    topicId: 20,
    type: "single",
    difficulty: 3,
    question: "Agent API 在高峰期突然涌入大量请求。以下哪种背压（Backpressure）策略最合理？",
    options: [
      "请求无限入队等待，保证不丢请求",
      "限流（Rate Limiting）+ 队列深度监控 + 超限时返回 429 + 通知客户端稍后重试",
      "直接丢弃请求不告知客户端",
      "加机器无限扩容"
    ],
    answer: 1,
    tags: ["背压"],
    explanation: "背压核心是保护系统不过载。正确策略：限流 → 有限队列 → 溢出时 429 + Retry-After header。无限入队 = 延迟膨胀直到用户超时；直接丢弃 = 不可观测的失败；无限扩容 = 成本不可控。"
  },
  {
    id: "t20-q05",
    topicId: 20,
    type: "multi",
    difficulty: 3,
    question: "设计 Agent API 的幂等性时，以下哪些做法是合理的？",
    options: [
      "客户端请求带 idempotency-key，服务端相同 key 的重复请求返回缓存结果",
      "所有 POST 请求天然幂等不需要特殊处理",
      "Tool 执行层做幂等：如文件写入前检查 hash，相同内容不重复写入",
      "幂等性由前端保证，后端不需要处理"
    ],
    answer: [0, 2],
    tags: ["幂等"],
    explanation: "POST 非天然幂等，需要 idempotency-key 机制。服务端缓存首次请求结果，相同 key 返回缓存。Tool 层用 content hash 去重也是有效的幂等策略（如相同文件不重复生成）。"
  },
  {
    id: "t20-q06",
    topicId: 20,
    type: "single",
    difficulty: 4,
    question: "你的 Agent API 需要支持长时间运行的任务（5-30 分钟）。以下哪种接口设计最合适？",
    options: [
      "客户端一直 hold 住 HTTP 连接等 30 分钟",
      "POST /tasks 创建任务 → 返回 task_id → 客户端轮询 GET /tasks/{id}/status 或用 SSE 订阅进度",
      "用 WebSocket 一直连接",
      "让客户端自己计时重试"
    ],
    answer: 1,
    tags: ["异步任务"],
    explanation: "长时间任务的最佳实践：异步任务模式。POST 创建返回 task_id，客户端通过轮询或 SSE 获取进度。这解决了 HTTP 超时、断线重连、中间状态展示等问题。WebSocket 也可用但轮询+SSE 更简单可靠。"
  },
  {
    id: "t20-q07",
    topicId: 20,
    type: "multi",
    difficulty: 4,
    question: "Agent API 的监控告警应该覆盖哪些指标？",
    options: [
      "请求 QPS 和 P95/P99 延迟",
      "SSE 连接数和断开率",
      "Agent 会话的 Token 消耗趋势",
      "Tool 调用的成功率分布（按 Tool 类型分）"
    ],
    answer: [0, 1, 2, 3],
    tags: ["监控"],
    explanation: "全部是 Agent API 的关键监控指标。QPS/延迟是标准 API 指标；SSE 连接质量直接影响流式体验；Token 消耗是 Agent 的成本核心；Tool 成功率帮助定位哪个 Tool 不稳定。"
  },
  // ===== 坑点/反模式题 =====
  {
    id: "t20-q08",
    topicId: 20,
    type: "single",
    difficulty: 4,
    question: "一个团队在 Agent API 的响应中直接返回了 LLM 的原始输出（含错误推理和不当内容），没有做任何输出校验。这暴露了什么？",
    options: [
      "LLM 不够好",
      "缺少输出护栏（Output Guard）：需要对 Agent 输出做内容安全校验、格式校验、敏感信息脱敏",
      "API 设计不够 RESTful",
      "响应太慢了"
    ],
    answer: 1,
    tags: ["输出安全"],
    explanation: "Agent API 必须做输出护栏。包含：内容安全检查（防止不当内容）、格式校验（确保下游可解析）、敏感信息脱敏（防止泄露内部数据）。LLM 的输出是概率性的，不可信任。"
  },
  {
    id: "t20-q09",
    topicId: 20,
    type: "single",
    difficulty: 4,
    question: "Agent API 的错误响应中把内部异常的完整堆栈和数据库连接串发给了前端。这属于？",
    options: [
      "正常的错误处理",
      "信息泄露漏洞：生产环境错误响应应脱敏，只返回用户可操作的错误信息",
      "前端需要这些信息调试",
      "API 的标准行为"
    ],
    answer: 1,
    tags: ["安全"],
    explanation: "生产环境的错误响应应避免暴露内部细节（堆栈、数据库地址、文件路径）。应返回脱敏的、用户可理解的错误信息 + 错误码，便于排查但不泄露系统架构。"
  },
  {
    id: "t20-q10",
    topicId: 20,
    type: "multi",
    difficulty: 5,
    question: "以下哪些是 Agent 后端 API 在生产环境中的常见翻车点？",
    options: [
      "SSE 连接没有心跳（keepalive），代理/负载均衡器超时断开连接",
      "限流器用内存实现，多实例部署时各实例独立计数导致限流失效",
      "Tool 执行没有超时设置，线程池被慢 Tool 耗尽",
      "API Key 存在代码仓库中被公开"
    ],
    answer: [0, 1, 2, 3],
    tags: ["事故"],
    explanation: "全部是经典事故：SSE 无心跳 → 代理断连；内存限流 → 多实例失效；无超时 → 线程饥饿；Key 泄露 → 安全事件。每个都需要对应的防御措施。"
  },
  // ===== 代码题 =====
  {
    id: "t20-q11",
    topicId: 20,
    type: "code",
    difficulty: 4,
    lang: "javascript",
    question: "实现简易 API 网关的限流器。用滑动窗口算法：每个请求记录时间戳，统计过去 windowMs 内的请求数，超过 maxRequests 则拒绝。",
    template: `// 滑动窗口限流器
class SlidingWindowRateLimiter {
  constructor(maxRequests, windowMs) {
    // TODO
  }

  // 检查请求是否允许，返回 true/false
  allow() {
    // TODO: 滑动窗口算法
  }
}

// 测试
const limiter = new SlidingWindowRateLimiter(3, 1000); // 每秒最多3次
console.log(limiter.allow()); // true
console.log(limiter.allow()); // true
console.log(limiter.allow()); // true
console.log(limiter.allow()); // false（第4次超限）

// 测试窗口滑动（模拟）
const limiter2 = new SlidingWindowRateLimiter(2, 100);
// 手动注入历史时间戳
limiter2.timestamps = [Date.now() - 200, Date.now() - 200]; // 两条过期记录
console.log(limiter2.allow()); // true（过期记录被清理）
console.log(limiter2.allow()); // true`,
    expected: ["true", "true", "true", "false", "true", "true"],
    explanation: "滑动窗口算法是限流器的高精度实现。与固定窗口不同，滑动窗口计算「过去 windowMs 内」的请求数而非「当前自然秒」内的请求数，避免了窗口边界的高峰误伤。核心：timestamps 数组 + 窗口清理。"
  },
  {
    id: "t20-q12",
    topicId: 20,
    type: "code",
    difficulty: 5,
    lang: "javascript",
    question: "实现 API 请求队列 + 优先级调度。高优先级（priority=1）请求优先执行，同优先级 FIFO。poolSize 控制最大并发数。enqueue 返回 Promise，在轮到执行时 resolve。",
    template: `// API 请求优先级队列调度器
class PriorityQueueScheduler {
  constructor(poolSize) {
    // TODO: 初始化队列和当前执行计数
  }

  // 入队请求，返回 Promise
  enqueue(taskFn, priority = 0) {
    // taskFn: () => Promise，返回任务结果
    // priority: 数字越大优先级越高
    // TODO: 入队 + 触发调度
  }

  // 调度：检查是否有空闲槽位且队列非空
  _schedule() {
    // TODO
  }
}

// 测试
const scheduler = new PriorityQueueScheduler(2); // 最多 2 个并发
const results = [];
const start = Date.now();

function makeTask(name, delay, priority) {
  return scheduler.enqueue(async () => {
    await new Promise(r => setTimeout(r, delay));
    return name;
  }, priority);
}

(async () => {
  // 同时入队 4 个任务，poolSize=2
  const p1 = makeTask('A', 100, 0);
  const p2 = makeTask('B', 50, 0);
  const pHigh = makeTask('HIGH', 30, 1); // 高优先级，应插队
  const p3 = makeTask('C', 50, 0);

  // p1,p2 先执行（pool=2），pHigh 排队但优先级高
  // p2(50ms)完成后，pHigh 应优先于 p3 执行
  const r = await Promise.all([p1, p2, pHigh, p3]);
  console.log(JSON.stringify(r));
})();`,
    expected: ["[\"A\",\"B\",\"HIGH\",\"C\"]"],
    explanation: "优先级队列调度器是 API 网关的核心组件。高优先级请求（如 VIP 用户、关键业务）应优先于普通请求消耗并发槽位。实现要点：优先队列按 priority 降序 + 入队时间升序排列，_schedule 在有槽位且队列非空时循环取队头执行。"
  }
];
