import type { Question } from "@/types";

// 02 Node.js 基础
export const T02: Question[] = [
  // ---- 概念级 ----
  {
    id: "t02-q01",
    topicId: 2,
    type: "single",
    difficulty: 1,
    question: "Node.js 事件循环中，setTimeout 回调在哪个阶段执行？",
    options: ["timers", "poll", "check", "close callbacks"],
    answer: 0,
    tags: ["事件循环", "概念"],
    explanation: "timers 阶段执行 setTimeout/setInterval 的回调；poll 阶段处理 I/O 事件；check 阶段执行 setImmediate 回调；close callbacks 阶段处理关闭事件如 socket.on('close')。"
  },
  {
    id: "t02-q02",
    topicId: 2,
    type: "single",
    difficulty: 2,
    question: "process.nextTick() 与 Promise.then() 的执行优先级关系是？",
    options: [
      "Promise.then 先于 process.nextTick",
      "process.nextTick 先于 Promise.then",
      "完全随机",
      "由代码文件路径决定"
    ],
    answer: 1,
    tags: ["微任务", "概念"],
    explanation: "nextTick 队列的优先级高于 Promise 微任务队列。每轮事件循环在进入下一阶段前，会先清空 nextTick 队列，再清空 Promise 微任务队列。这个顺序与文件路径无关。"
  },
  {
    id: "t02-q03",
    topicId: 2,
    type: "single",
    difficulty: 2,
    question: "Node.js Stream 中调用 readable.pipe(writable) 后，默认情况下源流结束时会？",
    options: [
      "自动关闭目标可写流",
      "保持目标流打开",
      "抛出异常",
      "重新读取数据"
    ],
    answer: 0,
    tags: ["Stream", "概念"],
    explanation: "pipe() 默认行为：源流 end 时，目标可写流自动调用 end() 关闭。可通过 pipe(dest, { end: false }) 阻止自动关闭，这在需要多次 pipe 到同一目标时很有用。"
  },
  // ---- 场景应用题 ----
  {
    id: "t02-q04",
    topicId: 2,
    type: "single",
    difficulty: 3,
    question: "你在实现 Agent 的日志系统时发现大量并发的文件写入导致数据交错。最佳解决方案是？",
    options: [
      "使用 fs.createWriteStream 配合背压控制，统一写入到一个日志文件",
      "每个请求创建单独的日志文件",
      "直接用 console.log 重定向到文件",
      "把所有日志先存到全局变量，每隔 10 秒批量写入"
    ],
    answer: 0,
    tags: ["场景", "Stream"],
    explanation: "createWriteStream 天然支持背压控制，适合高并发写入。单独文件会导致文件爆炸；console.log 重定向无法处理并发交错；全局变量批量写存在进程崩溃丢失数据的风险。"
  },
  {
    id: "t02-q05",
    topicId: 2,
    type: "multi",
    difficulty: 3,
    question: "在 Agent 后端实现流式响应（SSE）时，以下哪些做法是正确的？",
    options: [
      "设置 Content-Type: text/event-stream 和 Cache-Control: no-cache",
      "每条消息以 'data: ' 开头，以双换行结束",
      "在 res.end() 之前保持连接打开，逐步 write",
      "把整个响应体一次性 JSON.stringify 后发送"
    ],
    answer: [0, 1, 2],
    tags: ["场景", "SSE"],
    explanation: "SSE 规范要求正确的 Content-Type、data: 前缀和双换行分隔符，且连接保持打开逐步推送。一次性 JSON 发送是普通 HTTP 响应而非 SSE 流式。"
  },
  {
    id: "t02-q06",
    topicId: 2,
    type: "multi",
    difficulty: 4,
    question: "你为 Agent 实现了一个按需加载 Tool 模块的机制：不同 Tool 放在不同 .js 文件中，运行时动态 require。以下哪些是安全或性能上的考虑点？",
    options: [
      "使用缓存机制，避免同一个 Tool 模块被反复读取解析",
      "对 require 的路径做白名单校验，防止路径遍历攻击",
      "用 fs.existsSync 检查文件存在后再 require，并 try-catch 包裹",
      "把所有 Tool 文件 eval 后执行"
    ],
    answer: [0, 1, 2],
    tags: ["场景", "安全"],
    explanation: "动态加载模块需要兼顾性能（缓存）、安全（路径白名单防目录穿越）和健壮性（文件存在检查+异常捕获）。eval 执行任意代码是严重的安全漏洞，绝对不能在生产代码中使用。"
  },
  {
    id: "t02-q07",
    topicId: 2,
    type: "single",
    difficulty: 3,
    question: "你的 Agent 服务需要同时处理多个用户的 SSE 连接。当某个连接断开时，正确的清理方式是？",
    options: [
      "监听 req.on('close') 事件，清除该连接的定时器和资源",
      "不做任何清理，依赖 Node 自动 GC",
      "用 process.exit() 重启整个服务",
      "让客户端重连，服务端不处理断开"
    ],
    answer: 0,
    tags: ["场景", "资源管理"],
    explanation: "SSE 长连接断开时，服务端必须主动清理关联的定时器、监听器和内存引用，否则会造成内存泄漏和文件描述符耗尽。Node 的 GC 不会自动清理这些显式引用。"
  },
  // ---- 坑点/反模式/最佳实践 ----
  {
    id: "t02-q08",
    topicId: 2,
    type: "multi",
    difficulty: 4,
    question: "在 Agent 的 Node.js 后端中，以下哪些属于文件日志的最佳实践？",
    options: [
      "用追加模式（'a' flag）打开日志文件，避免覆盖历史记录",
      "日志写入前添加时间戳和日志级别前缀",
      "定期轮转日志文件，防止单个文件过大",
      "所有日志都用 console.log 输出，然后 shell 重定向到文件"
    ],
    answer: [0, 1, 2],
    tags: ["最佳实践", "日志"],
    explanation: "追加模式保留历史；时间戳和级别便于排查；日志轮转防止磁盘占满。console.log + shell 重定向方式在异常退出时可能丢失缓冲数据，且无法精细控制文件写入。"
  },
  {
    id: "t02-q09",
    topicId: 2,
    type: "judge",
    difficulty: 1,
    question: "在 Node.js 中处理 CPU 密集型任务时，应该直接用主线程同步执行以保证顺序。",
    answer: false,
    tags: ["反模式", "性能"],
    explanation: "CPU 密集型任务会阻塞事件循环，导致所有 I/O 和请求被挂起。应使用 Worker Threads 或 child_process 将计算卸载到独立线程/进程，保持主线程响应能力。"
  },
  {
    id: "t02-q10",
    topicId: 2,
    type: "single",
    difficulty: 4,
    question: "Agent 调用 LLM API 时网络超时，以下哪种重试策略最合理？",
    options: [
      "指数退避重试，最多 3 次，每次间隔翻倍",
      "立即重试，最多 100 次直到成功",
      "不重试，直接返回失败",
      "换一个完全不相关的 URL 重试"
    ],
    answer: 0,
    tags: ["坑点", "重试策略"],
    explanation: "指数退避（exponential backoff）是处理网络超时的标准策略，既能快速恢复又能避免对下游服务造成雪崩。无限重试会阻塞 Agent Loop；不重试则降低可靠性。"
  },
  // ---- 代码题 ----
  {
    id: "t02-q11",
    topicId: 2,
    type: "code",
    difficulty: 5,
    lang: "javascript",
    question: "实现一个 SSE 流式消息解析器。输入是逐 chunk 到达的字符串，解析出完整的 SSE 消息（data 字段），并在消息完成时通过回调 onMessage 输出。注意处理跨 chunk 的消息切分。",
    template: `class SSEParser {
  constructor(onMessage) {
    this.buffer = '';
    this.onMessage = onMessage;
  }

  // feed 接收每次到达的字符串 chunk
  feed(chunk) {
    // TODO: 将 chunk 拼入 buffer，按双换行切分消息，提取 data 字段
  }
}

// 测试：模拟两个 chunk 到达
const messages = [];
const parser = new SSEParser((data) => messages.push(data));
parser.feed('data: hello\\n\\ndata: wo');
parser.feed('rld\\n\\n');
console.log(messages.join(','));`,
    expected: ["hello,world"],
    answer: `class SSEParser {
  constructor(onMessage) {
    this.buffer = '';
    this.onMessage = onMessage;
  }
  feed(chunk) {
    this.buffer += chunk;
    const parts = this.buffer.split('\\n\\n');
    // 最后一段可能不完整，保留在 buffer 中
    this.buffer = parts.pop();
    for (const part of parts) {
      if (part.startsWith('data: ')) {
        this.onMessage(part.slice(6));
      }
    }
  }
}`,
    explanation: "核心难点是跨 chunk 消息切分。buffer 累积未完成的消息片段，每次 feed 后按双换行 split，最后一段保留在 buffer 等待下一 chunk 补全。这模拟了真实 Agent 后端从 LLM API 消费 SSE 流的过程。"
  },
  {
    id: "t02-q12",
    topicId: 2,
    type: "judge",
    difficulty: 1,
    question: "Node.js 是单线程的，因此完全无法处理并发请求。",
    answer: false,
    tags: ["概念", "并发"],
    explanation: "Node.js 主线程确实是单线程执行 JS，但底层通过 libuv 的线程池处理 I/O 操作，事件循环机制天然支持高并发。对于 I/O 密集型场景，Node.js 的并发能力非常出色。"
  }
];
