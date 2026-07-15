import type { Question } from "@/types";

// 07 MCP 协议
export const T07: Question[] = [
  {
    id: "t07-q01",
    topicId: 7,
    type: "single",
    difficulty: 2,
    question: "MCP（Model Context Protocol）的核心定位是？",
    options: [
      "训练大模型",
      "标准化模型与外部工具/数据源的通信协议",
      "图像生成协议",
      "替代 OpenAPI"
    ],
    answer: 1,
    tags: ["MCP", "协议"],
    explanation: "MCP 是 Anthropic 提出的开放协议，把'模型 ↔ 工具/数据'标准化，类似 Agent 时代的 USB-C。"
  },
  {
    id: "t07-q02",
    topicId: 7,
    type: "single",
    difficulty: 2,
    question: "MCP 通信的默认传输层是？",
    options: ["gRPC", "stdio / HTTP+SSE", "WebSocket Only", "FTP"],
    answer: 1,
    tags: ["MCP", "传输"],
    explanation: "MCP 官方支持 stdio（本地进程）与 HTTP+SSE（远程）两类传输。"
  },
  {
    id: "t07-q03",
    topicId: 7,
    type: "single",
    difficulty: 3,
    question: "MCP Server 暴露工具的核心原语是？",
    options: ["tools/list 与 tools/call", "function/invoke", "rpc/call", "llm/chat"],
    answer: 0,
    tags: ["MCP", "原语"],
    explanation: "MCP 与 OpenAI Function Calling 风格对齐，list/call 是核心 RPC。"
  },
  {
    id: "t07-q04",
    topicId: 7,
    type: "multi",
    difficulty: 3,
    question: "MCP 相比自己写 Function Calling 调用的优势是？",
    options: [
      "工具复用：不同模型/宿主可共用同一 MCP Server",
      "协议标准化，权限/审计/传输可统一治理",
      "自带 Token 限流",
      "完全摆脱 LLM"
    ],
    answer: [0, 1],
    tags: ["MCP", "优势"],
    explanation: "MCP 不带限流也未脱离 LLM；其核心是标准化与可治理。"
  },
  {
    id: "t07-q05",
    topicId: 7,
    type: "judge",
    difficulty: 1,
    question: "MCP Server 必须运行在云端。",
    answer: false,
    tags: ["MCP"],
    explanation: "MCP Server 可本地 stdio 启动，无需网络。"
  },
  {
    id: "t07-q06",
    topicId: 7,
    type: "code",
    difficulty: 2,
    lang: "javascript",
    question: "实现 MCP 风格的 tool registry：register 工具，list 返回所有 name/desc，call 根据 name 调用。",
    template: "const reg = {\n  tools: {},\n  register(name, desc, fn){\n    // TODO\n  },\n  list(){\n    // TODO: 返回 [{name, desc}]\n  },\n  call(name, args){\n    // TODO\n  }\n};",
    expected: ["registered", "[object Object]"],
    explanation: "该题考察抽象设计。简化版：register(name,desc,fn){this.tools[name]={desc,fn}}；list(){return Object.entries(this.tools).map(([n,{desc}])=>({name:n,desc}));}；call(name,args){return this.tools[name].fn(args);}  console.log(reg.register('a','demo',x=>x)) 会输出 registered（实现自由）。"
  }
];
