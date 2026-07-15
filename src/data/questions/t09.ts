import type { Question } from "@/types";

// 09 Agent 架构
export const T09: Question[] = [
  {
    id: "t09-q01",
    topicId: 9,
    type: "single",
    difficulty: 2,
    question: "经典 Agent 循环 Plan→Act→Observe→Reflect 中，Reflect 主要解决？",
    options: [
      "并发提速",
      "自我纠错与策略调整",
      "数据加密",
      "用户登录"
    ],
    answer: 1,
    tags: ["架构", "Reflect"],
    explanation: "Reflect 让 Agent 复盘上一步结果并修正后续策略。"
  },
  {
    id: "t09-q02",
    topicId: 9,
    type: "single",
    difficulty: 2,
    question: "Plan-and-Execute 与 ReAct 的主要区别是？",
    options: [
      "Plan-and-Execute 先整体规划再执行；ReAct 边思考边行动",
      "二者等价",
      "Plan-and-Execute 不允许使用工具",
      "ReAct 不允许规划"
    ],
    answer: 0,
    tags: ["架构"],
    explanation: "Plan-and-Execute 提前生成计划，按步执行；ReAct 每步重新决定。"
  },
  {
    id: "t09-q03",
    topicId: 9,
    type: "single",
    difficulty: 3,
    question: "Agent Loop 中通常在何时刷新记忆？",
    options: [
      "任意时机",
      "Observe 之后写入，Plan 之前读取",
      "只在结束写入",
      "从不写入"
    ],
    answer: 1,
    tags: ["架构", "记忆"],
    explanation: "标准做法：每轮 Observe 后总结写入；下一轮 Plan 前读取历史。"
  },
  {
    id: "t09-q04",
    topicId: 9,
    type: "multi",
    difficulty: 3,
    question: "设计 Agent 架构时应考虑的鲁棒性问题有？",
    options: [
      "工具超时与重试上限",
      "循环检测与步数上限",
      "上下文超长截断策略",
      "界面配色"
    ],
    answer: [0, 1, 2],
    tags: ["鲁棒性"],
    explanation: "界面配色属于 UX，与 Agent 鲁棒性无直接关系。"
  },
  {
    id: "t09-q05",
    topicId: 9,
    type: "judge",
    difficulty: 1,
    question: "Agent 架构必须包含 Plan 步骤。",
    answer: false,
    tags: ["架构"],
    explanation: "纯 Reactive Agent 无显式 Plan；是否包含视范式而定。"
  },
  {
    id: "t09-q06",
    topicId: 9,
    type: "code",
    difficulty: 3,
    lang: "javascript",
    question: "实现循环检测器：当连续 3 步 act 重复，触发 stop。",
    template: "function detectLoop(history){\n  // history: ['search','search','search','write']\n  // TODO: 返回 boolean\n}\nconsole.log(detectLoop(['s','s','s','w']));\nconsole.log(detectLoop(['s','w','s','w']));",
    expected: ["true", "false"],
    explanation: "解法：return history.slice(-3).every((v,i,a)=>v===a[0]);"
  }
];
