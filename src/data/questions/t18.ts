import type { Question } from "@/types";

// 18 任务推理策略
export const T18: Question[] = [
  // ===== 概念级单选/判断 =====
  {
    id: "t18-q01",
    topicId: 18,
    type: "single",
    difficulty: 1,
    question: "Chain-of-Thought (CoT) 的核心思想是？",
    options: [
      "减少 token 输出",
      "让模型显式输出中间推理步骤再给出最终结论",
      "用更多训练数据",
      "用更小的模型"
    ],
    answer: 1,
    tags: ["CoT"],
    explanation: "CoT 让模型「说出思考过程」。显式推理链将复杂问题分解为可验证的中间步骤，显著提升多步推理、数学和逻辑任务的准确率。Zero-shot CoT 只需加一句 'Let's think step by step'。"
  },
  {
    id: "t18-q02",
    topicId: 18,
    type: "single",
    difficulty: 2,
    question: "ReAct（Reasoning + Acting）模式中，Agent 在每个循环执行的三步是？",
    options: [
      "读 → 写 → 存",
      "Thought（思考下一步）→ Action（调用 Tool）→ Observation（观察结果）",
      "输入 → 编码 → 解码",
      "训练 → 验证 → 测试"
    ],
    answer: 1,
    tags: ["ReAct"],
    explanation: "ReAct 循环：Thought = 分析当前状态、决定下一步；Action = 调用合适的 Tool；Observation = 接收 Tool 结果。这个循环交替进行直到产出 Final Answer。是 Agent 推理的基础范式。"
  },
  {
    id: "t18-q03",
    topicId: 18,
    type: "judge",
    difficulty: 1,
    question: "CoT 推理的步数越多效果越好。",
    answer: false,
    tags: ["CoT"],
    explanation: "错误。过度推理（Overthinking）引入噪声和冗余步骤，不仅浪费 token，还会降低准确率。适中、精准的推理链效果最好。更关键的是每步推理的质量而非数量。"
  },
  // ===== 场景应用题 =====
  {
    id: "t18-q04",
    topicId: 18,
    type: "multi",
    difficulty: 3,
    question: "Agent 接到任务「帮我在淘宝找一款 500 元以内的降噪耳机并对比三款」。以下哪些推理策略有助于高效完成？",
    options: [
      "用 ReAct 模式：先搜索 → 分析结果 → 提取信息 → 对比生成",
      "用子目标分解：搜索 → 筛选价格 → 提取参数 → 对比 → 总结",
      "一次性让 LLM 生成全部答案不用 Tool",
      "规划（Planning）：先列搜索关键词和对比维度，再逐步执行"
    ],
    answer: [0, 1, 3],
    tags: ["策略组合"],
    explanation: "这是典型的多步 Agent 任务。需要 ReAct 与外部交互（搜索），子目标分解降低复杂度，Planning 确定执行路径。纯 LLM 生成没有实时数据且可能幻觉。"
  },
  {
    id: "t18-q05",
    topicId: 18,
    type: "single",
    difficulty: 3,
    question: "Agent 在执行「写一个登录页面」任务时，先生成了「1.分析需求 2.写 HTML 3.写 CSS 4.写 JS 5.测试」。但执行到第 3 步时发现应该在 HTML 中加一个新字段。Agent 应该？",
    options: [
      "继续执行当前计划不回头改",
      "回到第 2 步修改 HTML 后再继续（Plan-and-Execute 的动态调整）",
      "放弃整个计划重新开始",
      "跳过 CSS 直接写 JS"
    ],
    answer: 1,
    tags: ["动态规划"],
    explanation: "Plan-and-Execute 的精髓在于计划不是一成不变的。当执行中发现新信息时，应该回溯更新之前步骤。这体现了 Agent 的灵活性——计划是路线图不是铁轨。"
  },
  {
    id: "t18-q06",
    topicId: 18,
    type: "single",
    difficulty: 4,
    question: "Tree-of-Thought（ToT）相比 CoT 的核心区别是？",
    options: [
      "ToT 总是更快",
      "ToT 在每一步探索多条推理路径并用评估函数选择最佳路径，支持回溯",
      "ToT 不需要 LLM",
      "ToT 只适合数学题"
    ],
    answer: 1,
    tags: ["ToT"],
    explanation: "ToT 将推理建模为树搜索：每步生成多个候选项 → 评估每个候选的质量 → 扩展最佳分支或回溯。这模仿了人类的「如果这样会怎样」思维，适合需要探索多种可能性的任务。"
  },
  {
    id: "t18-q07",
    topicId: 18,
    type: "multi",
    difficulty: 4,
    question: "以下哪些是 Agent 在推理中需要「反思（Reflection）」的典型信号？",
    options: [
      "Tool 调用返回了错误或空结果",
      "LLM 生成的代码运行时抛异常",
      "当前推理路径已经走了 10 步还没接近目标",
      "LLM 成功完成了任务"
    ],
    answer: [0, 1, 2],
    tags: ["反思"],
    explanation: "反思（Reflection/Self-Correction）应在出现异常信号时触发：Tool 失败、代码出错、路径过长（可能走进了死胡同）。成功完成任务不需要反思。这是 Agent 自我纠错的关键能力。"
  },
  // ===== 坑点/反模式题 =====
  {
    id: "t18-q08",
    topicId: 18,
    type: "single",
    difficulty: 4,
    question: "一个 Agent 在 ReAct 循环中陷入了「搜索 → 结果不理想 → 换个词再搜 → 还是不理想 → 再搜」的无限循环。这暴露了什么设计缺陷？",
    options: [
      "搜索引擎不够好",
      "缺少最大步数限制和「搜索 N 次后强制切换策略」的元认知机制",
      "应该用 Bing 而不是 Google",
      "LLM 不够聪明"
    ],
    answer: 1,
    tags: ["反模式"],
    explanation: "ReAct 循环必须设置护栏：最大步数、Token 预算、重复检测（同一 Tool+参数调用超过 N 次强制终止或切换策略）。没有护栏的 Agent 可能陷入无限循环消耗大量资源。"
  },
  {
    id: "t18-q09",
    topicId: 18,
    type: "single",
    difficulty: 4,
    question: "一个团队用 CoT Prompt 处理简单的「是/否」判断问题（如「今天下雨吗？」），也要求模型输出完整的推理链。这种做法的问题是？",
    options: [
      "推理链太长用户不爱看",
      "对于简单判断，CoT 不仅浪费 Token/延迟，还可能引入过度分析导致误判",
      "CoT 不支持是/否问题",
      "需要更强的模型"
    ],
    answer: 1,
    tags: ["过度推理"],
    explanation: "不是所有问题都需要 CoT。简单事实判断用 CoT 反而有害（可能过度分析产生假关联）。应根据问题复杂度动态决定是否启用推理链——简单问题直接答，复杂问题用 CoT。"
  },
  {
    id: "t18-q10",
    topicId: 18,
    type: "multi",
    difficulty: 5,
    question: "以下哪些是 Agent 推理策略设计的常见反模式？",
    options: [
      "把所有推理步骤预先硬编码，Agent 只负责执行不能动态调整",
      "不加限制的递归分解（子目标无限拆分下去）",
      "Plan 阶段只包含宏观目标，Execute 阶段需要 LLM 自行脑补实现细节",
      "Reflection 阶段不验证工具返回结果的真实性，直接信任并继续"
    ],
    answer: [0, 1, 2, 3],
    tags: ["反模式"],
    explanation: "全是反模式：硬编码失去 Agent 灵活性；无限递归消耗资源；计划过粗导致执行偏差；盲目信任工具结果是幻觉传播的根源。好的推理策略在每一层都有验证和边界。"
  },
  // ===== 代码题 =====
  {
    id: "t18-q11",
    topicId: 18,
    type: "code",
    difficulty: 4,
    lang: "javascript",
    question: "实现子目标分解器。给定任务描述，用模板/规则将其分解为子目标列表。内置模板库：'写代码' → ['分析需求','设计方案','编码实现','测试验证']；'做研究' → ['收集资料','分析整理','形成结论','撰写报告']；通用默认 → ['理解任务','分步执行','检查结果']。",
    template: `// 子目标分解器（基于模板/规则）
function decomposeGoal(task) {
  // TODO: 根据 task 中的关键词匹配模板，返回子目标数组
}

// 测试
console.log(JSON.stringify(decomposeGoal('帮我写一个登录页面')));
console.log(JSON.stringify(decomposeGoal('研究一下量子计算的现状')));
console.log(JSON.stringify(decomposeGoal('把文件从A移到B')));`,
    expected: ["[\"分析需求\",\"设计方案\",\"编码实现\",\"测试验证\"]", "[\"收集资料\",\"分析整理\",\"形成结论\",\"撰写报告\"]", "[\"理解任务\",\"分步执行\",\"检查结果\"]"],
    explanation: "子目标分解是 Plan-and-Execute Agent 的核心步骤。基于关键词的模板匹配是最简单有效的方案：写/代码/开发 → 编码模板，研究/调查/分析 → 研究模板，其他 → 通用模板。生产环境可升级为 LLM 动态分解。"
  },
  {
    id: "t18-q12",
    topicId: 18,
    type: "code",
    difficulty: 5,
    lang: "javascript",
    question: "实现 ReAct 循环的步数限制 + 重复检测。给定 actionHistory（已执行的动作列表），新 action 在以下情况应被拦截：1) 总步数超过 maxSteps；2) 相同的 {tool, params} 已执行超过 maxRepeats 次。",
    template: `// ReAct 循环护栏：步数限制 + 重复检测
class ReActGuard {
  constructor(maxSteps, maxRepeats) {
    // TODO
  }

  // 检查是否可以执行此 action，返回 {allowed, reason}
  check(action) {
    // action: {tool, params}
    // TODO: 检查步数和重复
  }

  // 记录已执行的 action
  record(action) {
    // TODO
  }
}

// 测试
const guard = new ReActGuard(5, 2);
console.log(guard.check({tool:'search', params:'quantum'}).allowed);
guard.record({tool:'search', params:'quantum'});
console.log(guard.check({tool:'search', params:'quantum'}).allowed);
guard.record({tool:'search', params:'quantum'});

// 第三次相同调用应被拦截
const result = guard.check({tool:'search', params:'quantum'});
console.log(result.allowed, result.reason.includes('重复'));

// 填满步数限制
guard.record({tool:'calc', params:'1+1'});
guard.record({tool:'calc', params:'2+2'});
const stepLimit = guard.check({tool:'read', params:'file.txt'});
console.log(stepLimit.allowed, stepLimit.reason.includes('步数'));`,
    expected: ["true", "true", "false true", "false true"],
    explanation: "ReAct 护栏是生产 Agent 的必选项。步数限制防止无限循环（5-10 步是常见设置）。重复检测防止 Agent 在同一个无效策略上反复尝试——相同的 tool+params 执行 N 次说明策略失效，应强制切换或终止。"
  }
];
