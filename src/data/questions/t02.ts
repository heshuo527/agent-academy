import type { Question } from "@/types";

// 02 Node.js 基础
export const T02: Question[] = [
  {
    id: "t02-q01",
    topicId: 2,
    type: "single",
    difficulty: 1,
    question: "Node.js 的事件循环中，setTimeout 的回调属于哪个阶段？",
    options: ["timers", "poll", "check", "close callbacks"],
    answer: 0,
    tags: ["事件循环"],
    explanation: "timers 阶段执行 setTimeout/setInterval 回调；poll 阶段执行 I/O；check 阶段执行 setImmediate。"
  },
  {
    id: "t02-q02",
    topicId: 2,
    type: "single",
    difficulty: 2,
    question: "process.nextTick 与 Promise.then 的执行顺序是？",
    options: [
      "Promise.then 先于 process.nextTick",
      "process.nextTick 先于 Promise.then",
      "完全随机",
      "由代码所在文件决定"
    ],
    answer: 1,
    tags: ["微任务"],
    explanation: "nextTick 队列优先级高于 Promise 微任务队列，每轮事件循环都会清空 nextTick 后再处理 Promise。"
  },
  {
    id: "t02-q03",
    topicId: 2,
    type: "single",
    difficulty: 2,
    question: "CommonJS 与 ES Module 的核心差异之一是？",
    options: [
      "CJS 是同步加载，ESM 是异步加载且支持 tree-shaking",
      "CJS 支持 tree-shaking，ESM 不支持",
      "CJS 只能在浏览器运行",
      "ESM 不能用 import 语法"
    ],
    answer: 0,
    tags: ["模块化"],
    explanation: "CJS 同步 require，ESM 静态分析、tree-shaking 友好、可在浏览器直接使用。"
  },
  {
    id: "t02-q04",
    topicId: 2,
    type: "multi",
    difficulty: 3,
    question: "下面哪些是 Node.js 中处理流式数据的正确姿势？",
    options: [
      "使用 stream.pipeline 串联 pipe，避免手动监听 error",
      "使用 readable.pipe(writable) 并自行处理背压",
      "大数据用 stream 而非一次性读入 Buffer",
      "永远不要监听 'data' 事件"
    ],
    answer: [0, 2, 3],
    tags: ["Stream", "背压"],
    explanation: "pipeline 是官方推荐写法，能正确处理错误与清理；监听 'data' 会让流进入非 flowing 不可控模式，生产代码应避免。"
  },
  {
    id: "t02-q05",
    topicId: 2,
    type: "judge",
    difficulty: 1,
    question: "Node.js 是单线程的，因此无法处理并发请求。",
    answer: false,
    tags: ["并发"],
    explanation: "Node 主线程单线程处理 JS，但底层通过 libuv 线程池处理 I/O；事件循环本身天然支持高并发。"
  },
  {
    id: "t02-q06",
    topicId: 2,
    type: "code",
    difficulty: 2,
    lang: "javascript",
    question: "用 Promise.all 实现并发抓取：输入 URL 数组，返回每个响应的 status。",
    template: "// 模拟 fetch(url) 返回 Promise<{status:number}>\nasync function batchFetch(urls) {\n  // TODO: 并发执行并按输入顺序返回 status\n}\nbatchFetch(['a','b','c']).then(r => console.log(r.join(',')));",
    expected: ["200,200,200"],
    explanation: "解法：return Promise.all(urls.map(u => fetch(u).then(r => r.status))); 考察并发与顺序保证。"
  }
];
