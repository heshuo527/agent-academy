import type { Question } from "@/types";

// 07 MCP 协议
export const T07: Question[] = [
  // ---- 概念级 ----
  {
    id: "t07-q01",
    topicId: 7,
    type: "single",
    difficulty: 2,
    question: "MCP（Model Context Protocol）的核心定位是？",
    options: [
      "大模型训练框架",
      "标准化模型与外部工具/数据源之间的通信协议",
      "图像生成服务协议",
      "替代 REST API 的新协议"
    ],
    answer: 1,
    tags: ["MCP", "协议"],
    explanation: "MCP 是 Anthropic 提出的开放协议，将模型与外部工具、数据源的交互标准化。它被比喻为'AI 时代的 USB-C'——不同 AI 应用和不同工具/数据源通过统一接口互联互通。"
  },
  {
    id: "t07-q02",
    topicId: 7,
    type: "single",
    difficulty: 2,
    question: "MCP 支持的两种标准传输方式是什么？",
    options: [
      "gRPC 和 WebSocket",
      "stdio（本地进程通信）和 HTTP+SSE（远程通信）",
      "TCP 和 UDP",
      "MQTT 和 AMQP"
    ],
    answer: 1,
    tags: ["MCP", "传输"],
    explanation: "MCP 支持两种传输：stdio 用于本地 MCP Server（通过标准输入/输出通信，类似于 LSP）；HTTP+SSE 用于远程 Server（服务端推送事件流）。两种方式共享同一套 JSON-RPC 消息格式。"
  },
  {
    id: "t07-q03",
    topicId: 7,
    type: "single",
    difficulty: 2,
    question: "MCP Server 对外暴露工具的 RPC 原语是？",
    options: ["tools/list 和 tools/call", "execute/tool", "function/invoke", "rpc/run"],
    answer: 0,
    tags: ["MCP", "原语"],
    explanation: "MCP 的核心工具 RPC 是 tools/list（列出所有可用工具及其 schema）和 tools/call（调用指定工具并传参）。这与 OpenAI Function Calling 的 design 高度对齐，使得 MCP Server 可以被任何支持 Function Calling 的模型消费。"
  },
  // ---- 场景应用题 ----
  {
    id: "t07-q04",
    topicId: 7,
    type: "multi",
    difficulty: 3,
    question: "你在开发一个支持多模型（OpenAI、Claude、Gemini）的 Agent 平台。使用 MCP 的好处包括？",
    options: [
      "每个 MCP Server 只需实现一次，所有模型均可通过标准协议调用",
      "工具的权限、审计、限流可在 MCP 层统一治理",
      "MCP 自带端到端加密传输",
      "新增模型时只需实现 MCP Client，已有 MCP Server 无需修改"
    ],
    answer: [0, 1, 3],
    tags: ["场景", "多模型"],
    explanation: "MCP 的核心价值是解耦模型与工具：模型→MCP Client→MCP Server→工具。新增模型只需开发 MCP Client；已有 Server 无需改动。MCP 本身不内置加密传输，应结合 TLS 等传输层安全方案。"
  },
  {
    id: "t07-q05",
    topicId: 7,
    type: "single",
    difficulty: 3,
    question: "你需要在 Agent 中接入一个已有的命令行工具（如 git）。最直接的 MCP 方案是？",
    options: [
      "把命令行工具重写为一个 HTTP 服务",
      "写一个 stdio 模式的 MCP Server，内部调用命令行工具并返回结果",
      "在 prompt 中描述命令行工具的用法",
      "把命令行工具编译成 WebAssembly"
    ],
    answer: 1,
    tags: ["场景", "适配"],
    explanation: "stdio 模式的 MCP Server 是封装命令行工具的最佳方式：它作为一个子进程启动，通过 stdin/stdout 与 MCP Client 通信，内部调用 CLI 工具。这是 MCP 设计中最自然的适配模式，类似 LSP 的设计。"
  },
  {
    id: "t07-q06",
    topicId: 7,
    type: "multi",
    difficulty: 4,
    question: "你实现了一个 MCP Server，tools/list 返回了 50 个工具。Agent 使用后发现模型经常选错工具。以下哪些优化方案合理？",
    options: [
      "精简工具数量，只暴露当前场景真正需要的工具",
      "优化每个工具的 description，增加正反例说明",
      "在 tools/list 中返回更多工具，让模型有更多选择",
      "在 MCP Client 层按用户意图做工具预筛选，只给模型相关子集"
    ],
    answer: [0, 1, 3],
    tags: ["场景", "工具选择"],
    explanation: "工具数量过多是 Function Calling 准确率下降的常见原因。三条优化路径：Server 端精简、description 质量提升、Client 端预筛选。暴露更多工具只会增加决策噪音，不会提高准确率。"
  },
  {
    id: "t07-q07",
    topicId: 7,
    type: "single",
    difficulty: 4,
    question: "你的 MCP Server 需要访问用户的私有文件系统。在 tools/call 处理器中应该如何实现权限控制？",
    options: [
      "在 MCP Server 初始化时让用户确认授权范围，后续调用在授权范围内执行并记录审计日志",
      "每次 tools/call 都弹窗让用户确认",
      "不做权限控制，相信模型的判断",
      "把整个文件系统暴露给 MCP Server"
    ],
    answer: 0,
    tags: ["场景", "安全"],
    explanation: "权限控制分两层：初始化时的授权范围声明（如只允许访问 ~/project 目录），和运行时的参数校验+审计日志。每次弹窗会严重影响用户体验；完全信任模型是危险的。MCP 的权限模型建议显式授权+可审计。"
  },
  // ---- 坑点/反模式/最佳实践 ----
  {
    id: "t07-q08",
    topicId: 7,
    type: "multi",
    difficulty: 4,
    question: "以下哪些是 MCP 开发中的常见坑点？",
    options: [
      "stdio 模式下没有正确处理 JSON-RPC 的消息边界，导致粘包/拆包",
      "tools/list 返回的 schema 与实际 tools/call 的参数不匹配",
      "MCP Server 进程崩溃后 Client 没有重连机制，Agent 静默失败",
      "tools/call 的返回值没有按 JSON-RPC 规范包装 result/error"
    ],
    answer: [0, 1, 2, 3],
    tags: ["坑点", "MCP实现"],
    explanation: "四个都是实际实现中的坑点：stdio 没有消息边界需要自行处理（通常用 Content-Length header 或行分隔）；schema 与实际参数不一致导致模型传入不符预期的参数；进程崩溃无重连机制导致 Agent 工具调用全部失败；不规范的返回值让 Client 无法正确解析。"
  },
  {
    id: "t07-q09",
    topicId: 7,
    type: "judge",
    difficulty: 1,
    question: "MCP 是与 OpenAI 深度绑定的专有协议。",
    answer: false,
    tags: ["概念", "MCP"],
    explanation: "MCP 是 Anthropic 提出的开放协议，设计上独立于任何特定的 LLM 厂商。任何模型只要能消费 JSON Schema 描述的工具，就可以通过 MCP Client 对接 MCP Server。目前 OpenAI、Claude、Gemini 等均支持。"
  },
  {
    id: "t07-q10",
    topicId: 7,
    type: "single",
    difficulty: 4,
    question: "你在 MCP Server 的 tools/call 中执行了一个数据库查询，返回了完整的 SQL 错误堆栈给模型。这里的问题是什么？",
    options: [
      "SQL 错误信息可能泄露数据库结构（表名、字段名），存在安全隐患",
      "SQL 错误对模型来说没用",
      "工具返回格式不符合 JSON-RPC",
      "模型无法处理多行文本"
    ],
    answer: 0,
    tags: ["坑点", "信息安全"],
    explanation: "原始 SQL 错误可能暴露表结构、字段名甚至部分数据，通过 MCP 传输给模型后可能被记录在日志或对话历史中。MCP Server 应包装错误信息：返回用户友好的错误摘要，详细堆栈仅写入服务端日志。"
  },
  // ---- 代码题 ----
  {
    id: "t07-q11",
    topicId: 7,
    type: "code",
    difficulty: 5,
    lang: "javascript",
    question: "实现一个 MCP 风格的 tools/list 和 tools/call 处理器。支持 registerTool 注册工具，handleRequest 根据 method 分发请求（method='tools/list' 返回工具列表，method='tools/call' 调用指定工具并返回结果）。工具不存在时返回错误。",
    template: `class MCPServer {
  constructor() {
    this.tools = {};
  }

  registerTool(name, description, inputSchema, handler) {
    // TODO: 注册工具
  }

  handleRequest(request) {
    // request: { method: 'tools/list' } 或 { method: 'tools/call', params: { name, arguments } }
    // 返回: { result: ... } 或 { error: { code, message } }
    // TODO
  }
}

const server = new MCPServer();
server.registerTool('add', '两数相加', { a: 'number', b: 'number' }, (args) => args.a + args.b);
server.registerTool('greet', '打招呼', { name: 'string' }, (args) => \`Hello, \${args.name}!\`);

const listResult = server.handleRequest({ method: 'tools/list' });
console.log(listResult.result.length);
console.log(listResult.result[0].name);

const callResult = server.handleRequest({ method: 'tools/call', params: { name: 'greet', arguments: { name: 'World' } } });
console.log(callResult.result);

const errResult = server.handleRequest({ method: 'tools/call', params: { name: 'unknown', arguments: {} } });
console.log(errResult.error.message);
`,
    expected: ["2", "add", "Hello, World!", "Tool not found: unknown"],
    answer: `class MCPServer {
  constructor() {
    this.tools = {};
  }

  registerTool(name, description, inputSchema, handler) {
    this.tools[name] = { name, description, inputSchema, handler };
  }

  handleRequest(request) {
    if (request.method === 'tools/list') {
      const tools = Object.values(this.tools).map(t => ({
        name: t.name,
        description: t.description,
        inputSchema: t.inputSchema
      }));
      return { result: tools };
    }

    if (request.method === 'tools/call') {
      const { name, arguments: args } = request.params;
      const tool = this.tools[name];
      if (!tool) {
        return { error: { code: -32601, message: \`Tool not found: \${name}\` } };
      }
      try {
        const result = tool.handler(args);
        return { result };
      } catch (e) {
        return { error: { code: -32000, message: e.message } };
      }
    }

    return { error: { code: -32601, message: \`Method not found: \${request.method}\` } };
  }
}`,
    explanation: "这是 MCP Server 的核心骨架：tools/list 返回符合 MCP Tool 格式的列表（含 name/description/inputSchema），tools/call 根据工具名路由到对应 handler 并包装结果。工具不存在和 handler 异常都需要返回结构化错误，这是 JSON-RPC 规范的要求。"
  },
  {
    id: "t07-q12",
    topicId: 7,
    type: "judge",
    difficulty: 1,
    question: "MCP 的 tools/list 和 tools/call 本质上是 JSON-RPC 协议的 method 调用。",
    answer: true,
    tags: ["协议", "JSON-RPC"],
    explanation: "MCP 的消息格式基于 JSON-RPC 2.0。tools/list 和 tools/call 是定义在 MCP 协议层之上的 method 名称，底层走 JSON-RPC 的请求/响应模型（含 id、method、params、result、error 等字段）。"
  }
];
