import type { Question } from "@/types";

// 01 Agent 基础
export const T01: Question[] = [
  // ---- 概念级 ----
  {
    id: "t01-q01",
    topicId: 1,
    type: "single",
    difficulty: 1,
    question: "以下哪个不是 LLM Agent 区别于普通 LLM 对话的核心特征？",
    options: [
      "具备工具调用能力",
      "具备记忆与状态管理",
      "可自主规划多步任务",
      "每次回答都返回相同字数"
    ],
    answer: 3,
    tags: ["概念", "Agent定义"],
    explanation: "Agent 的核心在于自主规划、工具调用和状态维护；输出字数由其策略和模型本身决定，并非 Agent 的本质特征。"
  },
  {
    id: "t01-q02",
    topicId: 1,
    type: "single",
    difficulty: 2,
    question: "经典 ReAct 循环的单步顺序是？",
    options: [
      "Plan → Execute → Train",
      "Reason → Act → Observe",
      "Encode → Decode → Sample",
      "Prompt → Embed → Retrieve"
    ],
    answer: 1,
    tags: ["ReAct", "循环"],
    explanation: "ReAct = Reasoning + Acting。每轮先思考（Reason），再行动（Act / 调用工具），最后观察结果（Observe），下一轮据此调整。"
  },
  {
    id: "t01-q03",
    topicId: 1,
    type: "single",
    difficulty: 2,
    question: "Agent 中 Tool 的标准描述三要素是？",
    options: [
      "name、description、parameters(JSON Schema)",
      "author、version、license",
      "URL、headers、body",
      "env、apiKey、modelName"
    ],
    answer: 0,
    tags: ["Tool", "Schema"],
    explanation: "在 Function Calling 风格下，Tool 由 name（名称）、description（功能描述）、parameters（JSON Schema 参数定义）三要素描述，模型据此决定是否调用及如何调用。"
  },
  // ---- 场景应用题 ----
  {
    id: "t01-q04",
    topicId: 1,
    type: "single",
    difficulty: 3,
    question: "你正在开发一个客服 Agent，用户问'帮我查一下上周三的订单'。Agent 应该先调用哪个工具？",
    options: [
      "searchOrders，因为需要先获取订单数据",
      "getCurrentDate，因为需要把'上周三'转换成具体日期",
      "cancelOrder，因为用户可能想取消",
      "直接回复用户'请提供订单号'"
    ],
    answer: 1,
    tags: ["场景", "工具选择"],
    explanation: "自然语言中的相对时间（如'上周三'）需要先解析为绝对日期。Agent 应先调用日期工具获取精确日期，再传给搜索工具。这体现了工具链式依赖的典型场景。"
  },
  {
    id: "t01-q05",
    topicId: 1,
    type: "multi",
    difficulty: 3,
    question: "Agent 在处理'帮我订一张明天北京飞上海的机票'时，合理的工具调用序列应包括？",
    options: [
      "先调用 searchFlights 获取航班列表",
      "在得到航班列表后让用户确认，再调用 bookFlight",
      "一次性把所有 tools 的 description 拼成 prompt 发给模型",
      "直接调用 bookFlight 并随便选一个航班"
    ],
    answer: [0, 1],
    tags: ["场景", "工具编排"],
    explanation: "订票场景涉及搜索-确认-下单的多步流程，工具调用存在依赖关系。Agent 应先搜索再确认再下单，而非跳过用户确认直接下单。"
  },
  {
    id: "t01-q06",
    topicId: 1,
    type: "multi",
    difficulty: 4,
    question: "你构建了一个能读写文件的 Agent，用户说'把所有 .txt 文件中的 foo 替换成 bar'。Agent 执行时哪些是合理行为？",
    options: [
      "先用 search_file 列出所有 .txt 文件",
      "逐个读取文件内容，用 replace 工具替换",
      "不检查文件内容，直接对所有 .txt 写入 bar",
      "替换完成后给用户一个变更摘要"
    ],
    answer: [0, 1, 3],
    tags: ["场景", "文件操作"],
    explanation: "安全的批量文件操作应遵循：搜索→读取→替换→汇报的模式。跳过读取直接写入是危险的，可能覆盖非预期文件。变更摘要也是良好 Agent UX 的体现。"
  },
  {
    id: "t01-q07",
    topicId: 1,
    type: "single",
    difficulty: 3,
    question: "Agent 在调用一个可能耗时较长的工具（如发送邮件）时，最佳实践是？",
    options: [
      "设置合理的超时时间，超时后告知用户并询问是否重试",
      "无限等待直到成功",
      "立即返回失败",
      "跳过该工具直接执行下一步"
    ],
    answer: 0,
    tags: ["场景", "超时处理"],
    explanation: "对耗时工具必须设置超时并处理超时场景。无限等待会卡住整个 Agent Loop；直接跳则可能丢失关键操作。最佳实践是超时后做出反馈，让 Agent 或用户决定下一步。"
  },
  // ---- 坑点/反模式/最佳实践 ----
  {
    id: "t01-q08",
    topicId: 1,
    type: "multi",
    difficulty: 4,
    question: "以下哪些是 Agent 开发中的常见坑点？",
    options: [
      "工具描述写得太模糊，模型频繁错误调用",
      "没有设置 maxSteps 导致 Agent 进入无限循环",
      "工具返回的内容不经截断直接塞回上下文，导致 token 爆炸",
      "把所有工具注册给 Agent，不管是否和当前任务相关"
    ],
    answer: [0, 1, 2, 3],
    tags: ["坑点", "反模式"],
    explanation: "四个选项全是典型坑点：模糊描述误导模型、无步数上限导致死循环、长返回值撑爆上下文、无关工具增加决策噪音。每个都会让 Agent 在实际场景中翻车。"
  },
  {
    id: "t01-q09",
    topicId: 1,
    type: "judge",
    difficulty: 1,
    question: "给 Agent 注册越多的 Tool，它解决问题的能力就越强。",
    answer: false,
    tags: ["反模式"],
    explanation: "过多的 Tool 会增加模型的决策负担，导致选择困难或频繁选错。应按需注册相关工具，Tool 描述要精确，数量精简。质量比数量重要得多。"
  },
  {
    id: "t01-q10",
    topicId: 1,
    type: "single",
    difficulty: 4,
    question: "当 Agent 陷入'调用工具A → 结果不满意 → 再次调用工具A → 仍不满意 → 再次调用工具A'的死循环时，最有效的防御措施是？",
    options: [
      "设置 maxSteps 上限和连续相同动作检测",
      "每次循环前清空上下文",
      "禁用所有可能循环的工具",
      "让用户手动停止"
    ],
    answer: 0,
    tags: ["坑点", "循环检测"],
    explanation: "maxSteps 是硬上限兜底，连续相同动作检测是软保护。两者结合才能在 Agent 进入无意义循环时及时终止，避免浪费 token 和时间。清空上下文会让 Agent 丢失状态，禁用工具则过于粗暴。"
  },
  // ---- 代码题 ----
  {
    id: "t01-q11",
    topicId: 1,
    type: "code",
    difficulty: 4,
    lang: "javascript",
    question: "实现一个最小 Tool 注册和调用器：registerTool 注册工具，callTool 通过名称和参数调用工具。如果工具不存在，抛出 'Tool not found' 错误。",
    template: `class ToolRegistry {
  constructor() {
    this.tools = {};
  }

  // 注册工具：name 名称，description 描述，schema JSON Schema 参数定义，fn 执行函数
  registerTool(name, description, schema, fn) {
    // TODO
  }

  // 列出所有已注册工具（返回 {name, description, schema} 数组）
  listTools() {
    // TODO
  }

  // 调用工具：name 工具名，args 参数对象。工具不存在时抛出 Error('Tool not found: ' + name)
  callTool(name, args) {
    // TODO
  }
}

const registry = new ToolRegistry();
registry.registerTool('getWeather', '查询城市天气', { city: 'string' }, (args) => \`\${args.city}: 晴天\`);
registry.registerTool('calculator', '数学计算', { expr: 'string' }, (args) => eval(args.expr));
console.log(registry.listTools().length);
console.log(registry.callTool('getWeather', { city: '北京' }));
try { registry.callTool('nonexistent', {}); } catch(e) { console.log(e.message); }`,
    expected: ["2", "北京: 晴天", "Tool not found: nonexistent"],
    answer: `class ToolRegistry {
  constructor() {
    this.tools = {};
  }
  registerTool(name, description, schema, fn) {
    this.tools[name] = { name, description, schema, fn };
  }
  listTools() {
    return Object.values(this.tools).map(t => ({ name: t.name, description: t.description, schema: t.schema }));
  }
  callTool(name, args) {
    const tool = this.tools[name];
    if (!tool) throw new Error('Tool not found: ' + name);
    return tool.fn(args);
  }
}`,
    explanation: "ToolRegistry 是 Agent 工具系统的核心：registerTool 存储工具元数据（name/desc/schema/fn），listTools 暴露给模型做工具选择，callTool 执行实际调用。工具不存在时抛错是防御性编程的必要措施，避免静默失败。"
  },
  {
    id: "t01-q12",
    topicId: 1,
    type: "judge",
    difficulty: 1,
    question: "Agent 一定需要 LLM 才能实现，纯规则驱动的系统不能称为 Agent。",
    answer: false,
    tags: ["定义", "概念"],
    explanation: "Agent 是自主决策实体的抽象范式。历史上规则 Agent（如早期的 ELIZA）、强化学习 Agent 都早于 LLM Agent 存在。LLM Agent 只是当前主流形态，并非唯一实现方式。"
  }
];
