import type { Question } from "@/types";

// 13 Agent Harness 工程
export const T13: Question[] = [
  {
    id: "t13-q01", topicId: 13, type: "single", difficulty: 2,
    question: "Agent Harness 中运行时沙箱的核心目的是？",
    options: ["提升推理速度", "隔离 Tool 执行，防止恶意代码影响主系统", "减少内存占用", "替代 LLM"],
    answer: 1,
    tags: ["Harness", "安全"], explanation: "沙箱将 Tool 执行与主进程隔离，防止注入攻击或意外系统调用。"
  },
  {
    id: "t13-q02", topicId: 13, type: "single", difficulty: 2,
    question: "Harness 中产物（Artifact）管理的常见策略是？",
    options: ["存 Git 并用 hash 追踪版本", "存内存不持久化", "存日志文件", "每次重启清空"],
    answer: 0,
    tags: ["Harness"], explanation: "Git + content hash 可追踪产物版本、支持回滚与审计。"
  },
  {
    id: "t13-q03", topicId: 13, type: "single", difficulty: 3,
    question: "Harness 的超时机制设计重点是？",
    options: ["所有工具统一 1 秒超时", "按工具类型设不同超时 + 优雅降级", "不设超时", "超时后无限重试"],
    answer: 1,
    tags: ["Harness", "超时"], explanation: "不同工具复杂度差异大，静态超时不合理，应分级超时 + 降级。"
  },
  {
    id: "t13-q04", topicId: 13, type: "multi", difficulty: 3,
    question: "Harness 架构中通常需要治理哪些维度？",
    options: ["执行环境隔离", "Token 用量追踪", "日志与链路追踪", "模型权重管理"],
    answer: [0, 1, 2],
    tags: ["Harness"], explanation: "权重管理是训练侧问题，Harness 关注运行时可观测性与安全隔离。"
  },
  {
    id: "t13-q05", topicId: 13, type: "judge", difficulty: 1,
    question: "Agent Harness 就是把 Agent 部署到 K8s。",
    answer: false,
    tags: ["概念"], explanation: "Harness 是运行时抽象层，K8s 是部署平台，两者维度不同。"
  },
  {
    id: "t13-q06", topicId: 13, type: "code", difficulty: 2, lang: "javascript",
    question: "实现带超时的 promise：timeoutify(fn, ms)，超时返回 Error('timeout')。",
    template: "function timeoutify(fn, ms){\n  // TODO\n}\nconst t = timeoutify(()=>new Promise(r=>setTimeout(()=>r(42),200)), 500);\nt.then(v=>console.log(v)).catch(e=>console.log(e.message));",
    expected: ["42"],
    explanation: "解法：return Promise.race([fn(), new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),ms))]);"
  }
];
