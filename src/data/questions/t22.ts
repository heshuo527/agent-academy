import type { Question } from "@/types";

// 22 流式输出
export const T22: Question[] = [
  {
    id: "t22-q01", topicId: 22, type: "single", difficulty: 2,
    question: "Server-Sent Events（SSE）协议中，服务端向客户端推送事件的标准 Content-Type 是？",
    options: ["application/json", "text/event-stream", "multipart/form-data", "application/x-ndjson"],
    answer: 1,
    tags: ["SSE", "协议"],
    explanation: "text/event-stream 是 SSE 规范的 MIME 类型。浏览器 EventSource API 和大多数 SSE 客户端都严格校验此 Content-Type，不匹配时将拒绝建立连接。"
  },
  {
    id: "t22-q02", topicId: 22, type: "single", difficulty: 2,
    question: "SSE 中一条事件由哪些可选字段构成？",
    options: ["event、data、id、retry", "仅 data", "method、url、body", "status、headers、body"],
    answer: 0,
    tags: ["SSE", "协议"],
    explanation: "SSE 事件包含四个标准字段：event（事件类型，默认 'message'）、data（负载数据，可多行）、id（事件 ID，用于断线重连时的 Last-Event-ID）、retry（重连间隔毫秒数）。"
  },
  {
    id: "t22-q03", topicId: 22, type: "single", difficulty: 2,
    question: "与 WebSocket 相比，SSE 在 Agent 流式输出场景下的主要优势是？",
    options: ["双向通信", "原生支持 HTTP/2 多路复用、自动重连、穿透代理更友好", "支持二进制帧", "延迟更低"],
    answer: 1,
    tags: ["SSE", "对比"],
    explanation: "SSE 基于标准 HTTP，天然享受 HTTP/2 的多路复用和所有 HTTP 基础设施（代理、CDN、负载均衡）。浏览器 EventSource 内置自动重连，无需额外代码。Agent 流式输出是单向推送场景，SSE 足够且更简单。"
  },
  {
    id: "t22-q04", topicId: 22, type: "judge", difficulty: 1,
    question: "SSE 是全双工通信协议，客户端和服务器可以同时互相发送数据。",
    answer: false,
    tags: ["SSE"],
    explanation: "SSE 是半双工协议，仅支持服务器到客户端的单向推送。客户端要发送数据需通过额外的 HTTP 请求。需要双向通信的场景应使用 WebSocket。"
  },
  {
    id: "t22-q05", topicId: 22, type: "single", difficulty: 3,
    question: "Agent 流式输出中，LLM 生成 token 速度远快于客户端消费速度时会发生什么？",
    options: ["自动加速", "TCP 缓冲区膨胀→内存积压→服务端 OOM", "自动丢弃旧数据", "客户端主动断开"],
    answer: 1,
    tags: ["场景", "背压"],
    explanation: "这就是典型的背压问题。SSE 本身不具备应用层流控，服务端持续 write() 而客户端消费慢时，数据在 TCP 发送缓冲区和 Node.js 内存中堆积，最终导致服务端 OOM。需要在应用层实现缓冲区上限和暂停发送机制。"
  },
  {
    id: "t22-q06", topicId: 22, type: "single", difficulty: 3,
    question: "某个 Agent 使用 SSE 推送长文本生成结果，用户中途关闭了浏览器标签页。服务端如何感知？",
    options: ["服务端无法感知", "通过监听 req.on('close') 或 res.on('close') 事件检测连接断开", "SSE 自动通知", "定时心跳检测"],
    answer: 1,
    tags: ["场景", "连接管理"],
    explanation: "Node.js 中 req/res 的 'close' 事件可在客户端断开时触发。Agent 应在检测到断开后立即中止 LLM 推理，避免浪费 Token 成本。生产代码通常结合 setInterval 心跳 + close 事件双重保障。"
  },
  {
    id: "t22-q07", topicId: 22, type: "single", difficulty: 4,
    question: "在实现 Agent 流式输出时，某开发者把每个 token 都单独包装成一条 SSE 消息发送。这会导致什么问题？",
    options: ["更高效", "大量小数据包造成 TCP 频繁发送，吞吐量骤降，且每条事件的双换行开销占比过高", "token 合并", "更准确的输出"],
    answer: 1,
    tags: ["场景", "反模式"],
    explanation: "每个 token 单独发送 ≈ 2-4 字节 payload 配上 2 字节分隔符，有效载荷率极低。最佳实践是积累一定数量的 token（如 20-50ms 或者 5-10 个 token）后批量发送一条 SSE 消息，平衡延迟与吞吐。"
  },
  {
    id: "t22-q08", topicId: 22, type: "multi", difficulty: 3,
    question: "生产环境中 SSE 流式输出的常见故障模式有哪些？",
    options: ["代理服务器（Nginx）缓冲了流式响应导致客户端收不到增量数据", "Node.js 未设置 res.flushHeaders() 导致浏览器未收到初始响应头而超时", "SSE 连接未设置 max-age 导致长连接被 HTTP 超时策略杀死", "SSE 不支持中文内容"],
    answer: [0, 1, 2],
    tags: ["坑点", "生产"],
    explanation: "Nginx 默认开启 proxy_buffering，会把流式响应缓冲成完整响应后一次性发送，必须显式关闭。flushHeaders() 确保立即发送 headers 让浏览器进入 streaming 模式。长连接需要心跳 keep-alive 或合理超时配置。SSE 天然支持 UTF-8。"
  },
  {
    id: "t22-q09", topicId: 22, type: "judge", difficulty: 2,
    question: "SSE 的 data 字段支持多行数据，每行以 data: 开头即可。",
    answer: true,
    tags: ["SSE", "协议"],
    explanation: "SSE 规范允许一个事件包含多行 data 字段，如 data: line1\\ndata: line2，客户端会将它们拼接为 line1\\nline2。这常用于传输 JSON 数据或较长的文本内容。"
  },
  {
    id: "t22-q10", topicId: 22, type: "multi", difficulty: 4,
    question: "以下哪些是 Agent 流式输出时处理「buffer + 背压控制」的正确做法？",
    options: ["设置内存缓冲区上限（如 64KB），超限时暂停 LLM 生成流的读取", "使用 WritableStream 的 drain 事件控制写入节奏", "当客户端断开连接时立即调用 LLM API 的 abort 中止生成", "永远不限制缓冲区大小，依赖 TCP 自动处理"],
    answer: [0, 1, 2],
    tags: ["最佳实践", "背压"],
    explanation: "TCP 层面有滑动窗口流控，但当应用层持续写入时数据会堆积在内核缓冲区，仍会触发 OOM。正确的做法是三管齐下：消费者端暂停读取 LLM 流、利用 Node.js stream 的背压机制、断连时立即 abort 避免无效 Token 消耗。"
  },
  {
    id: "t22-q11", topicId: 22, type: "code", difficulty: 4, lang: "javascript",
    question: "实现 SSE 消息流缓冲与背压控制器：封装一个 SseBuffer 类，支持 push(token) 写入 token、onFlush 回调批量输出、自动在缓冲区满或超时时 flush。要求：buffer 阈值 5 个 token 或 50ms 定时器。",
    template: `class SseBuffer {
  constructor(onFlush, options = {}) {
    this.buffer = [];
    this.maxSize = options.maxSize || 5;
    this.flushInterval = options.flushInterval || 50;
    this.onFlush = onFlush;
    this.timer = null;
  }
  push(token) {
    // TODO: 推入缓冲区，达到阈值时立即 flush
    // 如果缓冲区为空（第一次 push），启动定时器
  }
  flush() {
    // TODO: 将缓冲区内容合并后调用 onFlush，清空缓冲区
    // 如果定时器存在则清除
  }
  destroy() {
    // TODO: 清理定时器并 flush 剩余内容
  }
}

// 测试用例
let output = '';
const sse = new SseBuffer((chunk) => { output += chunk + '|'; });
sse.push('Hello');
sse.push(' ');
sse.push('World');
sse.push('!');
sse.push('From');
// 此时应因达到阈值 5 而自动 flush
sse.destroy();
// destroy 会 flush 剩余（如果有的话）
console.log(output.includes('Hello World!From'));
// 验证整体有输出
console.log(output.length > 0);`,
    expected: ["true", "true"],
    explanation: "核心实现：push 中 this.buffer.push(token)，若 buffer.length >= maxSize 则调用 this.flush()。第一次 push 时若 timer 为空则启动 setTimeout(() => this.flush(), flushInterval)。flush 中 let chunk = this.buffer.join(''); this.buffer = []; clearTimeout(this.timer); this.timer = null; this.onFlush(chunk)。此模式平衡了低延迟（超时触发）与高效率（批量发送）。"
  }
];
