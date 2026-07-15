import type { Question } from "@/types";

// 18 任务推理策略
export const T18: Question[] = [
  {
    id: "t18-q01", topicId: 18, type: "single", difficulty: 2,
    question: "Chain-of-Thought（CoT）的核心思想是？",
    options: ["减少 token 输出", "让模型显式输出推理步骤再得结论", "用更多训练数据", "替换 LLM"],
    answer: 1,
    tags: ["CoT"], explanation: "显式推理链提升复杂推理准确率，是 Zero-shot / Few-shot CoT 的基础。"
  },
  {
    id: "t18-q02", topicId: 18, type: "single", difficulty: 2,
    question: "Tree-of-Thought（ToT）相比 CoT 的改进是？",
    options: ["减少 token", "支持多路径探索与自我评估", "只能线性思考", "只用于图像任务"],
    answer: 1,
    tags: ["ToT"], explanation: "ToT 把推理建模为树，支持回溯、评估与并行探索。"
  },
  {
    id: "t18-q03", topicId: 18, type: "single", difficulty: 3,
    question: "ReAct 中的 'Observe' 步骤指？",
    options: ["模型生成新 prompt", "获取 Tool 执行结果", "返回最终答案", "保存到向量数据库"],
    answer: 1,
    tags: ["ReAct"], explanation: "Observe = 接收上一步 Tool 返回结果，用于下一轮 Reason 判断。"
  },
  {
    id: "t18-q04", topicId: 18, type: "multi", difficulty: 3,
    question: "规划（Planning）能力在 Agent 中的常见实现方式有？",
    options: ["LLM 直接生成多步计划", "子目标分解（Goal Decomposition）", "PDDL 等形式化语言", "固定硬编码流程"],
    answer: [0, 1, 2],
    tags: ["规划"], explanation: "固定硬编码是传统方法，不属于 LLM Agent 的规划能力。"
  },
  {
    id: "t18-q05", topicId: 18, type: "judge", difficulty: 1,
    question: "CoT 推理的步数越多越好。",
    answer: false,
    tags: ["CoT"], explanation: "过多推理步引入噪声与 Token 浪费，适度即可。"
  },
  {
    id: "t18-q06", topicId: 18, type: "code", difficulty: 2, lang: "javascript",
    question: "实现子目标分解器：输入 '帮我写一个登录页面' → 返回 ['分析需求','写前端代码','写后端 API','集成测试']。",
    template: "function decompose(goal){\n  // TODO: 用 split/模板返回数组\n}\nconsole.log(JSON.stringify(decompose('帮我写一个登录页面')));",
    expected: ["[\"分析需求\",\"写前端代码\",\"写后端API\",\"集成测试\"]"],
    explanation: "解法（简化）：return goal.includes('登录')?['分析需求','写前端代码','写后端API','集成测试']:['分解任务']; 真实用 LLM。"
  }
];
