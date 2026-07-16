import type { Question } from "@/types";

// 25 工程化部署
export const T25: Question[] = [
  {
    id: "t25-q01", topicId: 25, type: "single", difficulty: 2,
    question: "Agent 服务容器化部署的核心收益不包括以下哪项？",
    options: ["环境一致性（dev/staging/prod 完全一致）", "资源隔离与限制（CPU/Memory limit）", "提升 LLM 推理速度", "快速扩缩容（配合 K8s HPA）"],
    answer: 2,
    tags: ["容器化", "概念"],
    explanation: "容器化解决的是部署和环境一致性问题，不改变 LLM 推理速度。推理速度取决于模型服务本身（GPU、量化、批处理等）。"
  },
  {
    id: "t25-q02", topicId: 25, type: "single", difficulty: 2,
    question: "Kubernetes 中的 Readiness Probe 与 Liveness Probe 的区别是？",
    options: ["完全相同", "Readiness 决定是否接收流量，Liveness 决定是否需要重启 Pod", "Readiness 用于重启，Liveness 用于流量", "两者都可以省略"],
    answer: 1,
    tags: ["K8s", "概念"],
    explanation: "Readiness Probe 失败时 Pod 从 Service 的 Endpoints 中移除（不接收流量但不重启）；Liveness Probe 失败时 kubelet 会杀掉容器并重启。Agent 服务应正确配置两者：Readiness 检查 LLM API 连通性，Liveness 检查进程存活性。"
  },
  {
    id: "t25-q03", topicId: 25, type: "single", difficulty: 3,
    question: "Agent 服务的优雅停机（Graceful Shutdown）流程中，「排水」阶段的正确做法是？",
    options: ["立即 kill -9", "停止接收新请求 → 等待存量 LLM 推理完成 → 关闭数据库连接 → 退出进程", "直接返回 502", "重启服务"],
    answer: 1,
    tags: ["优雅停机", "概念"],
    explanation: "优雅停机确保不丢失用户请求。SIGTERM 到达后：1) 健康检查返回失败让负载均衡器停止路由新请求 2) 等待正在进行的 LLM 流式输出完成 3) 关闭 DB 连接池 4) process.exit(0)。需设置超时防止无限等待。"
  },
  {
    id: "t25-q04", topicId: 25, type: "judge", difficulty: 1,
    question: "Agent 服务不需要健康检查接口，因为负载均衡器会自动检测。",
    answer: false,
    tags: ["健康检查"],
    explanation: "负载均衡器需要显式的健康检查端点（如 GET /health）来判断实例是否健康。该端点应该检查关键依赖的连通性（LLM API、向量数据库、Redis 等），而不仅仅是进程是否存在。"
  },
  {
    id: "t25-q05", topicId: 25, type: "single", difficulty: 3,
    question: "灰度发布 Agent 新版本时，发现金丝雀实例的 Tool 调用成功率从 98% 降到 85%。应该？",
    options: ["继续全量发布", "立即回滚金丝雀，分析根因（Prompt 变更、Tool Schema 改动、模型版本等）", "忽略继续观察", "降低成功率阈值"],
    answer: 1,
    tags: ["场景", "灰度"],
    explanation: "Tool 调用成功率下降是 Agent 质量退化的强烈信号。灰度发布的意义就在于用小流量发现这类问题。应立即回滚金丝雀，对比新旧版本的 Prompt、Tool Schema、模型配置差异来定位根因。"
  },
  {
    id: "t25-q06", topicId: 25, type: "multi", difficulty: 3,
    question: "Agent CI/CD 流水线中，合并到 main 分支前必须通过的检查有？",
    options: ["代码 Lint 与类型检查", "单元测试（Tool Schema、Prompt 模板等）", "Golden Set Eval 回归（分数不低于基线）", "安全扫描（依赖漏洞、密钥泄露检测）"],
    answer: [0, 1, 2, 3],
    tags: ["场景", "CICD"],
    explanation: "Agent 的 CI/CD 比传统服务多了一项 Golden Set Eval。全部四项都是必须的：代码质量、确定性逻辑测试、Agent 行为回归、安全合规。任一项失败都应阻断合并。"
  },
  {
    id: "t25-q07", topicId: 25, type: "single", difficulty: 4,
    question: "某 Agent 服务部署后间歇性出现 502，但 Pod 未重启且 CPU/Mem 正常。最可能的原因是？",
    options: ["代码 bug", "LLM API 偶尔响应超时，但健康检查未覆盖外部依赖，导致流量被路由到不可用的实例", "DNS 错误", "网络断开"],
    answer: 1,
    tags: ["场景", "健康检查"],
    explanation: "健康检查只返回 200 但实际服务不可用的状态称为「半健康」。健康检查端点内部应检查 LLM API（轻量级 ping）和关键依赖，只有全部通过才返回健康。否则 K8s 会将流量持续路由到半健康实例。"
  },
  {
    id: "t25-q08", topicId: 25, type: "multi", difficulty: 4,
    question: "部署 Agent 服务时，以下哪些是常见翻车点？",
    options: ["环境变量中 LLM API Key 未配置导致冷启动失败", "Dockerfile 中未设置 NODE_ENV=production 导致加载了 dev 依赖", "健康检查端点同步调用了外部 LLM API（耗时 3s+）导致探活超时", "Node.js 进程未监听 SIGTERM 导致 K8s 强制 kill 后还有未完成的 LLM 请求"],
    answer: [0, 1, 2, 3],
    tags: ["坑点"],
    explanation: "四个全是高频翻车点：API Key 缺失是配置管理问题；NODE_ENV 错误导致 node_modules 臃肿和性能差；健康检查中同步调用外部 API 会阻塞事件循环导致探活超时被 K8s 反复重启；未处理 SIGTERM 直接丢请求。"
  },
  {
    id: "t25-q09", topicId: 25, type: "judge", difficulty: 2,
    question: "Agent 服务用 PM2 cluster mode 启动多进程就能在生产环境实现高可用。",
    answer: false,
    tags: ["反模式"],
    explanation: "PM2 的单机多进程无法解决机器故障、机房断电等单点问题。生产级高可用需要多副本跨可用区部署（K8s）、负载均衡、自动故障转移等基础设施保障。PM2 适合开发和小规模部署。"
  },
  {
    id: "t25-q10", topicId: 25, type: "single", difficulty: 4,
    question: "Agent 服务在做滚动更新（Rolling Update）时，新旧版本共存期间可能出现什么问题？",
    options: ["无问题", "用户在同一会话中的多次请求可能被路由到不同版本的 Agent，导致行为不一致和上下文断裂", "数据库崩溃", "CPU 升高"],
    answer: 1,
    tags: ["最佳实践", "滚动更新"],
    explanation: "Agent 的对话上下文通常保存在服务端（如 Redis）。滚动更新期间，同一用户的第 1 次请求由 v1 处理，第 2 次由 v2 处理，如果 v2 的 System Prompt 或 Tool Schema 变化，可能出现风格突变、Tool 调用失败等体验问题。应使用会话粘性（Session Affinity）确保同一会话路由到同一版本。"
  },
  {
    id: "t25-q11", topicId: 25, type: "code", difficulty: 4, lang: "javascript",
    question: "实现健康检查 + 优雅关停器：封装 HealthServer 类，提供 /health 端点（检查 LLM API 可达性），监听 SIGTERM/SIGINT 实现优雅停机（停止接收请求 → 排空进行中任务 → 退出）。",
    template: `const http = require('http');

class HealthServer {
  constructor(port = 3000) {
    this.port = port;
    this.server = null;
    this.isShuttingDown = false;
    this.activeRequests = 0;
    this.llmHealthy = true; // 模拟 LLM API 健康状态
  }

  async checkLlmHealth() {
    // TODO: 模拟检查 LLM API 健康状态
    // 返回 this.llmHealthy（在生产中应是真实的 API ping）
    return this.llmHealthy;
  }

  start() {
    // TODO: 创建 HTTP server，处理 GET /health
    // healthy: isShuttingDown===false && LLM 健康 === true
    // 同时记录活跃请求数
    this.server = http.createServer(async (req, res) => {
      // 实现 /health 端点
      // 实现请求计数器 activeRequests
    });

    // TODO: 注册 SIGTERM/SIGINT 处理
    // 1. 设置 isShuttingDown = true
    // 2. 等待 activeRequests 降为 0（最多等 10 秒）
    // 3. this.server.close() 然后 process.exit(0)
  }

  async shutdown() {
    // TODO: 执行优雅停机流程
  }
}

// 注意：此代码题仅验证逻辑结构，不实际启动服务器
const srv = new HealthServer();
// 验证属性存在
console.log(typeof srv.start === 'function');
console.log(typeof srv.shutdown === 'function');
console.log(typeof srv.checkLlmHealth === 'function');
console.log(srv.isShuttingDown === false);`,
    expected: ["true", "true", "true", "true"],
    explanation: "核心实现：start() 创建 HTTP server，/health 路由检查 isShuttingDown 和 this.checkLlmHealth()，req.on('close') 维护 activeRequests 计数。shutdown() 流程：isShuttingDown = true → setInterval 轮询 activeRequests ≤ 0（最多 10s）→ 超时则强制关闭 → server.close(() => process.exit(0))。生产环境还需处理 server.closeIdleConnections()（Node 18.2+）。"
  }
];
