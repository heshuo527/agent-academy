import type { Question } from "@/types";

// 30 系统设计
export const T30: Question[] = [
  {
    id: "t30-q01", topicId: 30, type: "single", difficulty: 2,
    question: "设计高并发 Agent 服务时，为什么必须将服务设计为无状态（Stateless）？",
    options: ["因为数据库不支持状态", "有状态服务无法水平扩展，单实例内存会爆炸且负载均衡器无法将请求路由到任意实例", "LLM 要求无状态", "为了减少代码"],
    answer: 1,
    tags: ["高并发", "概念"],
    explanation: "无状态设计是水平扩展的前提。所有实例对等，请求可路由到任意实例。对话状态、会话上下文应存储在外部共享存储（Redis、数据库）中，而非实例内存。这样扩容时新增实例立即可用，缩容时也不会丢失用户会话。"
  },
  {
    id: "t30-q02", topicId: 30, type: "single", difficulty: 2,
    question: "Agent 系统设计中的多级降级策略通常从高到低的顺序是？",
    options: ["永远不降级", "LLM 4o → LLM 4o-mini → 规则引擎 → 固定 FAQ 回复", "直接返回错误", "无限重试"],
    answer: 1,
    tags: ["降级", "概念"],
    explanation: "降级链要保证：主模型不可用时用备选模型降低能力但保持可用 → 备选也失效时用规则引擎处理已知问题 → 全部失效时返回预设的友好提示。每级退化用户体验影响递增但服务始终保持在线。"
  },
  {
    id: "t30-q03", topicId: 30, type: "single", difficulty: 3,
    question: "在高并发 Agent 系统中，LLM API 突然响应超时且错误率飙升。熔断器（CircuitBreaker）处于哪个状态时会直接拒绝请求而不调用 LLM？",
    options: ["Closed", "Open", "Half-Open", "Ready"],
    answer: 1,
    tags: ["熔断", "概念"],
    explanation: "熔断器三态：Closed（正常，请求通过）→ 错误达阈值 → Open（熔断，直接拒绝请求返回 fallback）→ 冷却时间后 → Half-Open（允许少量探测请求通过）→ 成功则回 Closed，失败则重新 Open。Open 状态避免了请求持续打到已不可用的服务上导致资源浪费。"
  },
  {
    id: "t30-q04", topicId: 30, type: "judge", difficulty: 1,
    question: "Agent 系统只要 QPS 满足要求就不需要考虑 SLA。",
    answer: false,
    tags: ["SLA"],
    explanation: "SLA 是综合指标，覆盖可用性（如 99.9%）、延迟（如 P99 < 3s）、准确率等多个维度。QPS 只能反映吞吐量，不能代表用户实际体验。一个 QPS 很高的系统可能有 30% 的错误率，这不满足任何 SLA。"
  },
  {
    id: "t30-q05", topicId: 30, type: "single", difficulty: 3,
    question: "某 Agent 服务每次 LLM 调用的 input_tokens 高达 20K，但实际业务需要的上下文只有 3K。成本优化最有效的手段是？",
    options: ["换更大的模型", "上下文压缩：在传给 LLM 前对 RAG 召回的文档做摘要/关键词提取，对对话历史做滑动窗口截断", "减少用户量", "增加服务器"],
    answer: 1,
    tags: ["场景", "成本"],
    explanation: "上下文压缩是 Token 成本控制的核心武器。常见手段：1) RAG 召回的长文档用轻量 LLM 先做摘要再放入上下文 2) 对话历史只保留最近 N 轮 3) 使用 Token 感知的滑动窗口。这些手段能轻松将 Token 量削减 60%-80%。"
  },
  {
    id: "t30-q06", topicId: 30, type: "multi", difficulty: 3,
    question: "Agent 高可用架构设计的核心要素包括？",
    options: ["无状态服务 + 多副本部署（至少跨 2 个可用区）", "LLM API 调用层加熔断 + 限流 + 重试（含指数退避）", "会话状态外置到 Redis Cluster（带哨兵/集群模式）", "单机房部署精简架构"],
    answer: [0, 1, 2],
    tags: ["场景", "高可用"],
    explanation: "单机房是典型的单点故障风险。高可用必须跨可用区（甚至跨区域）部署。熔断+重试防止级联故障，Redis Cluster 保证会话数据高可用。三者构成 Agent 服务的高可用铁三角。"
  },
  {
    id: "t30-q07", topicId: 30, type: "single", difficulty: 4,
    question: "在设计 Agent 的多模型路由（Model Router）时，把简单问候也路由到 GPT-4o 会有什么问题？",
    options: ["没问题", "成本浪费：简单任务用大模型 ROI 极低。应设计分层路由：先判断任务复杂度，简单任务走缓存或小模型", "延迟更低", "准确率更高"],
    answer: 1,
    tags: ["场景", "模型路由"],
    explanation: "Agent 系统中的请求复杂度差异巨大：「你好」和「帮我分析这 50 页财报的异常项」所需的推理能力完全不同。分层路由（又称模型级联）先用分类器判断复杂度，简单任务走缓存/规则/小模型，复杂任务才用旗舰模型，能将平均成本降低 50%-80%。"
  },
  {
    id: "t30-q08", topicId: 30, type: "multi", difficulty: 4,
    question: "Agent 系统设计中的常见架构反模式有哪些？",
    options: ["把 LLM 调用、Tool 执行、结果解析全部耦合在一个巨大的函数中", "没有对 LLM API 做超时控制，导致单个慢请求阻塞整个请求队列", "在内存中维护用户会话状态（Map<userId, context>），导致服务不可水平扩展", "数据库/Redis/LLM API 共享同一连接池无隔离，一个慢依赖拖垮所有请求"],
    answer: [0, 1, 2, 3],
    tags: ["坑点", "反模式"],
    explanation: "四个全是经典架构反模式：巨型函数无法测试和维护；无超时控制会导致线程饥饿（Node.js 事件循环阻塞）；内存会话状态是水平扩展的杀手；连接池混用是「吵闹邻居」问题的典型表现。正确的架构应该模块化、有超时、状态外置、资源隔离。"
  },
  {
    id: "t30-q09", topicId: 30, type: "judge", difficulty: 2,
    question: "Agent 系统应该对每个 LLM API 调用都配置指数退避重试（exponential backoff），且重试次数越多越好。",
    answer: false,
    tags: ["反模式"],
    explanation: "指数退避重试是必要的（防止瞬时故障），但重试次数要有限制（通常 3 次）。无限重试会导致：1) 请求堆积，系统资源耗尽 2) 已超时的用户请求还在后台重试浪费 Token 3) 造成 LLM API 的「重试风暴」。必须设置总超时时间（含重试），超时后直接返回 fallback。"
  },
  {
    id: "t30-q10", topicId: 30, type: "single", difficulty: 4,
    question: "Agent 系统中「缓存命中的返回结果比新调用 LLM 更快」是一个常见的优化。但在什么情况下这个优化会带来严重问题？",
    options: ["总是安全的", "当缓存 key 只用了用户 query 而忽略了对话历史、用户角色权限、或实时数据（如股价）时，可能返回过期或越权的错误结果", "缓存总是正确的", "缓存消耗内存"],
    answer: 1,
    tags: ["最佳实践", "缓存"],
    explanation: "Agent 的上下文远不止用户 query 文本。对话历史、用户角色、时间敏感度（「今天」vs「昨天」）、外部数据状态都影响 LLM 的输出。缓存 key 必须包含所有这些维度（如 query + userId + 日期 + conversationHash），否则会返回过期的或越权的缓存结果。"
  },
  {
    id: "t30-q11", topicId: 30, type: "code", difficulty: 4, lang: "javascript",
    question: "实现熔断器 CircuitBreaker：封装完整的 Closed → Open → Half-Open 三状态熔断器，支持配置失败阈值、冷却时间、半开状态探测请求数。",
    template: `class CircuitBreaker {
  constructor(options = {}) {
    this.failureThreshold = options.failureThreshold || 3;
    this.cooldownMs = options.cooldownMs || 30000; // 30 秒冷却
    this.halfOpenMax = options.halfOpenMax || 1;     // 半开最多放行几个请求

    this.state = 'closed';        // 'closed' | 'open' | 'half-open'
    this.failureCount = 0;
    this.lastFailureTime = null;
    this.halfOpenCount = 0;
  }

  // 执行受保护的操作
  async call(fn) {
    // TODO: 根据当前状态决定行为
    // closed: 正常执行 fn，成功重置计数，失败则 failureCount++
    //         failureCount >= failureThreshold → 转 open
    // open: 检查冷却时间是否已过
    //       已过 → 转 half-open 并允许探测
    //       未过 → 直接返回 { rejected: true, reason: 'circuit_open' }
    // half-open: 允许最多 halfOpenMax 个探测请求
    //       成功 → 重置状态回 closed
    //       失败 → 重新回到 open，重置冷却时间
  }

  getState() {
    return this.state;
  }
}

// 测试用例（模拟场景）
const cb = new CircuitBreaker({ failureThreshold: 2, cooldownMs: 100 });

// 模拟失败的异步函数
let callCount = 0;
const failTwice = async () => {
  callCount++;
  if (callCount <= 2) throw new Error('fail');
  return 'success';
};

// 场景：2 次失败 → open → 等待冷却 → half-open → 成功 → closed
(async () => {
  // 第 1 次失败
  try { await cb.call(failTwice); } catch(e) {}
  console.log(cb.getState() === 'closed'); // 尚未达到阈值

  // 第 2 次失败 → 应触发 open
  try { await cb.call(failTwice); } catch(e) {}
  console.log(cb.getState() === 'open');

  // open 状态下调用应被拒绝
  const rejected = await cb.call(async () => 'should not run');
  console.log(rejected.rejected === true);

  // 等待冷却
  await new Promise(r => setTimeout(r, 150));

  // half-open 状态下成功调用应回到 closed
  callCount = 0;
  const result = await cb.call(async () => 'recovered');
  console.log(result === 'recovered');
  console.log(cb.getState() === 'closed');
})();`,
    expected: ["true", "true", "true", "true", "true"],
    explanation: "三状态切换逻辑：Closed 状态下正常执行，每次失败 failureCount++，达到阈值后 state='open' 并记录 lastFailureTime。Open 状态下检查 Date.now()-lastFailureTime >= cooldownMs，未冷却则返回 { rejected: true }；已冷却则 state='half-open' 并 halfOpenCount=0。Half-open 状态每次调用 halfOpenCount++，达上限则拒绝额外请求；探测请求成功则 state='closed', failureCount=0, halfOpenCount=0；失败则 state='open' 并重置 lastFailureTime。这是 Netflix Hystrix 和 resilience4j 的核心模式。生产环境还应加上滑动窗口统计而非简单计数。"
  }
];
