import type { Question } from "@/types";

// 04 前端基础
export const T04: Question[] = [
  {
    id: "t04-q01",
    topicId: 4,
    type: "single",
    difficulty: 1,
    question: "CSS 中 BFC（Block Formatting Context）的作用是？",
    options: [
      "创建独立的渲染区域，解决外边距折叠与浮动问题",
      "提升动画帧率到 144fps",
      "替换 JavaScript",
      "改变 HTML 语义"
    ],
    answer: 0,
    tags: ["CSS", "布局"],
    explanation: "BFC 形成独立布局上下文，可阻止 margin 折叠、包含浮动元素等。"
  },
  {
    id: "t04-q02",
    topicId: 4,
    type: "single",
    difficulty: 2,
    question: "React 中 useEffect 的依赖数组为空 [] 时的行为是？",
    options: [
      "每次渲染都执行",
      "仅组件卸载时执行一次",
      "仅组件挂载时执行一次，卸载时执行清理函数",
      "从不执行"
    ],
    answer: 2,
    tags: ["React", "Hooks"],
    explanation: "空依赖表示无外部依赖，effect 仅在 mount 时执行一次；unmount 时执行返回的清理函数。"
  },
  {
    id: "t04-q03",
    topicId: 4,
    type: "single",
    difficulty: 2,
    question: "浏览器的事件冒泡与捕获，默认采用？",
    options: ["冒泡", "捕获", "两者交替", "由事件类型决定"],
    answer: 0,
    tags: ["DOM", "事件"],
    explanation: "addEventListener 第三个参数为 false（默认）时为冒泡，true 为捕获；冒泡是从内到外。"
  },
  {
    id: "t04-q04",
    topicId: 4,
    type: "multi",
    difficulty: 3,
    question: "下列哪些是常见前端性能优化手段？",
    options: [
      "路由级 code splitting",
      "图片懒加载与 WebP/AVIF",
      "使用 Tailwind JIT 而非运行时",
      "把所有 CSS 全部内联到 head"
    ],
    answer: [0, 1, 2],
    tags: ["性能"],
    explanation: "code splitting、懒加载、JIT 都是常规优化；全量内联 CSS 会让首屏 HTML 巨大，违背优化初衷。"
  },
  {
    id: "t04-q05",
    topicId: 4,
    type: "judge",
    difficulty: 1,
    question: "CSS 的 position: sticky 在所有父容器都生效。",
    answer: false,
    tags: ["CSS"],
    explanation: "sticky 元素的祖先若存在 overflow:hidden/scroll/auto 等，会使其失效（最近的滚动容器为粘性容器）。"
  },
  {
    id: "t04-q06",
    topicId: 4,
    type: "code",
    difficulty: 2,
    lang: "javascript",
    question: "用 reduce 实现数组去重（保留首次出现顺序）。",
    template: "function uniq(arr){\n  // TODO\n}\nconsole.log(uniq([1,2,2,3,1]).join(','));",
    expected: ["1,2,3"],
    explanation: "解法：return arr.reduce((acc,v)=>acc.includes(v)?acc:[...acc,v],[]);  考察 reduce 与 Set/包含判定。"
  }
];
