import type { Question } from "@/types";

// 22 流式输出
export const T22: Question[] = [
  {
    id: "t22-q01", topicId: 22, type: "single", difficulty: 2,
    question: "Server-Sent Events（SSE）的 Content-Type 是？",
    options: ["application/json", "text/event-stream", "multipart/form-data", "application/octet-stream"],
    answer: 1,
    tags: ["SSE"], explanation: "SSE 专用 MIME type：text/event-stream。"
  },
  {
    id: "t22-q02", topicId: 22, type: "single", difficulty: 2,
    question: "SSE 中每条消息以什么分隔？",
    options: ["\\n\\n（双换行）", "空格", "JSON object", "HTTP chunk 边界"],
    answer: 0,
    tags: ["SSE"], explanation: "SSE 以双换行 \\n\\n 分隔各事件，空行表示事件结束。"
  },
  {
    id: "t22-q03", topicId: 22, type: "single", difficulty: 3,
    question: "流式输出中的背压（Backpressure）问题是？",
    options: ["服务端发送太快，客户端处理不过来导致内存溢出", "客户端发送太快", "Token 丢失", "连接断开"],
    answer: 0,
    tags: ["背压"], explanation: "TCP 有背压机制，但 SSE 层面需要应用层控制发送节奏。"
  },
  {
    id: "t22-q04", topicId: 22, type: "multi", difficulty: 3,
    question: "SSE 与 WebSocket 的适用场景区别是？",
    options: ["SSE 单向（服务端推），WebSocket 双向", "都需要 keep-alive", "SSE 自动重连，WebSocket 手动重连", "WebSocket 支持二进制帧"],
    answer: [0, 3],
    tags: ["对比"], explanation: "SSE 轻量适合简单推送；WebSocket 适合双向实时游戏/协作。"
  },
  {
    id: "t22-q05", topicId: 22, type: "judge", difficulty: 1,
    question: "SSE 是全双工通信。",
    answer: false,
    tags: ["SSE"], explanation: "SSE 是半双工（服务端单向推送），全双工需要 WebSocket。"
  },
  {
    id: "t22-q06", topicId: 22, type: "code", difficulty: 2, lang: "javascript",
    question: "实现 SSE 格式编码：encodeSSE(event, data) 返回 'event:xxx\\ndata:yyy\\n\\n'。",
    template: "function encodeSSE(event,data){\n  // TODO\n}\nconsole.log(encodeSSE('message','hello'));",
    expected: ["event:message\\ndata:hello\\n\\n"],
    explanation: "解法：return `event:${event}\\ndata:${data}\\n\\n`;"
  }
];
