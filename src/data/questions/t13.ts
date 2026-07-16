import type { Question } from "@/types";

// 13 Agent Harness 工程
export const T13: Question[] = [
  // ===== 概念级单选/判断 =====
  {
    id: "t13-q01",
    topicId: 13,
    type: "single",
    difficulty: 1,
    question: "Agent Harness 在架构中的定位是？",
    options: ["模型训练框架", "Agent 与外部世界的运行时抽象层：管控 Tool 执行、安全、超时、日志", "前端 UI 框架", "数据库 ORM"],
    answer: 1,
    tags: ["Harness"],
    explanation: "Harness 是 Agent 的「操作系统层」，负责 Tool 的注册、执行、沙箱隔离、超时控制、重试策略和调用链追踪，让 Agent 安全可靠地与外部系统交互。"
  },
  {
    id: "t13-q02",
    topicId: 13,
    type: "single",
    difficulty: 2,
    question: "Harness 中 Tool 执行的沙箱机制主要解决什么问题？",
    options: [
      "提升 Tool 执行速度",
      "隔离 Tool 执行环境，防止恶意/错误代码影响宿主机",
      "减少内存占用",
      "美化输出格式"
    ],
    answer: 1,
    tags: ["安全"],
    explanation: "Tool 可能执行任意代码、访问文件系统或发起网络请求。沙箱（Docker/VM/隔离进程）将 Tool 执行与主系统隔离，是 Agent 安全的第一道防线。"
  },
  {
    id: "t13-q03",
    topicId: 13,
    type: "judge",
    difficulty: 1,
    question: "Agent Harness 只是把 Agent 部署到 K8s 集群。",
    answer: false,
    tags: ["概念"],
    explanation: "错误。K8s 是部署编排平台，Harness 是运行时抽象层。两者的维度不同：Harness 解决「Tool 如何安全执行」，K8s 解决「服务如何部署和扩缩容」。它们可以协同但不相等。"
  },
  // ===== 场景应用题 =====
  {
    id: "t13-q04",
    topicId: 13,
    type: "multi",
    difficulty: 3,
    question: "你的 Agent 在执行文件写入 Tool 时偶尔超时。以下哪些是合理的治理策略？",
    options: [
      "为文件写入 Tool 单独设置较长超时（如 30s）",
      "超时后先检查是否有部分写入，决定重试还是回滚",
      "所有 Tool 统一用 1 秒超时",
      "超时后记录详细日志：Tool 名、参数、耗时、系统负载"
    ],
    answer: [0, 1, 3],
    tags: ["超时"],
    explanation: "不同 Tool 合理超时差异大（读文件 ms 级，写大文件 s 级），统一超时不科学。超时后应检查副作用再决定重试策略。详细日志是排查超时根因的基础。"
  },
  {
    id: "t13-q05",
    topicId: 13,
    type: "single",
    difficulty: 3,
    question: "Agent 调用了一个第三方 API Tool，API 返回 429 Too Many Requests。Harness 层的正确响应是？",
    options: [
      "立即终止整个 Agent 会话",
      "根据 Retry-After header 等待后重试，并将限流状态反馈给 Agent",
      "忽略错误继续执行下一个 Tool",
      "把 429 当作成功返回"
    ],
    answer: 1,
    tags: ["重试", "降级"],
    explanation: "429 是临时性错误，应尊重服务端的 Retry-After 建议并实施退避重试。同时将「被限流」作为上下文反馈给 Agent，让它可能调整策略（如减少并行调用）。"
  },
  {
    id: "t13-q06",
    topicId: 13,
    type: "single",
    difficulty: 4,
    question: "你在设计 Harness 的产物（Artifact）管理。Agent 生成了 10 个版本的文件，需要支持回退到任意版本。最佳方案是？",
    options: [
      "文件名加 v1/v2/v3 后缀",
      "用 content hash 作为标识符存储，保留版本链（prev_hash 指针）",
      "只保留最新版本覆盖旧版本",
      "存数据库用自增 ID"
    ],
    answer: 1,
    tags: ["产物管理"],
    explanation: "Content hash 方案优势：天然去重（相同内容同一 hash）、不可篡改、支持版本链回溯。Git 的底层也是这个原理。自增 ID 在分布式环境下有冲突风险。"
  },
  {
    id: "t13-q07",
    topicId: 13,
    type: "multi",
    difficulty: 4,
    question: "Harness 的可观测性应该覆盖哪些维度？",
    options: [
      "每个 Tool 调用的耗时、成功/失败状态",
      "Agent 会话的累计 Token 消耗",
      "Tool 调用链的父子关系（trace）",
      "模型内部每层神经元的激活值"
    ],
    answer: [0, 1, 2],
    tags: ["可观测性"],
    explanation: "Harness 的可观测性聚焦运行时指标：调用耗时、成功率、Token 用量、调用链路。神经元的激活值是模型可解释性研究范畴，不属于 Harness 的可观测性范围。"
  },
  // ===== 坑点/反模式题 =====
  {
    id: "t13-q08",
    topicId: 13,
    type: "single",
    difficulty: 4,
    question: "开发者在 Harness 中为所有 Tool 配置了无限重试。线上一个写文件 Tool 因磁盘满反复失败，导致 Agent 卡死 10 分钟。正确的修复策略是？",
    options: [
      "继续增加重试次数",
      "为每个 Tool 设置最大重试次数 + 退避策略 + 最终失败后的降级路径",
      "去掉所有重试",
      "换更大的磁盘"
    ],
    answer: 1,
    tags: ["反模式"],
    explanation: "无限重试是最危险的反模式之一。正确做法：有限重试（3-5 次）+ 指数退避 + 最终失败时走降级路径（如通知用户、使用缓存结果、跳过该步骤）。没有降级路径的重试是定时炸弹。"
  },
  {
    id: "t13-q09",
    topicId: 13,
    type: "single",
    difficulty: 4,
    question: "一个 Harness 实现把 Tool 的描述（description）直接暴露给 LLM 作为 function calling 的 schema。但线上发现 LLM 频繁选错 Tool。最可能的原因是？",
    options: [
      "LLM 不够聪明",
      "Tool 的 description 写得模糊或彼此重叠，LLM 无法精确区分",
      "Tool 数量太多",
      "需要更长的超时"
    ],
    answer: 1,
    tags: ["Tool 设计"],
    explanation: "Tool description 是 LLM 选择 Tool 的唯一依据。如果两个 Tool 的描述相似（如都写「搜索信息」），LLM 就会随机选。每个 Tool 的 description 应精准描述其独特能力、适用场景和与相似 Tool 的区分。"
  },
  {
    id: "t13-q10",
    topicId: 13,
    type: "multi",
    difficulty: 5,
    question: "以下哪些是生产环境 Harness 的常见事故原因？",
    options: [
      "Tool 执行缺少超时导致线程池耗尽",
      "Tool 返回过大数据不截断导致 State 膨胀 OOM",
      "并发 Tool 调用没有限制数量打爆下游服务",
      "日志级别设为 DEBUG 导致磁盘写满"
    ],
    answer: [0, 1, 2, 3],
    tags: ["事故"],
    explanation: "全部是真实事故模式。超时缺失 → 线程池饥饿；大返回不截断 → OOM；无限并发 → 下游雪崩；DEBUG 日志在 QPS 高时可达 GB/分钟。Harness 需要在每个维度做防护性限制。"
  },
  // ===== 代码题 =====
  {
    id: "t13-q11",
    topicId: 13,
    type: "code",
    difficulty: 4,
    lang: "javascript",
    question: "实现带超时和重试的 Tool 执行包装器。fn 是异步 Tool 函数，options 包含 timeout(ms)、retries(次数)、backoff(退避倍数)。失败时等待 backoff^attempt * 100ms 后重试，超时或重试耗尽时抛出错误。",
    template: `// 带超时+重试的 Tool 执行包装器
async function runWithRetry(fn, options = {}) {
  const { timeout = 5000, retries = 2, backoff = 2 } = options;
  // TODO: 实现超时 + 重试逻辑
}

// 测试：模拟不稳定的 Tool
let callCount = 0;
async function flakyTool() {
  callCount++;
  if (callCount < 3) throw new Error('临时故障');
  return 'success';
}

async function slowTool() {
  await new Promise(r => setTimeout(r, 10000));
  return 'done';
}

(async () => {
  // 测试1：重试成功
  const r1 = await runWithRetry(flakyTool, { retries: 3, timeout: 5000 });
  console.log(r1);

  // 测试2：超时
  try {
    await runWithRetry(slowTool, { retries: 0, timeout: 100 });
  } catch(e) {
    console.log(e.message.includes('超时') ? 'timeout' : e.message);
  }
})();`,
    expected: ["success", "timeout"],
    explanation: "Tool 包装器的核心：Promise.race 实现超时，for 循环实现重试（指数退避间隔）。生产环境还需加入：重试仅在可重试错误类型（网络/超时/429）时进行，业务错误不应重试。"
  },
  {
    id: "t13-q12",
    topicId: 13,
    type: "code",
    difficulty: 5,
    lang: "javascript",
    question: "实现 Tool 调用的结果截断器。当 Tool 返回的字符串超过 maxChars 时，截断并在末尾附加「…[已截断，原长度 N 字符]」。同时记录截断事件到 log 数组。",
    template: `// Tool 结果截断器
function truncateToolResult(result, maxChars, log) {
  // result: string
  // maxChars: number
  // log: string[]，截断时追加日志
  // TODO: 若超长则截断并记录
  // 返回截断后的字符串
}

// 测试
const log = [];
const r1 = truncateToolResult('short', 100, log);
console.log(r1, log.length);

const longStr = 'a'.repeat(500);
const r2 = truncateToolResult(longStr, 100, log);
console.log(r2.length, r2.includes('[已截断'), log.length);`,
    expected: ["short 0", "true true 1"],
    explanation: "Tool 返回结果截断是防止 State 膨胀的第一道防线。关键点：截断后保留原长度信息供排查；记录截断日志供监控告警；截断标记应使用特殊格式便于下游识别（避免与正常内容混淆）。"
  }
];
