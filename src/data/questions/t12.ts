import type { Question } from "@/types";

// 12 Prompt 上下文工程
export const T12: Question[] = [
  // ===== 概念级单选/判断 =====
  {
    id: "t12-q01",
    topicId: 12,
    type: "single",
    difficulty: 1,
    question: "Prompt Engineering 中 'few-shot' 的核心是？",
    options: ["只给指令不给示例", "给少量高质量示例帮助模型理解任务格式与边界", "让模型自己写示例", "使用更长的模型名"],
    answer: 1,
    tags: ["Few-shot"],
    explanation: "Few-shot 通过 2-5 个精心挑选的示例向模型展示输入-输出格式和边界情况，显著提升复杂任务的输出稳定性与格式一致性。示例应覆盖典型场景和边缘 case。"
  },
  {
    id: "t12-q02",
    topicId: 12,
    type: "single",
    difficulty: 2,
    question: "长上下文 LLM 中 'Lost in the Middle' 现象指什么？",
    options: [
      "模型在长上下文中对中间位置的信息 recall 率显著低于首尾",
      "模型在推理中途卡死",
      "训练数据的中间部分丢失",
      "前端渲染中间内容丢失"
    ],
    answer: 0,
    tags: ["上下文"],
    explanation: "研究证实 U 形注意力：长上下文中首尾信息的 recall 率远高于中间位置。因此关键指令、约束条件应放在 Prompt 的首部或尾部，不要埋在中间。"
  },
  {
    id: "t12-q03",
    topicId: 12,
    type: "judge",
    difficulty: 1,
    question: "Few-shot 示例越多越好，10 个示例的效果一定优于 3 个。",
    answer: false,
    tags: ["Few-shot"],
    explanation: "过多示例会挤占上下文窗口，且质量参差的示例可能相互冲突，反而降低输出稳定性。实践中 2-5 个高质量、覆盖边界 case 的示例效果最佳。"
  },
  // ===== 场景应用题 =====
  {
    id: "t12-q04",
    topicId: 12,
    type: "multi",
    difficulty: 3,
    question: "Agent 在多轮对话中上下文越来越长。以下哪些是合理的上下文管理策略？",
    options: [
      "LLM 摘要历史对话，保留最近 N 轮原文",
      "每轮让 LLM 提取关键实体/事实持久化到向量数据库",
      "无限追加所有历史消息不处理",
      "设定 token 预算，超限时触发压缩流程"
    ],
    answer: [0, 1, 3],
    tags: ["上下文管理"],
    explanation: "无限追加会撑爆上下文窗口且增加延迟和成本。摘要 + 关键事实提取 + token 预算控制是成熟的上下文管理方案。"
  },
  {
    id: "t12-q05",
    topicId: 12,
    type: "single",
    difficulty: 3,
    question: "Agent 在 System Prompt 中写了「你是客服 Agent」。实际运行时模型却回答了不相关的技术问题。最可能的原因是？",
    options: [
      "模型本身有问题",
      "System Prompt 缺少明确的边界约束和拒绝策略",
      "Agent 的温度参数太高",
      "Prompt 太短"
    ],
    answer: 1,
    tags: ["System Prompt"],
    explanation: "仅声明角色是不够的。好的 System Prompt 需要明确：可答范围（domain）、不可答场景的拒绝模板、遇到不确定信息时的行为。缺少边界约束是模型「越界」的主要原因。"
  },
  {
    id: "t12-q06",
    topicId: 12,
    type: "single",
    difficulty: 4,
    question: "你要设计一个代码审查 Agent。Prompt 中提取了代码 diff 放在 {diff} 占位符中。以下哪个做法最能提升审查质量？",
    options: [
      "把 diff 放在 Prompt 最后",
      "在 diff 前后加分隔符标记（如 ---BEGIN DIFF---）并明确要求逐文件分析",
      "把整个仓库代码都放进去",
      "只在 System Prompt 中说「请审查代码」"
    ],
    answer: 1,
    tags: ["结构化 Prompt"],
    explanation: "XML 风格分隔符帮助模型区分指令与数据，逐文件指令引导结构化输出。这是 Anthropic 等公司在 Claude 中推荐的长文档处理模式。"
  },
  {
    id: "t12-q07",
    topicId: 12,
    type: "multi",
    difficulty: 4,
    question: "你设计的 RAG Agent 常检索到无关 chunk 导致回答跑偏。以下哪些 Prompt 层优化可以有效缓解？",
    options: [
      "在 Prompt 中增加「如果检索内容与问题无关，请忽略并告知用户信息不足」",
      "把所有检索结果拼接成一个超长 Prompt",
      "使用结构化格式标注每条检索片段的来源和相关性评分",
      "要求模型在回答前先判断哪些检索片段有用"
    ],
    answer: [0, 2, 3],
    tags: ["RAG", "Prompt"],
    explanation: "检索噪音是 RAG 的核心挑战。Prompt 层可以做：明确拒绝策略、结构化标注（带 source/id/score）、让模型先筛选再回答。拼接所有结果只会放大噪音。"
  },
  // ===== 坑点/反模式题 =====
  {
    id: "t12-q08",
    topicId: 12,
    type: "single",
    difficulty: 4,
    question: "一个团队在 System Prompt 中写了 2000 字的角色背景故事。运行后发现 Agent 经常遗忘核心指令。根本原因是？",
    options: [
      "角色故事太有趣模型分心了",
      "核心指令被冗长的背景故事稀释，模型注意力分散导致指令遵循度下降",
      "模型不支持长 Prompt",
      "需要使用更贵的模型"
    ],
    answer: 1,
    tags: ["反模式"],
    explanation: "Prompt 越长，模型对其中每条指令的注意力越分散。System Prompt 的黄金法则是简洁优先：核心约束、角色、输出格式各 1-2 句话，其余细节按需补入。"
  },
  {
    id: "t12-q09",
    topicId: 12,
    type: "single",
    difficulty: 4,
    question: "在 Prompt 中写「请用 JSON 格式返回」，模型却返回了带 Markdown 代码块包裹的 JSON。问题出在？",
    options: [
      "模型不支持 JSON",
      "Prompt 没有明确说明「直接返回原始 JSON，不要用 ``` 包裹」",
      "JSON 太复杂",
      "需要一个专门的 JSON 模型"
    ],
    answer: 1,
    tags: ["输出格式"],
    explanation: "「JSON 格式」对模型来说有两层解读：返回 JSON 数据结构 vs. 返回带 Markdown 代码块的 JSON。精确表达应为「只返回原始 JSON 对象，不要用 Markdown 代码块包裹」。格式约束越精确，输出越可控。"
  },
  {
    id: "t12-q10",
    topicId: 12,
    type: "multi",
    difficulty: 5,
    question: "以下哪些是 Agent Prompt 设计中的常见反模式？",
    options: [
      "将敏感 API Key 或内部系统细节写入 User Prompt",
      "用自然语言描述精确的结构化输出格式而不给示例",
      "System Prompt 和 User Prompt 的职责边界模糊",
      "对同一约束在不同位置重复三遍以上"
    ],
    answer: [0, 1, 2, 3],
    tags: ["反模式"],
    explanation: "全部是反模式：敏感信息泄露风险；结构化输出应给示例；System/User 应有明确分工（System=规则，User=任务）；过度重复浪费 token 且可能引发模型混淆。"
  },
  // ===== 代码题 =====
  {
    id: "t12-q11",
    topicId: 12,
    type: "code",
    difficulty: 4,
    lang: "javascript",
    question: "实现消息压缩器：保留最近 k 条消息原文，更早的消息用 summaryFn 生成摘要。返回 {summary, tail}。消息格式为 {role, content}。",
    template: `// 消息压缩器：保留最近 k 条 + 摘要历史
function compactMessages(messages, k, summaryFn) {
  // messages: [{role, content}, ...]
  // summaryFn: (msgs) => string，对一组消息生成摘要
  // TODO: 返回 {summary, tail}
}

// 测试
const msgs = [
  { role: 'user', content: '什么是闭包？' },
  { role: 'assistant', content: '闭包是函数+词法环境。' },
  { role: 'user', content: '给个例子。' },
  { role: 'assistant', content: 'function outer(){let x=1;return function inner(){return x;}}' },
  { role: 'user', content: '再给个应用场景。' },
  { role: 'assistant', content: '防抖节流、模块模式、柯里化都用到闭包。' },
];

function mockSummary(msgs) { return msgs.map(m => m.role + ':' + m.content.slice(0, 5)).join('|'); }

const result = compactMessages(msgs, 2, mockSummary);
console.log(result.summary);
console.log(JSON.stringify(result.tail));`,
    expected: ["user:什么是闭?|assis:闭包是函数+|user:给个例子?|assis:function", "[{\"role\":\"user\",\"content\":\"再给个应用场景。\"},{\"role\":\"assistant\",\"content\":\"防抖节流、模块模式、柯里化都用到闭包。\"}]"],
    explanation: "消息压缩是 Agent 上下文管理的核心功能。策略：tail = msgs.slice(-k) 保留最近 k 条原文；summary = summaryFn(msgs.slice(0, -k)) 压缩历史。生产环境中 summaryFn 通常是 LLM 调用，将长历史浓缩为 1-2 句摘要。"
  },
  {
    id: "t12-q12",
    topicId: 12,
    type: "code",
    difficulty: 5,
    lang: "javascript",
    question: "实现 Token 预算感知的消息裁剪器。给定 messages 数组和 maxTokens，从旧到新累加 token 数，保留不超过 maxTokens 的最近消息。每条消息的 tokens 由 tokenCounter 函数估算。",
    template: `// Token 预算裁剪器
function trimByTokenBudget(messages, maxTokens, tokenCounter) {
  // messages: [{role, content}, ...]
  // tokenCounter: (msg) => number
  // TODO: 从最新消息向前累加，保留总 tokens <= maxTokens 的最近消息
  // 返回裁剪后的消息数组（保持原始顺序）
}

// 测试
const msgs = [
  { role: 'system', content: 'You are a helpful assistant.' },
  { role: 'user', content: 'Hi' },
  { role: 'assistant', content: 'Hello! How can I help?' },
  { role: 'user', content: 'Explain quantum computing briefly.' },
  { role: 'assistant', content: 'Quantum computing uses qubits that can exist in superposition...' },
];

function tokenCounter(msg) { return msg.content.split(' ').length; }

const result = trimByTokenBudget(msgs, 15, tokenCounter);
console.log(result.length);
console.log(result[0].role);`,
    expected: ["3", "assistant"],
    explanation: "Token 预算裁剪是防止上下文溢出的最后防线。核心思路：从最新消息开始向前累加 token 数，当累加值超过 maxTokens 时停止，保留参与累加的消息并恢复原始顺序。system prompt 通常需要特殊处理（始终保留或也参与预算）。"
  }
];
