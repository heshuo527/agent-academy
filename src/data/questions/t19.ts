import type { Question } from "@/types";

// 19 Agent UI 交互体验
export const T19: Question[] = [
  // ===== 概念级单选/判断 =====
  {
    id: "t19-q01",
    topicId: 19,
    type: "single",
    difficulty: 1,
    question: "Agent 对话中流式输出（SSE/Streaming）的核心体验价值是？",
    options: [
      "减少服务器负载",
      "让用户实时看到 Agent 的生成过程，显著降低感知等待时长",
      "提高模型准确率",
      "减少 Token 消耗"
    ],
    answer: 1,
    tags: ["流式输出"],
    explanation: "流式输出的核心是「感知性能」。虽然总耗时不变甚至略长（SSE 有协议开销），但用户逐 token 看到内容生成，比等 5 秒再一次性显示的心理体验好得多。类似进度条的效果。"
  },
  {
    id: "t19-q02",
    topicId: 19,
    type: "single",
    difficulty: 2,
    question: "Agent UI 中 Tool 调用过程可视化的核心目的是？",
    options: [
      "炫耀技术",
      "让用户理解 Agent 正在做什么、建立了信任感、便于发现错误行为",
      "减少代码量",
      "替代加载动画"
    ],
    answer: 1,
    tags: ["Tool 可视化"],
    explanation: "Tool 调用可视化是 Agent UX 的核心。展示「正在搜索 → 找到 5 条结果 → 正在分析」让用户理解行为、建立对 Agent 的心智模型，也便于在 Agent 做错时及时干预。黑盒 Agent 会让用户不安。"
  },
  {
    id: "t19-q03",
    topicId: 19,
    type: "judge",
    difficulty: 1,
    question: "SSE（Server-Sent Events）可以用来流式传输 Agent 的思考过程和工具调用状态。",
    answer: true,
    tags: ["SSE"],
    explanation: "正确。SSE 不只用于 LLM 的 token 流输出。可以用不同 event type 区分：token 事件、tool_start/tool_end 事件、thinking 事件、error 事件等。前端根据 event type 渲染不同组件。"
  },
  // ===== 场景应用题 =====
  {
    id: "t19-q04",
    topicId: 19,
    type: "single",
    difficulty: 3,
    question: "Human-in-the-loop（HitL）在 Agent UI 中最常见的实现形式是？",
    options: [
      "Agent 全自动无用户交互",
      "在关键决策点弹出确认对话框/内联审批组件，等待用户 approve/reject/edit",
      "只在完成后展示日志",
      "用户必须在终端输入命令"
    ],
    answer: 1,
    tags: ["HitL"],
    explanation: "HitL 的核心交互：Agent 在关键操作前（如发送邮件、删除文件、执行支付）暂停，UI 展示即将执行的操作，用户可以批准、拒绝或修改参数后批准。这是 Agent 安全性的最后防线。"
  },
  {
    id: "t19-q05",
    topicId: 19,
    type: "multi",
    difficulty: 3,
    question: "你设计了 Agent 对话界面，以下哪些状态需要用不同的 UI 表达？",
    options: [
      "Agent 正在思考（未调用 Tool）→ 显示「思考中」动画",
      "Agent 正在调用 Tool → 显示 Tool 名称、参数和加载指示器",
      "Tool 执行成功 → 收起加载器并显示结果摘要",
      "Tool 执行失败 → 显示红色错误信息并提供重试/跳过选项"
    ],
    answer: [0, 1, 2, 3],
    tags: ["状态设计"],
    explanation: "全部是 Agent 对话中需要的状态。好的 Agent UI 应该为每一个中间状态提供视觉反馈，避免用户面对「Agent 在干什么？」的困惑。状态机的每个状态映射到一个 UI 组件。"
  },
  {
    id: "t19-q06",
    topicId: 19,
    type: "single",
    difficulty: 4,
    question: "用户在多轮对话后想「撤销」Agent 的一个文件修改操作。以下哪种设计最合理？",
    options: [
      "让用户手动恢复文件",
      "每次 Agent 操作记录检查点（checkpoint），UI 提供「回退到此」按钮",
      "禁止 Agent 修改文件",
      "让 Agent 再改回来"
    ],
    answer: 1,
    tags: ["撤销设计"],
    explanation: "检查点 + 可视化回退是最好的撤销方案。用户可以看到 Agent 的每个操作步骤，点任意步骤的「回退」按钮即可恢复。这让用户有安全感和控制感，不会因为担心不可逆操作而不敢用 Agent。"
  },
  {
    id: "t19-q07",
    topicId: 19,
    type: "multi",
    difficulty: 4,
    question: "设计 Agent 对话 UI 时，针对移动端需要特别考虑什么？",
    options: [
      "Tool 调用卡片不要占据过多屏幕空间，考虑可折叠",
      "流式文本应自动滚动跟随（但保留用户主动上滑查看历史的自由度）",
      "审批操作应设计为单手可达的大按钮",
      "移动端 Agent 功能应和桌面端完全一致不做简化"
    ],
    answer: [0, 1, 2],
    tags: ["移动端"],
    explanation: "移动端需特别考虑屏幕空间、触控区域和滚动行为。功能可以相同但交互模式需要适配。折叠卡片、自滚动 + 手动查看、大按钮都是移动端最佳实践。功能相同不等于交互相同。"
  },
  // ===== 坑点/反模式题 =====
  {
    id: "t19-q08",
    topicId: 19,
    type: "single",
    difficulty: 4,
    question: "一个 Agent 聊天界面的 SSE 实现中，每次收到数据都触发 React 的 setState 重新渲染整个消息列表。消息多了之后页面卡顿严重。正确的优化方向是？",
    options: [
      "减少消息数量",
      "用虚拟列表（virtual list）+ 对单条消息增量更新而非全量 setState",
      "换成 WebSocket",
      "加更多 loading 状态"
    ],
    answer: 1,
    tags: ["性能"],
    explanation: "每 token 触发全量渲染是 Agent UI 的性能反模式。正确的做法：用虚拟列表只渲染可见区域，对当前流式消息直接操作 DOM/textContent 或用 React 的 flushSync 批处理，避免全量 diff。"
  },
  {
    id: "t19-q09",
    topicId: 19,
    type: "single",
    difficulty: 4,
    question: "一个 Agent UI 在 Tool 调用期间显示了一个通用的「处理中...」提示而没有具体信息。用户反馈「不知道Agent在干什么」。问题出在？",
    options: [
      "加载动画不够好看",
      "缺少 Tool 级别的细粒度状态展示（如「正在搜索知识库」「已找到 3 条结果」）",
      "用户需要耐心等待",
      "应该去掉加载提示"
    ],
    answer: 1,
    tags: ["信息透明度"],
    explanation: "「处理中...」是最差的加载状态。用户需要知道：什么 Tool 被调用了、传了什么参数、当前进度如何。细粒度的 Tool 状态展示让 Agent 行为可解释，是建立信任的基础。"
  },
  {
    id: "t19-q10",
    topicId: 19,
    type: "multi",
    difficulty: 5,
    question: "以下哪些是 Agent UI 的常见设计反模式？",
    options: [
      "将所有 Tool 调用日志（包括内部的 50 步推理链）全部展示给用户",
      "SSE 连接断开后不做重连，用户需要手动刷新页面",
      "审批对话框在用户未操作时自动超时并默认同意",
      "错误信息直接展示技术堆栈（如 'TypeError at line 342 of agent.ts'）"
    ],
    answer: [0, 1, 2, 3],
    tags: ["反模式"],
    explanation: "全部是反模式：过度展示内部细节让用户困惑；无重连导致体验中断；自动同意是安全灾难；技术堆栈对用户无意义，应转为可操作的自然语言提示。好的 Agent UI 在「透明」和「简洁」间平衡。"
  },
  // ===== 代码题 =====
  {
    id: "t19-q11",
    topicId: 19,
    type: "code",
    difficulty: 4,
    lang: "javascript",
    question: "实现 SSE 事件解析器。输入原始 SSE 文本流片段，输出解析后的结构化事件数组。SSE 格式：'event: token\\ndata: {\"text\":\"hello\"}\\n\\n'。支持多条事件累积（最后一个可能不完整，留在 buffer 中返回）。",
    template: `// SSE 事件解析器
class SSEParser {
  constructor() {
    this.buffer = '';
  }

  // 喂入新数据，返回解析出的完整事件数组
  feed(chunk) {
    // TODO: 解析 SSE 事件
    // SSE 格式：event: <type>\\ndata: <json>\\n\\n
    // 返回 [{event, data}, ...]
  }
}

// 测试
const parser = new SSEParser();

// 模拟分片到达
let events = parser.feed('event: token\\ndata: {"text":"Hello"}\\n\\n');
console.log(events.length, events[0].event, events[0].data.text);

events = parser.feed('event: tool_start\\ndata: {"tool":"search"}\\n\\nevent: tok');
console.log(events.length); // 只解析出完整的 tool_start，不完整的 tok 留在 buffer
console.log(parser.buffer); // 'event: tok'

events = parser.feed('en\\ndata: {"text":" World"}\\n\\n');
console.log(events.length, events[0].data.text);`,
    expected: ["1 token Hello", "1", "event: tok", "1 World"],
    explanation: "SSE 解析是 Agent UI 流式渲染的基础。核心：1) 按双换行 \\n\\n 分割事件；2) 每个事件块按行解析 event/data 字段；3) 最后不完整的部分留在 buffer 等下一包。生产环境中需要考虑 data 字段多行、id/retry 字段等扩展。"
  },
  {
    id: "t19-q12",
    topicId: 19,
    type: "code",
    difficulty: 5,
    lang: "javascript",
    question: "实现 Agent 对话消息的增量渲染辅助函数。给定完整文本 oldText 和新文本 newText（newText 以 oldText 为前缀），返回只需要追加的增量部分。如果不是前缀关系（说明内容有替换），返回 {replace: true, text: newText}。",
    template: `// 增量文本计算
function diffText(oldText, newText) {
  // TODO: 如果 newText 以 oldText 开头，返回 {append: 增量文本}
  // 否则返回 {replace: true, text: newText}
}

// 测试
console.log(JSON.stringify(diffText('Hello', 'Hello World')));
console.log(JSON.stringify(diffText('Hello', 'He'))); // 非前缀，是全量替换
console.log(JSON.stringify(diffText('', 'Hi')));`,
    expected: ["{\"append\":\" World\"}", "{\"replace\":true,\"text\":\"He\"}", "{\"append\":\"Hi\"}"],
    explanation: "增量渲染是 Agent UI 性能优化的关键。LLM 流式输出时，每收到一个 token，newText = oldText + newToken。用简单的 startsWith 即可提取增量。当内容被替换（如重写了一段），则返回 replace 信号触发全量渲染。"
  }
];
