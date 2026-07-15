import type { Question } from "@/types";

// 01 Agent 基础
export const T01: Question[] = [
  {
    id: "t01-q01",
    topicId: 1,
    type: "single",
    difficulty: 1,
    question: "下面哪个不是 LLM Agent 区别于普通 LLM 对话的核心特征？",
    options: ["具备工具调用能力", "具备记忆与状态", "可自主规划多步任务", "每次回答都返回同一字数"],
    answer: 3,
    tags: ["概念", "基础"],
    explanation: "Agent 的核心是可自主规划、调用工具、维护状态；输出字数并非其本质特征，模型可自行控制长度。"
  },
  {
    id: "t01-q02",
    topicId: 1,
    type: "single",
    difficulty: 2,
    question: "经典 ReAct 循环的核心步骤顺序是？",
    options: [
      "Plan → Execute → Train",
      "Reason → Act → Observe",
      "Encode → Decode → Sample",
      "Prompt → Embed → Retrieve"
    ],
    answer: 1,
    tags: ["ReAct", "循环"],
    explanation: "ReAct = Reasoning + Acting，单轮循环为 Reason（思考）→ Act（行动/调用工具）→ Observe（观察结果）。"
  },
  {
    id: "t01-q03",
    topicId: 1,
    type: "single",
    difficulty: 2,
    question: "Agent 中 'Tool' 通常由哪三要素描述？",
    options: [
      "名称、描述、参数 Schema",
      "作者、版本、License",
      "URL、Headers、Body",
      "环境变量、密钥、模型名"
    ],
    answer: 0,
    tags: ["Tool", "Schema"],
    explanation: "Function Calling 风格下 Tool 由 name / description / parameters(JSON Schema) 三要素描述，模型据此决定是否调用。"
  },
  {
    id: "t01-q04",
    topicId: 1,
    type: "multi",
    difficulty: 3,
    question: "下面哪些属于 Agent 典型的失败模式？",
    options: ["陷入循环重复同一动作", "调用不存在或参数错误的工具", "规划过长导致上下文溢出", "完美完成所有任务且零错误"],
    answer: [0, 1, 2],
    tags: ["失败模式", "鲁棒性"],
    explanation: "循环、错误工具调用、上下文爆炸均为典型失败；'零错误'是理想状态而非失败模式。"
  },
  {
    id: "t01-q05",
    topicId: 1,
    type: "judge",
    difficulty: 1,
    question: "Agent 一定是基于 LLM 的实现。",
    answer: false,
    tags: ["定义"],
    explanation: "Agent 是自主决策实体的抽象范式，历史上 RL Agent、规则 Agent 都存在；LLM Agent 只是当前主流形态。"
  },
  {
    id: "t01-q06",
    topicId: 1,
    type: "code",
    difficulty: 2,
    lang: "javascript",
    question: "实现一个最小 ReAct 循环：输入 steps 数组，每步形如 {think, act}，函数返回每步 act 的拼接结果（用逗号分隔）。",
    template: "// 输入 steps: [{think:string, act:string}, ...]\n// 输出：所有 act 用 \",\" 拼接\nfunction reactActs(steps) {\n  // TODO\n}\nconsole.log(reactActs([{think:'a',act:'B'},{think:'c',act:'D'}]));",
    expected: ["B,D"],
    explanation: "解法示例：return steps.map(s => s.act).join(',');  考察基础数组 map/join 与 Agent 抽象。"
  }
];
