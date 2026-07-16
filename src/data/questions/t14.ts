import type { Question } from "@/types";

// 14 多 Agent 协同
export const T14: Question[] = [
  // ===== 概念级单选/判断 =====
  {
    id: "t14-q01",
    topicId: 14,
    type: "single",
    difficulty: 1,
    question: "多 Agent 系统中 Supervisor 模式的核心职责是？",
    options: [
      "执行所有具体的 Tool 调用",
      "接收任务 → 分解 → 分发给子 Agent → 汇总结果",
      "只负责日志记录",
      "替代用户与系统交互"
    ],
    answer: 1,
    tags: ["Supervisor"],
    explanation: "Supervisor 是编排者而非执行者。它负责任务分解、路由到合适的子 Agent、监控执行状态、冲突仲裁和结果聚合。子 Agent 各自负责具体领域逻辑。"
  },
  {
    id: "t14-q02",
    topicId: 14,
    type: "single",
    difficulty: 2,
    question: "多 Agent 通信中 'Shared Memory / Blackboard' 模式的特点是什么？",
    options: [
      "Agent 间通过点对点直连通信",
      "所有 Agent 读写同一块共享空间，通过消息/状态传递协调",
      "每个 Agent 完全独立运行不通信",
      "通过数据库外键关联"
    ],
    answer: 1,
    tags: ["通信模式"],
    explanation: "Blackboard 模式中，共享内存（或消息主题）是所有 Agent 的通信中介。Agent 往黑板上写结果，其他 Agent 订阅感兴趣的消息。优点是解耦，缺点是黑板可能成为瓶颈。"
  },
  {
    id: "t14-q03",
    topicId: 14,
    type: "judge",
    difficulty: 1,
    question: "多 Agent 系统天然比单 Agent 更可靠。",
    answer: false,
    tags: ["基础"],
    explanation: "多 Agent 引入了通信开销、时序依赖、冲突协调等额外复杂度。如果子 Agent 之间缺乏完善的错误传递和降级机制，系统整体可靠性反而可能低于精心设计的单 Agent。"
  },
  // ===== 场景应用题 =====
  {
    id: "t14-q04",
    topicId: 14,
    type: "single",
    difficulty: 3,
    question: "你的多 Agent 系统中，数据分析 Agent 需要等数据采集 Agent 完成后再执行。以下哪种方案最合理？",
    options: [
      "数据分析 Agent 轮询数据库每秒检查一次",
      "用消息队列：采集 Agent 完成后发送完成事件，分析 Agent 订阅该事件触发执行",
      "数据分析 Agent 和采集 Agent 同时启动，谁快谁先输出",
      "用 setTimeout 延迟 5 秒启动分析 Agent"
    ],
    answer: 1,
    tags: ["编排"],
    explanation: "消息队列实现的事件驱动编排是最可靠的依赖管理方式。轮询浪费资源且不可靠，同时启动可能拿到不完整数据，固定延迟在变长任务中不可靠。消息队列天然支持 exactly-once 语义和持久化。"
  },
  {
    id: "t14-q05",
    topicId: 14,
    type: "multi",
    difficulty: 3,
    question: "一个代码审查多 Agent 系统包含：代码分析 Agent、安全检查 Agent、风格检查 Agent。它们可能给出冲突的建议，以下哪些冲突解决策略是合理的？",
    options: [
      "设置优先级：安全检查 Agent 的建议优先于风格检查",
      "将冲突建议汇总发送给用户决策",
      "随机选择一个 Agent 的建议忽略另一个",
      "用另一个仲裁 Agent 评估两条建议并推荐最佳方案"
    ],
    answer: [0, 1, 3],
    tags: ["冲突解决"],
    explanation: "随机选择缺乏系统性，不适合生产环境。优先级分级（安全 > 功能 > 风格）、用户仲裁、自动仲裁都是合理的冲突解决策略，可根据场景组合使用。"
  },
  {
    id: "t14-q06",
    topicId: 14,
    type: "single",
    difficulty: 4,
    question: "你的多 Agent 系统在高峰期消息队列积压严重。以下哪个方案能从根本上缓解？",
    options: [
      "增大队列容量不设上限",
      "给消息设置 TTL + 背压机制：当队列深度超过阈值时，通知上游 Agent 减速",
      "丢弃旧消息只处理最新的",
      "把消息队列换成数据库"
    ],
    answer: 1,
    tags: ["背压"],
    explanation: "无限队列 = 无限延迟。背压（Backpressure）是流式系统的标准方案：当消费者处理不过来时，通过信号通知生产者限速。丢弃消息可能丢失关键任务；数据库不能替代消息队列的发布-订阅语义。"
  },
  {
    id: "t14-q07",
    topicId: 14,
    type: "multi",
    difficulty: 4,
    question: "设计多 Agent 系统时，以下哪些应该由消息格式规范化解决？",
    options: [
      "Agent A 输出的 JSON 字段名是 'user_name'，Agent B 期望的是 'username'",
      "不同 Agent 使用不同的时间格式（ISO 8601 vs Unix timestamp）",
      "Agent 间的网络延迟",
      "Agent 内部推理速度"
    ],
    answer: [0, 1],
    tags: ["消息格式"],
    explanation: "字段命名和时间格式应在消息协议层统一规范（如 Protobuf schema 或 JSON Schema 校验）。网络延迟和推理速度是运行时性能问题，需要队列缓冲和超时策略解决，不是格式规范化能解决的。"
  },
  // ===== 坑点/反模式题 =====
  {
    id: "t14-q08",
    topicId: 14,
    type: "single",
    difficulty: 4,
    question: "一个多 Agent 系统使用全局共享 State，所有 Agent 都能随意读写。线上出现 Agent A 修改了 B 正在读取的数据导致 B 决策错误。这种问题的根因是？",
    options: [
      "Agent 太多",
      "缺少并发控制：没有读写锁或乐观锁保护共享状态",
      "应该用更快的 Agent",
      "State 太大了"
    ],
    answer: 1,
    tags: ["并发控制"],
    explanation: "共享可变状态是并发编程的经典难题。多 Agent 环境下，要么给 State 分区（每个 Agent 只有自己的写入区域），要么引入版本号/乐观锁机制。无控制的共享写入必然导致竞态条件。"
  },
  {
    id: "t14-q09",
    topicId: 14,
    type: "single",
    difficulty: 4,
    question: "团队设计了 15 个互相调用的 Agent，形成一个复杂的网状依赖关系。最主要的隐患是什么？",
    options: [
      "Agent 数量多不好记名字",
      "网状依赖导致拓扑难以理解、死锁风险高、故障传播范围不可控",
      "需要更多 GPU",
      "前端渲染太慢"
    ],
    answer: 1,
    tags: ["反模式"],
    explanation: "Agent 间的依赖关系应该保持清晰层次（树状或 DAG），而不是网状。网状依赖的故障会级联传播（一个慢 → 全链慢），且任何 Agent 的变更都可能影响不可预知的上游/下游。"
  },
  {
    id: "t14-q10",
    topicId: 14,
    type: "multi",
    difficulty: 5,
    question: "以下哪些是多 Agent 系统在生产中的经典翻车场景？",
    options: [
      "两个 Agent 死循环互相调用直到 token 耗尽",
      "Supervisor Agent 崩溃导致所有子 Agent 孤儿进程继续运行",
      "消息丢失导致下游 Agent 永远等待不触发",
      "所有 Agent 同时调用同一个限流 API 全部被 429 拒绝"
    ],
    answer: [0, 1, 2, 3],
    tags: ["事故"],
    explanation: "全部是真实事故：循环调用需要深度限制 + 回路检测；Supervisor 崩溃需要心跳 + 优雅关闭传播；消息丢失需要持久化 + 确认机制；雷同限流需要全局调用协调或 Jitter 分散。"
  },
  // ===== 代码题 =====
  {
    id: "t14-q11",
    topicId: 14,
    type: "code",
    difficulty: 4,
    lang: "javascript",
    question: "实现基于消息队列的 Agent 通信分发器。每个 Agent 注册自己订阅的消息类型（topic），dispatcher.dispatch(topic, message) 将消息路由到所有订阅该 topic 的 Agent 回调。",
    template: `// Agent 消息分发器
class AgentDispatcher {
  constructor() {
    // TODO: 初始化订阅表
  }

  // agentId 订阅 topic，收到消息时回调 handler
  subscribe(agentId, topic, handler) {
    // TODO
  }

  // 取消 agentId 对 topic 的订阅
  unsubscribe(agentId, topic) {
    // TODO
  }

  // 分发消息：调用所有订阅此 topic 的 handler
  dispatch(topic, message) {
    // TODO: 返回被调用的 agentId 数组
  }
}

// 测试
const d = new AgentDispatcher();
const results = [];

d.subscribe('agent-a', 'task.complete', (msg) => results.push('a:' + msg.taskId));
d.subscribe('agent-b', 'task.complete', (msg) => results.push('b:' + msg.taskId));
d.subscribe('agent-a', 'log.error', (msg) => results.push('err:' + msg.code));

const called = d.dispatch('task.complete', { taskId: 'T42' });
console.log(JSON.stringify(called.sort()));
console.log(JSON.stringify(results.sort()));

d.unsubscribe('agent-a', 'task.complete');
const called2 = d.dispatch('task.complete', { taskId: 'T43' });
console.log(JSON.stringify(called2));`,
    expected: ["[\"agent-a\",\"agent-b\"]", "[\"a:T42\",\"b:T42\"]", "[\"agent-b\"]"],
    explanation: "分发器是多 Agent 通信的基础设施。核心数据结构：Map<topic, Map<agentId, handler>> 实现 topic → agent 的二级索引。dispatch 遍历 topic 下所有 handler 执行，返回触发的 agent 列表供监控。生产环境还需考虑异步处理、错误隔离（一个 handler 崩溃不影响其他）。"
  },
  {
    id: "t14-q12",
    topicId: 14,
    type: "code",
    difficulty: 5,
    lang: "javascript",
    question: "实现多 Agent 调用的回路检测器。记录 Agent 调用链，当检测到环路（同一 Agent 被调用两次）时抛出错误。",
    template: `// Agent 调用回路检测器
class LoopDetector {
  constructor() {
    this.callStack = []; // 当前调用栈
  }

  // 进入 Agent 调用前调用，返回 true 表示安全，false 表示检测到回路
  enter(agentId) {
    // TODO: 检查是否回路，记录调用
  }

  // 退出 Agent 调用后调用
  leave(agentId) {
    // TODO: 从调用栈移除
  }
}

// 测试
const detector = new LoopDetector();
console.log(detector.enter('A')); // A
console.log(detector.enter('B')); // A->B
console.log(detector.enter('C')); // A->B->C
console.log(detector.enter('A')); // A->B->C->A 回路！
detector.leave('C');
detector.leave('B');
detector.leave('A');`,
    expected: ["true", "true", "true", "false"],
    explanation: "回路检测是多 Agent 系统的安全机制。用调用栈（数组）记录当前嵌套的 Agent 调用链，enter 时检查 agentId 是否已在栈中。这类似于操作系统检测死锁的资源分配图环检测。"
  }
];
