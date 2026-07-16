import type { Question } from "@/types";

// 09 Agent 架构
export const T09: Question[] = [
  // ---- 概念级 ----
  {
    id: "t09-q01",
    topicId: 9,
    type: "single",
    difficulty: 2,
    question: "Plan-and-Execute 架构与 ReAct 架构的核心区别是？",
    options: [
      "Plan-and-Execute 先生成完整计划再逐步执行；ReAct 每步都重新思考",
      "两者完全等价",
      "Plan-and-Execute 不允许使用工具",
      "ReAct 不允许制定计划"
    ],
    answer: 0,
    tags: ["架构", "Plan-Execute"],
    explanation: "Plan-and-Execute 在开始时生成完整的多步计划，然后按计划逐步执行，每步检查是否符合预期。ReAct 则是每步都做一次 Reason→Act→Observe 循环，没有预先生成的全局计划。前者适合明确任务，后者适合探索性任务。"
  },
  {
    id: "t09-q02",
    topicId: 9,
    type: "single",
    difficulty: 2,
    question: "Agent 架构中 Memory（记忆）模块的典型工作位置是？",
    options: [
      "在 Observe 之后写入关键信息，在 Plan 之前读取历史",
      "只在程序启动时写入一次",
      "只在程序结束时写入",
      "在整个循环之外独立运行"
    ],
    answer: 0,
    tags: ["架构", "Memory"],
    explanation: "标准的记忆工作流程：每轮 Observe 得到工具结果后，提取关键信息写入 Memory；下一轮 Plan 时从 Memory 读取历史上下文辅助决策。这个位置确保了记忆的时效性和完整性。"
  },
  {
    id: "t09-q03",
    topicId: 9,
    type: "single",
    difficulty: 2,
    question: "Multi-Agent 架构中，Orchestrator Agent 的主要职责是？",
    options: [
      "分解任务、分发给子 Agent、汇总结果",
      "只负责执行具体的工具调用",
      "替换所有子 Agent 的能力",
      "存储所有对话历史"
    ],
    answer: 0,
    tags: ["架构", "Multi-Agent"],
    explanation: "Orchestrator（编排器）是 Multi-Agent 系统的协调中心：接收用户请求 → 分解为子任务 → 分发给专门的子 Agent → 收集结果并汇总 → 向用户输出。它是典型的'分而治之'模式在 Agent 架构中的体现。"
  },
  // ---- 场景应用题 ----
  {
    id: "t09-q04",
    topicId: 9,
    type: "multi",
    difficulty: 3,
    question: "你正在设计一个用于自动化运维的 Agent。需要考虑哪些架构层面的鲁棒性设计？",
    options: [
      "工具调用超时与重试上限",
      "步数上限与循环检测",
      "上下文过长的截断/摘要策略",
      "界面配色方案"
    ],
    answer: [0, 1, 2],
    tags: ["场景", "鲁棒性"],
    explanation: "Agent 架构的鲁棒性关注运行时的可靠性：超时防止单个工具卡死整个流程、步数上限防止无限循环、上下文截断防止 token 耗尽。界面配色属于前端 UI 设计，不在 Agent 架构层面。"
  },
  {
    id: "t09-q05",
    topicId: 9,
    type: "single",
    difficulty: 3,
    question: "Agent 在处理一个多步骤任务时，第 3 步的工具调用抛出了非预期异常。ReAct 架构下 Agent 应该？",
    options: [
      "在 Observe 阶段捕获异常信息，Reason 阶段分析原因，决定重试或调整计划",
      "直接终止，报错退出",
      "忽略错误继续执行第 4 步",
      "重新从第 1 步开始执行"
    ],
    answer: 0,
    tags: ["场景", "异常处理"],
    explanation: "ReAct 架构的优势就在于错误恢复：Observe 阶段捕获异常，Reason 阶段分析根因（如网络超时可重试，参数错误需修正），然后 Act 阶段执行修正动作。这比直接终止或忽略错误更智能。"
  },
  {
    id: "t09-q06",
    topicId: 9,
    type: "single",
    difficulty: 4,
    question: "你的 Agent 需要在 3 个独立的 LLM 服务之间做负载均衡和 fallback。在架构上最合理的位置是？",
    options: [
      "在 Agent 主循环与 LLM API 之间插入一个 Model Gateway 层",
      "在每个 Tool 中各自实现 fallback 逻辑",
      "在用户前端做负载均衡",
      "把 3 个 LLM URL 写死在 prompt 中让模型自己选"
    ],
    answer: 0,
    tags: ["场景", "架构分层"],
    explanation: "Model Gateway 是架构分层的典型实践：Agent 主循环不感知底层有多个模型，只与 Gateway 交互；Gateway 负责负载均衡、健康检查、fallback。这保持了关注点分离，每个层次各自独立演进。"
  },
  {
    id: "t09-q07",
    topicId: 9,
    type: "multi",
    difficulty: 4,
    question: "你设计的 Agent 有 30 轮对话历史且每轮都包含工具调用和结果。在发送下一条 LLM 请求时，以下哪些上下文管理策略合理？",
    options: [
      "将早期轮次的工具结果做摘要压缩，只保留关键结论",
      "使用滑动窗口只保留最近 N 轮完整上下文",
      "全文保留所有历史，不做任何处理",
      "对已完成的任务阶段做总结，替换掉详细的中间过程"
    ],
    answer: [0, 1, 3],
    tags: ["场景", "上下文管理"],
    explanation: "上下文管理是 Agent 架构的关键挑战：摘要压缩保留信息而减少 token、滑动窗口保留近期细节、阶段性总结平衡完整性和长度。全文保留在 30 轮后可能超过模型的上下文窗口限制。"
  },
  // ---- 坑点/反模式/最佳实践 ----
  {
    id: "t09-q08",
    topicId: 9,
    type: "multi",
    difficulty: 4,
    question: "以下哪些是 Agent 架构设计中的常见反模式？",
    options: [
      "Agent 主循环中没有状态管理，每次 LLM 请求都是无状态的",
      "把所有的业务逻辑和错误处理都塞进一个 Agent Loop 函数中",
      "没有实现观测和追踪（observability），Agent 内部决策完全不透明",
      "过度抽象：为简单的 if-else 分支也设计了复杂的 Agent 架构"
    ],
    answer: [0, 1, 2, 3],
    tags: ["反模式", "架构"],
    explanation: "四个全典型：无状态导致无法记忆和上下文连续；单函数膨胀降低可维护性；无观测让调试变成黑盒；过度抽象增加复杂度。好的 Agent 架构应分层清晰、状态显式管理、可观测、复杂度与问题匹配。"
  },
  {
    id: "t09-q09",
    topicId: 9,
    type: "judge",
    difficulty: 1,
    question: "所有 Agent 架构都必须包含显式的 Plan 步骤。",
    answer: false,
    tags: ["架构", "概念"],
    explanation: "纯 Reactive Agent 架构没有显式的 Plan 步骤，直接根据当前输入和状态做出反应。Plan-and-Execute 和 ReAct 包含规划（显式或隐式），但不是所有 Agent 范式都需要。架构选择取决于任务特性。"
  },
  {
    id: "t09-q10",
    topicId: 9,
    type: "single",
    difficulty: 4,
    question: "Agent 每轮循环都需要调用 LLM，10 轮循环后总 token 消耗远高于直接回答问题。以下哪种情况 Agent 的使用仍然是合理的？",
    options: [
      "任务需要多步工具调用且每步的结果不可预知，Agent 的循环开销是可接受的",
      "任何情况下 Agent 都比直接提问好",
      "Agent 的 token 消耗无所谓",
      "只要最终结果正确，哪怕 100 轮循环也合理"
    ],
    answer: 0,
    tags: ["最佳实践", "成本控制"],
    explanation: "Agent 的额外 token 开销应换来无法简单替代的价值——即任务的非确定性需要逐步探索。如果任务可以通过单次 LLM 调用完成，就不该引入 Agent 循环。'100 轮也合理'忽略了成本效益比。"
  },
  // ---- 代码题 ----
  {
    id: "t09-q11",
    topicId: 9,
    type: "code",
    difficulty: 5,
    lang: "javascript",
    question: "实现一个最小 ReAct Loop 执行器。它接收 tasks 数组（每个 task 是一个 {type, content} 对象，type 为 'reason'/'act'/'observe'），按 Reason→Act→Observe 循环执行。要求：1) 循环上限 maxSteps=10；2) 连续 3 次相同的 act content 时检测到循环并终止；3) observe 如果 content 以'ERROR:'开头则终止循环。",
    template: `class ReActLoop {
  constructor(maxSteps = 10) {
    this.maxSteps = maxSteps;
    this.steps = 0;
    this.actHistory = [];
    this.results = [];
  }

  // 执行一步：返回该步的结果描述
  executeStep(task) {
    // TODO: 根据 type 执行不同逻辑
    // reason → 记录思考，返回 'thinking...'
    // act → 记录动作，检测连续重复和步数上限
    // observe → 记录观察，检测错误终止
  }

  // 运行完整循环
  run(tasks) {
    // TODO: 遍历 tasks 执行，遇到终止条件时停止
    // 返回结果数组
  }
}

// 测试：正常循环
const loop1 = new ReActLoop();
console.log(loop1.run([
  { type: 'reason', content: '我需要查天气' },
  { type: 'act', content: 'getWeather("北京")' },
  { type: 'observe', content: '晴天 25°C' }
]).join(','));

// 测试：循环检测（3次相同act）
const loop2 = new ReActLoop();
console.log(loop2.run([
  { type: 'reason', content: '尝试' },
  { type: 'act', content: 'search' },
  { type: 'observe', content: 'not found' },
  { type: 'reason', content: '再试' },
  { type: 'act', content: 'search' },
  { type: 'observe', content: 'not found' },
  { type: 'reason', content: '再来' },
  { type: 'act', content: 'search' },
  { type: 'observe', content: 'not found' }
]).slice(-1)[0]);

// 测试：错误终止
const loop3 = new ReActLoop();
console.log(loop3.run([
  { type: 'act', content: 'doSomething' },
  { type: 'observe', content: 'ERROR: connection refused' }
]).slice(-1)[0]);
`,
    expected: ["thinking...,getWeather(\"北京\"): 晴天 25°C", "LOOP_DETECTED", "ERROR: connection refused"],
    answer: `class ReActLoop {
  constructor(maxSteps = 10) {
    this.maxSteps = maxSteps;
    this.steps = 0;
    this.actHistory = [];
    this.results = [];
  }

  executeStep(task) {
    this.steps++;
    if (this.steps > this.maxSteps) {
      return 'MAX_STEPS_EXCEEDED';
    }

    if (task.type === 'reason') {
      return 'thinking...';
    }

    if (task.type === 'act') {
      this.actHistory.push(task.content);
      const recent = this.actHistory.slice(-3);
      if (recent.length === 3 && recent.every(a => a === recent[0])) {
        return 'LOOP_DETECTED';
      }
      return task.content;
    }

    if (task.type === 'observe') {
      return task.content;
    }

    return 'unknown';
  }

  run(tasks) {
    for (const task of tasks) {
      const result = this.executeStep(task);
      this.results.push(result);
      if (result === 'LOOP_DETECTED' || result === 'MAX_STEPS_EXCEEDED' || result.startsWith('ERROR:')) {
        break;
      }
    }
    return this.results;
  }
}`,
    explanation: "ReActLoop 实现了 Agent 执行层最核心的三个安全机制：步数上限（maxSteps 防止无限循环）、连续重复动作检测（3 次相同 act 触发 LOOP_DETECTED）、错误传播（ERROR: 前缀终止循环）。这些防御措施是生产级 Agent 的必备要素。executeStep 通过 type 字段分发不同阶段的行为。"
  },
  {
    id: "t09-q12",
    topicId: 9,
    type: "judge",
    difficulty: 1,
    question: "Agent 架构中，每一步 act 之前都必须执行一次 reason，这是 ReAct 循环的硬性要求。",
    answer: false,
    tags: ["架构", "ReAct"],
    explanation: "ReAct 是一种设计范式而非硬性要求。在实际实现中，可以根据场景优化：简单的确定性操作可以跳过 reason 直接执行；连续的同类型操作可以批量 reason。关键是理解范式背后的思想——'思考驱动行动'——而不是机械照搬步骤。"
  }
];
