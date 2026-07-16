import type { Question } from "@/types";

// 04 前端基础
export const T04: Question[] = [
  // ---- 概念级 ----
  {
    id: "t04-q01",
    topicId: 4,
    type: "single",
    difficulty: 1,
    question: "React 中 useEffect 的依赖数组为 [] 时，其行为是？",
    options: [
      "每次渲染都执行",
      "仅在组件卸载时执行一次",
      "仅在组件挂载时执行一次，卸载时执行清理函数",
      "永远不会执行"
    ],
    answer: 2,
    tags: ["React", "Hooks"],
    explanation: "空依赖数组表示 effect 不依赖任何外部值，仅在 mount 时执行一次，unmount 时执行其返回的清理函数。相当于 class 组件的 componentDidMount + componentWillUnmount。"
  },
  {
    id: "t04-q02",
    topicId: 4,
    type: "single",
    difficulty: 2,
    question: "CSS BFC（Block Formatting Context）的主要作用是？",
    options: [
      "创建独立的渲染区域，解决外边距折叠与浮动包含问题",
      "提升动画帧率到 144fps",
      "替代 JavaScript 的事件处理",
      "改变 HTML 元素的语义"
    ],
    answer: 0,
    tags: ["CSS", "布局"],
    explanation: "BFC 是 CSS 布局中的独立渲染上下文，内部元素的布局不会影响外部。主要用于阻止 margin 折叠、包含浮动元素（替代 clearfix）、防止文字环绕等场景。"
  },
  {
    id: "t04-q03",
    topicId: 4,
    type: "single",
    difficulty: 2,
    question: "React 中使用 useState 时，连续两次调用 setCount(count + 1) 会发生什么？",
    options: [
      "count 会增加 2",
      "count 只会增加 1，因为闭包捕获了同一个旧值",
      "会触发两次重渲染",
      "第二次调用会被忽略"
    ],
    answer: 1,
    tags: ["React", "状态"],
    explanation: "在同一个渲染周期内，两次 setCount(count + 1) 都基于闭包中的同一个旧 count 值，所以只会加 1。要累加应使用函数式更新：setCount(prev => prev + 1)。这是 React 开发中非常常见的坑点。"
  },
  // ---- 场景应用题 ----
  {
    id: "t04-q04",
    topicId: 4,
    type: "multi",
    difficulty: 3,
    question: "你在实现 Agent 对话界面，消息列表很长时需要优化渲染性能。哪些策略有效？",
    options: [
      "使用虚拟列表（react-window/react-virtuoso）只渲染可视区域的消息",
      "对每条消息使用 React.memo 避免不必要的重渲染",
      "将消息列表和输入框拆分为独立组件，输入时只更新输入框",
      "所有消息用 dangerouslySetInnerHTML 渲染以提升速度"
    ],
    answer: [0, 1, 2],
    tags: ["场景", "性能优化"],
    explanation: "长列表渲染优化的三步：虚拟列表减少 DOM 节点数，React.memo 跳过不变的消息项，组件拆分限制重渲染范围。dangerouslySetInnerHTML 并不提升渲染性能，反而引入 XSS 风险。"
  },
  {
    id: "t04-q05",
    topicId: 4,
    type: "single",
    difficulty: 3,
    question: "Agent 前端在流式接收 LLM 回复时，'打字机效果'通常通过哪种状态管理实现？",
    options: [
      "用一个 state 累积已接收的 token，每次新 token 到达就追加并触发渲染",
      "把每个 token 存为数组的一个元素，用 map 渲染",
      "把整个流接收完后再一次性 setState",
      "用 ref 存储，在 useEffect 中轮询"
    ],
    answer: 0,
    tags: ["场景", "流式渲染"],
    explanation: "流式打字机效果的典型实现：一个 state 变量累积完整文本，每次 SSE/WebSocket 推送新 token 时就 setState(prev => prev + newToken)。这种方式天然驱动 React 渲染，且每个 token 到达即显示，实现即时反馈。"
  },
  {
    id: "t04-q06",
    topicId: 4,
    type: "single",
    difficulty: 4,
    question: "Agent 前端需要展示工具调用的中间过程（如'正在搜索...'→'找到 3 个结果'→'正在分析...'）。推荐的 UI 模式是？",
    options: [
      "用一个状态机管理 Agent 的各个阶段，根据状态渲染对应的 UI 组件",
      "直接用多个 if/else 判断当前步骤",
      "把所有中间过程都存到一个数组里，最后一次性渲染",
      "使用 alert() 弹出当前状态"
    ],
    answer: 0,
    tags: ["场景", "状态管理"],
    explanation: "Agent 执行是多阶段状态流转，用状态机（FSM）建模最清晰：每个状态有对应的 UI 组件，状态转换触发 UI 切换。if/else 在阶段多时会失控；一次性渲染失去实时性；alert 不是现代 UI 的做法。"
  },
  {
    id: "t04-q07",
    topicId: 4,
    type: "multi",
    difficulty: 4,
    question: "你的 Agent 前端需要展示 Markdown 格式的 LLM 回复（含代码块、表格、链接）。以下哪些做法正确？",
    options: [
      "使用 react-markdown 或 marked 库解析 Markdown，配合 rehype-highlight 做代码高亮",
      "对用户输入做 HTML 转义后再交给 Markdown 渲染器",
      "用 dangerouslySetInnerHTML 直接把 LLM 返回的内容插入 DOM",
      "代码块使用 <pre><code> 标签并设置 overflow-x: auto 防止溢出"
    ],
    answer: [0, 1, 3],
    tags: ["场景", "Markdown渲染"],
    explanation: "react-markdown 是安全的 Markdown 渲染库，默认会做 XSS 防护；对用户输入转义是与 LLM 回复拼接时的安全措施；代码块需处理溢出。dangerouslySetInnerHTML 直接渲染原始 HTML 存在严重 XSS 风险。"
  },
  // ---- 坑点/反模式/最佳实践 ----
  {
    id: "t04-q08",
    topicId: 4,
    type: "multi",
    difficulty: 4,
    question: "在 Agent 前端中使用 WebSocket/SSE 实时通信时，以下哪些是常见坑点？",
    options: [
      "组件卸载时忘记关闭连接或移除事件监听，导致内存泄漏",
      "在 useEffect 中建立连接但不处理重连逻辑",
      "频繁 setState 触发大量重渲染导致打字机效果卡顿",
      "SSE 连接断线后页面自动刷新可以解决一切问题"
    ],
    answer: [0, 1, 2],
    tags: ["坑点", "实时通信"],
    explanation: "三个都是实际开发中的高频问题：未清理的连接/监听导致内存泄漏；无重连逻辑导致一次断线就永久失联；高频 setState 导致 React 批量更新失效可以改用 requestAnimationFrame 节流。页面刷新是粗暴方案，用户状态会丢失。"
  },
  {
    id: "t04-q09",
    topicId: 4,
    type: "judge",
    difficulty: 1,
    question: "在 React 中，把组件内部定义的函数直接作为 useEffect 的依赖是安全的，不会导致无限循环。",
    answer: false,
    tags: ["坑点", "React"],
    explanation: "组件内定义的函数每次渲染都是新的引用。如果把它放入 useEffect 依赖数组，effect 会在每次渲染后执行，可能导致无限循环。应使用 useCallback 稳定函数引用，或用 eslint-plugin-react-hooks 的 exhaustive-deps 规则辅助检测。"
  },
  {
    id: "t04-q10",
    topicId: 4,
    type: "single",
    difficulty: 4,
    question: "你的 Agent 聊天界面在收到 LLM 流式 token 时，每次 setState 都会触发整棵消息树的 reconciliation。最佳优化手段是？",
    options: [
      "将消息内容拆分到独立的子组件并用 React.memo 包裹，只让当前流式消息重渲染",
      "使用 useRef 存储所有消息，用 forceUpdate 强制刷新",
      "把消息放到 Redux 全局 store 中管理",
      "减少消息列表的长度"
    ],
    answer: 0,
    tags: ["最佳实践", "渲染优化"],
    explanation: "React.memo + 组件拆分是精准控制重渲染范围的标准手段：已完成的消息组件只要 props（消息内容）不变就不会重渲染。useRef + forceUpdate 绕过了 React 的优化机制，Redux 引入不必要的全局状态管理。"
  },
  // ---- 代码题 ----
  {
    id: "t04-q11",
    topicId: 4,
    type: "code",
    difficulty: 5,
    lang: "javascript",
    question: "实现一个打字机动效 Hook：提供 useTypewriter(fullText, speed) 的自定义 React Hook。它逐字显示 fullText，每 speed 毫秒显示一个字，返回当前已显示的部分文本。要求用 useEffect + setInterval 实现，且组件卸载时正确清理定时器。",
    template: `function useTypewriter(fullText, speed = 50) {
  const [displayed, setDisplayed] = React.useState('');
  // TODO: 实现打字机效果
  return displayed;
}

// 模拟测试：输出三次当前值
// （实际使用时放在 React 组件中；这里仅验证逻辑）
const hook = useTypewriter;
// 预期行为：初始 ''，50ms 后第一个字，100ms 后前两个字……`,
    expected: [],
    answer: `function useTypewriter(fullText, speed = 50) {
  const [displayed, setDisplayed] = React.useState('');
  const indexRef = React.useRef(0);

  React.useEffect(() => {
    indexRef.current = 0;
    setDisplayed('');

    const timer = setInterval(() => {
      indexRef.current += 1;
      if (indexRef.current <= fullText.length) {
        setDisplayed(fullText.slice(0, indexRef.current));
      } else {
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [fullText, speed]);

  return displayed;
}`,
    explanation: "核心要点：1) 用 ref 存储当前索引，避免闭包陷阱；2) useEffect 返回清理函数清除定时器，防止组件卸载后继续 setState 导致 React 警告；3) fullText 或 speed 变化时重新开始打字。这是 Agent 对话 UI 中流式渲染的基础组件。"
  },
  {
    id: "t04-q12",
    topicId: 4,
    type: "judge",
    difficulty: 1,
    question: "CSS 的 position: sticky 需要父元素不能设置 overflow: hidden 才能正常生效。",
    answer: true,
    tags: ["CSS", "概念"],
    explanation: "sticky 定位的参考容器是其最近的滚动祖先。如果祖先元素设置了 overflow: hidden/scroll/auto，会创建一个新的滚动容器，可能导致 sticky 失效或行为异常。这是前端布局中非常常见的坑。"
  }
];
