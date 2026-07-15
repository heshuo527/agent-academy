import type { Question } from "@/types";

// 06 Function Calling
export const T06: Question[] = [
  {
    id: "t06-q01",
    topicId: 6,
    type: "single",
    difficulty: 2,
    question: "OpenAI 风格的 Function Calling 流程是？",
    options: [
      "模型直接执行函数",
      "模型输出结构化工具调用 → 应用执行 → 结果回传模型",
      "前端直接调用函数",
      "无需 schema 描述"
    ],
    answer: 1,
    tags: ["Function Calling"],
    explanation: "模型只是建议调用，真正执行在应用层，结果再回填给模型。"
  },
  {
    id: "t06-q02",
    topicId: 6,
    type: "single",
    difficulty: 2,
    question: "Tool Schema 推荐使用哪种格式？",
    options: ["XML", "JSON Schema", "YAML", "Protobuf"],
    answer: 1,
    tags: ["Schema"],
    explanation: "OpenAI / Anthropic / MCP 等主流协议都使用 JSON Schema 描述参数。"
  },
  {
    id: "t06-q03",
    topicId: 6,
    type: "single",
    difficulty: 3,
    question: "并行调用多个工具时，模型返回的结构通常是？",
    options: [
      "只返回第一个",
      "tool_calls 数组，每个含 id/name/arguments",
      "自然语言描述",
      "HTTP 请求"
    ],
    answer: 1,
    tags: ["并行调用"],
    explanation: "并行调用时返回数组，便于应用按 id 把结果回填对应 tool_call。"
  },
  {
    id: "t06-q04",
    topicId: 6,
    type: "multi",
    difficulty: 3,
    question: "设计良好的 Tool 接口应包含？",
    options: [
      "清晰无歧义的 description",
      "明确的参数 JSON Schema 与必填项",
      "幂等性 / 失败可恢复说明",
      "随机副作用增加趣味"
    ],
    answer: [0, 1, 2],
    tags: ["设计"],
    explanation: "tool 描述越清晰模型越会用对；副作用应明确可控，不应'随机'。"
  },
  {
    id: "t06-q05",
    topicId: 6,
    type: "judge",
    difficulty: 1,
    question: "Function Calling 中模型可以自主决定调用哪个工具。",
    answer: true,
    tags: ["基础"],
    explanation: "模型基于 prompt 与 schema 决定调用哪个、传什么参数，应用仅负责执行。"
  },
  {
    id: "t06-q06",
    topicId: 6,
    type: "code",
    difficulty: 2,
    lang: "javascript",
    question: "实现 dispatcher：根据 name 找到工具并执行，传入 args。",
    template: "const tools = {\n  add: (a,b)=>a+b,\n  mul: (a,b)=>a*b\n};\nfunction dispatch(name, args){\n  // TODO\n}\nconsole.log(dispatch('add', {a:2,b:3}));\nconsole.log(dispatch('mul', {a:4,b:5}));",
    expected: ["5", "20"],
    explanation: "解法：return tools[name](...(Object.values(args))); 或 tools[name](args.a, args.b)。"
  }
];
