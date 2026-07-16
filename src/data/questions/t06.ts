import type { Question } from "@/types";

// 06 Function Calling
export const T06: Question[] = [
  // ---- 概念级 ----
  {
    id: "t06-q01",
    topicId: 6,
    type: "single",
    difficulty: 2,
    question: "OpenAI 风格的 Function Calling 完整流程是？",
    options: [
      "模型直接执行函数并返回结果",
      "模型输出结构化 tool_call → 应用层执行 → 结果回传给模型",
      "前端解析参数后直接调用后端 API",
      "模型以自然语言描述需要做什么，应用层提取关键字"
    ],
    answer: 1,
    tags: ["Function Calling", "流程"],
    explanation: "模型只负责决策（是否调用、调用哪个、传什么参数），输出结构化 tool_call。应用层执行真正的函数，将结果以 tool role 的消息格式回传给模型，模型据此生成最终回复或继续调用。"
  },
  {
    id: "t06-q02",
    topicId: 6,
    type: "single",
    difficulty: 2,
    question: "Tool 的参数定义建议使用什么格式？",
    options: ["XML Schema", "JSON Schema", "YAML", "Protobuf"],
    answer: 1,
    tags: ["Schema", "规范"],
    explanation: "OpenAI、Anthropic、Google 等主流 LLM 的 Function Calling / Tool Use 都使用 JSON Schema 描述参数。JSON Schema 能精确表达类型、必填项、枚举值、嵌套结构等约束。"
  },
  {
    id: "t06-q03",
    topicId: 6,
    type: "single",
    difficulty: 2,
    question: "当模型一次返回多个 tool_calls 时（并行调用），每个 tool_call 包含的字段是？",
    options: [
      "只有 function name",
      "id、type、function（含 name 和 arguments）",
      "HTTP method 和 URL",
      "自然语言描述"
    ],
    answer: 1,
    tags: ["并行调用", "协议"],
    explanation: "每个 tool_call 对象包含唯一 id（用于结果回填匹配）、type（通常为'function'）、function.name 和 function.arguments（JSON 字符串）。应用层按 id 将执行结果一一对应地回传给模型。"
  },
  // ---- 场景应用题 ----
  {
    id: "t06-q04",
    topicId: 6,
    type: "single",
    difficulty: 3,
    question: "你的 Agent 注册了两个 Tool：getWeather(city) 和 searchWeb(query)。用户说'北京今天适合出去玩吗？'，模型返回了 searchWeb('北京今天天气')。这个行为说明什么？",
    options: [
      "getWeather 的 description 不够清晰，模型没有意识到应该用它",
      "searchWeb 总是优于专用工具",
      "模型偏好使用通名名称的工具",
      "这是正确行为，天气信息本来就应该搜索"
    ],
    answer: 0,
    tags: ["场景", "工具选择"],
    explanation: "当有专用工具 getWeather 时，模型应通过 description 识别出它更适合。如果模型选了泛化的 searchWeb，说明 getWeather 的 description 可能没有明确说明它'查询指定城市的实时天气'，导致模型未建立正确的映射。"
  },
  {
    id: "t06-q05",
    topicId: 6,
    type: "multi",
    difficulty: 3,
    question: "设计一个'发送邮件'的 Tool 时，以下哪些是好的参数设计？",
    options: [
      "to 参数（收件人）设为 required 且用 format: email 约束格式",
      "body 参数设为 required，description 说明支持 Markdown",
      "cc 参数设为可选，description 说明多个地址用逗号分隔",
      "password 参数用于验证发件人身份，但应在 description 中暴露密码格式"
    ],
    answer: [0, 1, 2],
    tags: ["场景", "Tool设计"],
    explanation: "好的 Tool 参数设计：明确必填/可选、类型约束、格式说明。但 password 绝不应作为 Tool 参数暴露——认证信息应由应用层从环境变量注入，不在 prompt 中传输。这既是安全最佳实践，也防止模型错误地'编造'密码。"
  },
  {
    id: "t06-q06",
    topicId: 6,
    type: "single",
    difficulty: 4,
    question: "你的 Agent 调用了 searchFiles(pattern: '*.js')，工具返回了 500 个文件名。你直接把整个结果列表（约 15KB）放进下一条消息的 tool result 中。最可能发生的问题是？",
    options: [
      "上下文窗口被大量非关键信息占据，后续对话 token 不足",
      "模型会崩溃退出",
      "工具调用会失败",
      "文件名会被截断"
    ],
    answer: 0,
    tags: ["场景", "结果截断"],
    explanation: "工具返回结果过长时，必须进行截断或摘要处理。500 个文件名对后续对话来说信息密度极低，会快速耗尽上下文窗口。应在应用层做后处理：只返回前 N 个或做统计摘要，让模型知道'有 500 个文件，前 10 个是...'。"
  },
  {
    id: "t06-q07",
    topicId: 6,
    type: "multi",
    difficulty: 4,
    question: "模型调用了 tool_call，但 arguments 中的 JSON 格式有问题（缺少引号、多了逗号等）。你应该如何处理？",
    options: [
      "在 JSON.parse 外套 try-catch，解析失败时返回明确的错误信息给模型，让模型修正后重试",
      "直接报错终止 Agent",
      "用正则尝试修复常见的 JSON 格式问题（补引号、去尾部逗号）",
      "忽略这个 tool_call，让模型继续生成"
    ],
    answer: [0, 2],
    tags: ["场景", "容错处理"],
    explanation: "模型生成的 JSON 参数偶尔会有格式问题。最佳策略是防御性解析：先尝试 JSON.parse，失败后用正则修复常见问题再试，仍失败则把详细错误回传给模型让它重新生成。直接忽略或终止都过于粗暴。"
  },
  // ---- 坑点/反模式/最佳实践 ----
  {
    id: "t06-q08",
    topicId: 6,
    type: "multi",
    difficulty: 4,
    question: "在设计 Agent 的 Tool 系统时，以下哪些是常见反模式？",
    options: [
      "Tool 的 description 写得太冗长或太简略，模型无法准确判断使用场景",
      "一个 Tool 承担过多职责（如'doEverything'），它应该被拆分为多个原子 Tool",
      "Tool 返回的错误信息是原始异常堆栈，没有可读的摘要",
      "所有 Tool 的参数都设计为可选且没有默认值"
    ],
    answer: [0, 1, 2, 3],
    tags: ["反模式", "Tool设计"],
    explanation: "四个都是实际中的反模式：description 需精准且包含正反例；原子性帮助模型组合调用；错误信息应结构化（success/error/data）；参数应有清晰的必填/可选/默认值语义。糟糕的 Tool 设计会直接导致模型用错或不用工具。"
  },
  {
    id: "t06-q09",
    topicId: 6,
    type: "judge",
    difficulty: 1,
    question: "Function Calling 中，模型可以选择不调用任何工具，直接返回文本。",
    answer: true,
    tags: ["基础", "工具调用"],
    explanation: "模型自主决定是否调用工具。如果认为可以直接回答，就可能返回纯文本而非 tool_call。应用层需要处理有/无 tool_call 两种响应路径。有些 API 支持 tool_choice: 'required' 强制要求模型调用工具。"
  },
  {
    id: "t06-q10",
    topicId: 6,
    type: "single",
    difficulty: 4,
    question: "你的 Agent 在执行 tool_call 时，用户同时发来了一条新消息（如'不用了，改搜新闻'）。正确的中断处理方式是？",
    options: [
      "置一个 abort 标志，当前 tool_call 完成后检查标志，若已中断则丢弃结果并处理新消息",
      "忽略新消息直到当前 tool_call 完成",
      "强制杀掉正在执行的工具进程",
      "两条消息并行处理"
    ],
    answer: 0,
    tags: ["最佳实践", "中断处理"],
    explanation: "Agent 应支持可中断的工具调用。设置 abort 标志 + 工具完成后检查的模式既不会造成资源泄漏（如文件句柄未关闭），又能及时响应用户的新意图。强制杀进程可能导致状态不一致。"
  },
  // ---- 代码题 ----
  {
    id: "t06-q11",
    topicId: 6,
    type: "code",
    difficulty: 5,
    lang: "javascript",
    question: "实现一个基于 JSON Schema 的参数校验器。给定一个 schema 对象（含 type、properties、required）和一个待校验的参数对象，返回校验结果 { valid: boolean, errors: string[] }。至少支持：必填项检查、类型检查（string/number/boolean）。",
    template: `function validateArgs(schema, args) {
  const errors = [];
  const required = schema.required || [];

  // TODO: 检查必填项
  // TODO: 检查每个属性的类型

  return { valid: errors.length === 0, errors };
}

// 测试
const schema = {
  type: 'object',
  properties: {
    city: { type: 'string' },
    days: { type: 'number' }
  },
  required: ['city']
};

console.log(validateArgs(schema, { city: '北京', days: 3 }).valid);  // true
console.log(validateArgs(schema, { days: 3 }).errors[0]);           // 缺少 city
console.log(validateArgs(schema, { city: 123, days: 3 }).errors[0]); // city 类型错误
`,
    expected: ["true", "缺少必填参数: city", "参数 city 类型应为 string，实际为 number"],
    answer: `function validateArgs(schema, args) {
  const errors = [];
  const required = schema.required || [];
  const props = schema.properties || {};

  for (const key of required) {
    if (!(key in args)) {
      errors.push(\`缺少必填参数: \${key}\`);
    }
  }

  for (const [key, value] of Object.entries(args)) {
    const propSchema = props[key];
    if (!propSchema) continue;
    const expectedType = propSchema.type;
    const actualType = typeof value;
    if (actualType !== expectedType) {
      errors.push(\`参数 \${key} 类型应为 \${expectedType}，实际为 \${actualType}\`);
    }
  }

  return { valid: errors.length === 0, errors };
}`,
    explanation: "参数校验是 Agent 工具系统的安全防线。模型可能产生错误类型的参数（如 city 传了数字），或遗漏必填项。在 callTool 之前进行 JSON Schema 校验，能提前拦截错误、给模型提供清晰的错误反馈。工业级实现还需支持 enum、嵌套对象、format 等。"
  },
  {
    id: "t06-q12",
    topicId: 6,
    type: "judge",
    difficulty: 1,
    question: "在 Function Calling 中，应用层不应该修改模型返回的 tool_call arguments 参数。",
    answer: false,
    tags: ["实践"],
    explanation: "应用层可以在执行前对参数做安全校验和必要修正（如默认值填充、格式修正）。但大规模修改参数会破坏模型的决策意图，应通过在错误反馈中告知模型让其自行修正。这里有微妙的平衡：安全修正可以，语义改写不行。"
  }
];
