import type { Question } from "@/types";

// 24 自动化测试
export const T24: Question[] = [
  {
    id: "t24-q01", topicId: 24, type: "single", difficulty: 2,
    question: "Agent 测试中 Golden Set（黄金数据集）的核心作用是什么？",
    options: ["训练 LLM 模型", "作为标注好的标准问答对，用于评估 Agent 输出的准确性与行为一致性", "存储用户数据", "替代 CI/CD 流程"],
    answer: 1,
    tags: ["Eval", "概念"],
    explanation: "Golden Set 是经过人工标注的高质量测试用例集合，包含（输入，期望输出/行为）对。每次 Agent 代码或 Prompt 变更后，用 Golden Set 跑一次 Eval 来量化改动是否引入退化。"
  },
  {
    id: "t24-q02", topicId: 24, type: "single", difficulty: 2,
    question: "LLM-as-Judge 评估模式的工作原理是？",
    options: ["用人工逐条审阅", "用一个独立的 LLM 按照评分标准评判 Agent 输出的质量/准确性/安全性", "纯字符串正则匹配", "随机采样人工评分"],
    answer: 1,
    tags: ["Eval", "概念"],
    explanation: "LLM-as-Judge 用一个评判模型对 Agent 输出打分。优点是规模化、成本低，缺点是评判模型自身也有偏见和误差。通常结合少量人工标注做校准。"
  },
  {
    id: "t24-q03", topicId: 24, type: "single", difficulty: 3,
    question: "Agent 回归测试与普通后端回归测试最大的不同在于？",
    options: ["完全相同", "Agent 输出具有不确定性，需要容忍一定范围内的输出差异而非精确匹配", "Agent 测试更简单", "不需要测试"],
    answer: 1,
    tags: ["回归", "概念"],
    explanation: "LLM 对同一 Prompt 可能产生不同措辞但语义相同的回答。Agent 回归测试需要模糊匹配策略（如 ROUGE-L、BERT-Score、LLM-as-Judge），不能像传统后端测试那样 assert 精确 equals。"
  },
  {
    id: "t24-q04", topicId: 24, type: "judge", difficulty: 1,
    question: "Agent 的 Tool 调用行为可以通过单元测试全覆盖，因为 Tool Schema 是结构化的。",
    answer: false,
    tags: ["单元测试"],
    explanation: "Tool Schema 解析可以单元测试覆盖，但 Agent 的 Tool 选择决策依赖于 LLM 的推理，具有随机性。只能通过批量 Eval 统计 Tool 选择的准确率，而非单次断言。"
  },
  {
    id: "t24-q05", topicId: 24, type: "single", difficulty: 3,
    question: "在 CI/CD 流水线中，Agent Eval 的得分从 85 分下降到 72 分。下一步应该做什么？",
    options: ["忽略降分，直接合并", "回看失败的 case，分析是 Prompt 退化还是模型行为变化，修复后重新 Eval", "提高 Eval 阈值", "删除失败的测试用例"],
    answer: 1,
    tags: ["场景", "CICD"],
    explanation: "Eval 分数下降是重要的退化信号。应该 drill-down 到具体失败的用例，判断根因：可能是 Prompt 改动导致指令模糊、Tool description 变更导致调用错误、或 LLM 模型本身的行为 shift。修复根因后重新跑 Eval。"
  },
  {
    id: "t24-q06", topicId: 24, type: "multi", difficulty: 3,
    question: "Agent 测试金字塔中，各层应该重点覆盖哪些内容？",
    options: ["单元测试：Tool Schema 解析、Prompt 模板渲染、Token 计数逻辑", "集成测试：LLM + Tool 的端到端调用链", "E2E Eval：完整用户场景的 Golden Set 回归", "E2E：像素级 UI 截图对比"],
    answer: [0, 1, 2],
    tags: ["场景", "测试金字塔"],
    explanation: "Agent 的 UI 截图对比不是 Agent 测试的核心关注点，那是前端自动化测试的范畴。Agent 测试的金字塔从下到上：确定性逻辑（单元）→ 单次 LLM+Tool 交互（集成）→ 完整对话场景（E2E Eval）。"
  },
  {
    id: "t24-q07", topicId: 24, type: "single", difficulty: 4,
    question: "某团队发现 Agent Eval 的 ROUGE-L 分数很高（0.92），但人工评估发现输出质量很差。最可能的原因是？",
    options: ["ROUGE-L 计算错误", "Agent 输出了与参考答案相似措辞但语义完全不同的内容，ROUGE 只衡量 n-gram 重叠而非语义", "样本太小", "模型 bug"],
    answer: 1,
    tags: ["场景", "指标陷阱"],
    explanation: "ROUGE 基于 n-gram 重叠，无法理解语义。如果 Agent 输出了「今天天气很好，适合出去玩」而参考答案是「今天天气很差，不适合出去玩」，ROUGE 分数会很高因为措辞相似但语义相反。必须配合 BERT-Score 或 LLM-as-Judge 做语义层面评估。"
  },
  {
    id: "t24-q08", topicId: 24, type: "multi", difficulty: 4,
    question: "Agent 测试中常见的反模式和坑点有哪些？",
    options: ["Golden Set 只有 5 条数据，无法覆盖边界情况", "Eval 只在发布前一天跑，发现问题已来不及修复", "只测试了 Happy Path，没有覆盖 Tool 调用失败、超时、返回异常数据等异常路径", "把 LLM-as-Judge 的评分当作绝对真理，不做人工抽检校准"],
    answer: [0, 1, 2, 3],
    tags: ["坑点", "反模式"],
    explanation: "四个选项全是典型错误：Golden Set 太小导致统计无意义、Eval 跑太晚失去阻断价值、不测异常路径导致生产翻车、过度信任 LLM-Judge 可能漏掉系统性偏见。"
  },
  {
    id: "t24-q09", topicId: 24, type: "judge", difficulty: 2,
    question: "Agent 的 Eval 分数只要不低于上次就可以安全部署。",
    answer: false,
    tags: ["反模式"],
    explanation: "Eval 分数不降只代表已有用例未退化，但不能保证新场景没问题。每次重大变更时需要补充新的 Golden Set case 覆盖新增行为。另外，分数持平但分布变化（如某些 case 大幅下降被其他 case 提升抹平）也需人工审查。"
  },
  {
    id: "t24-q10", topicId: 24, type: "single", difficulty: 4,
    question: "在实现 Golden Set Eval 时，评估 Tool 调用序列的正确性比评估自然语言输出更难。最有效的策略是？",
    options: ["不做 Tool 评估", "将期望的 Tool 调用序列也加入 Golden Set，对比 Tool 名称、参数、调用顺序", "只评估第一个 Tool", "随机评估"],
    answer: 1,
    tags: ["最佳实践"],
    explanation: "Tool 调用是 Agent 行为的核心。Golden Set 中应包含期望的 Tool 调用序列（名称、关键参数值、调用顺序）。精确匹配 Tool name，参数做模糊匹配（如数值范围、字符串包含），顺序必须一致。这比评估自然语言输出更客观、更可量化。"
  },
  {
    id: "t24-q11", topicId: 24, type: "code", difficulty: 4, lang: "javascript",
    question: "实现 Golden Set 评估器：封装 EvalRunner 类，对每个测试用例评估 Agent 输出，支持精确匹配和 ROUGE-L 近似匹配两种模式，返回准确率和平均分数。",
    template: `class EvalRunner {
  constructor(goldenSet) {
    // goldenSet: [{ input, expected, mode: 'exact' | 'rouge' }]
    this.goldenSet = goldenSet;
  }

  // 计算两个字符串的最长公共子序列长度（用于 ROUGE-L）
  lcsLen(a, b) {
    // TODO: 实现 LCS 动态规划算法，返回长度
  }

  // ROUGE-L recall: LCS长度 / 参考答案长度
  rougeL(candidate, reference) {
    // TODO: 返回 0-1 之间的分数
  }

  // 运行完整评估，假设 mockAgent 是一个 async fn(input) => output
  async evaluate(mockAgent) {
    // TODO: 遍历 goldenSet，调用 mockAgent 获取输出
    // exact 模式：对比相等
    // rouge 模式：计算 ROUGE-L 分数
    // 返回 { accuracy, avgRougeL, total, details: [...] }
  }
}

// 测试用例
const goldenSet = [
  { input: '天气如何？', expected: '晴天', mode: 'exact' },
  { input: '今天日期？', expected: '2024年1月15日', mode: 'rouge' },
];
const mockAgent = async (input) => {
  if (input === '天气如何？') return '晴天';
  if (input === '今天日期？') return '今天是2024年1月15日';
  return '';
};
const runner = new EvalRunner(goldenSet);
runner.evaluate(mockAgent).then(result => {
  console.log(result.accuracy === 0.5); // 第1题精确匹配通过，第2题精确匹配不通过（多了"今天是"）
  console.log(result.avgRougeL > 0.5);  // 两题的平均 ROUGE-L 分数
});`,
    expected: ["true", "true"],
    explanation: "LCS 算法：dp[i][j] = (a[i-1]===b[j-1]) ? dp[i-1][j-1]+1 : Math.max(dp[i-1][j], dp[i][j-1])。ROUGE-L recall = lcsLen / reference.length。evaluate 中 exact 模式返回布尔，rouge 模式返回分数。最终 accuracy = exactPassCount / total；avgRougeL 对所有 rouge 模式用例取平均。"
  }
];
