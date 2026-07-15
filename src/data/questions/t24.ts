import type { Question } from "@/types";

// 24 自动化测试
export const T24: Question[] = [
  {
    id: "t24-q01", topicId: 24, type: "single", difficulty: 2,
    question: "Agent Eval 中 Golden Set 的作用是？",
    options: ["训练模型", "用标注好的问答对评估 Agent 输出质量", "存储日志", "加密数据"],
    answer: 1,
    tags: ["Eval"], explanation: "Golden Set 是高质量标注数据，Agent 输出与参考答案对比算指标。"
  },
  {
    id: "t24-q02", topicId: 24, type: "single", difficulty: 2,
    question: "Agent 回归测试的核心关注点是？",
    options: ["UI 颜色", "Tool 调用行为 / 回答质量是否退化", "服务器温度", "代码行数"],
    answer: 1,
    tags: ["回归"], explanation: "Agent 改动可能影响 Tool 调用链与回答质量，需自动化回归保障。"
  },
  {
    id: "t24-q03", topicId: 24, type: "single", difficulty: 3,
    question: "LLM-as-Judge 评估方式是？",
    options: ["用人眼评估", "用另一个 LLM 评判 Agent 输出的质量/有害性/格式", "纯规则匹配", "随机采样"],
    answer: 1,
    tags: ["Eval"], explanation: "LLM-as-Judge 用大模型评估，弥补人工标注成本高、难以大规模的问题。"
  },
  {
    id: "t24-q04", topicId: 24, type: "multi", difficulty: 3,
    question: "Agent 测试中的单元测试应覆盖？",
    options: ["Tool Schema 解析", "SRS 算法正确性", "Prompt 模板渲染", "用户界面截图一致性"],
    answer: [0, 1, 2],
    tags: ["单元测试"], explanation: "UI 截图属于视觉回归，由 E2E 测试覆盖。"
  },
  {
    id: "t24-q05", topicId: 24, type: "judge", difficulty: 1,
    question: "Agent 的行为可以通过纯规则测试完全覆盖。",
    answer: false,
    tags: ["测试"], explanation: "LLM 输出有随机性，需概率性评估（如 ROUGE/BERT-Score）结合规则。"
  },
  {
    id: "t24-q06", topicId: 24, type: "code", difficulty: 2, lang: "javascript",
    question: "实现断言相等函数 assertEq(a, b)：相等输出 'pass'，不等输出 'fail: expected X got Y'。",
    template: "function assertEq(a,b){\n  // TODO\n}\nconsole.log(assertEq(2+2,4));\nconsole.log(assertEq('a','b'));",
    expected: ["pass", "fail: expected b got a"],
    explanation: "解法：return a===b?'pass':`fail: expected ${b} got ${a}`;"
  }
];
