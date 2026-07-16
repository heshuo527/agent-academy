import type { Question } from "@/types";

// 05 LLM 推理机制
export const T05: Question[] = [
  // ---- 概念级 ----
  {
    id: "t05-q01",
    topicId: 5,
    type: "single",
    difficulty: 2,
    question: "Transformer 自回归解码中，KV Cache 的主要目的是？",
    options: [
      "缓存模型权重参数",
      "避免重复计算历史 token 的 Key/Value 矩阵，减少计算量",
      "压缩输出 token 的词表大小",
      "持久化存储对话历史到磁盘"
    ],
    answer: 1,
    tags: ["推理", "KV Cache"],
    explanation: "自回归生成时，每生成一个 token 都需要对所有历史 token 做 attention 计算。KV Cache 将已计算的 K、V 矩阵缓存，新 token 只需计算增量部分，大幅降低推理时延和计算量。"
  },
  {
    id: "t05-q02",
    topicId: 5,
    type: "single",
    difficulty: 2,
    question: "当 temperature 参数设为 0 时，采样策略退化为？",
    options: ["top-p sampling", "greedy decoding（贪心解码）", "beam search", "random sampling"],
    answer: 1,
    tags: ["采样", "temperature"],
    explanation: "temperature=0 时，softmax 输出的概率分布退化为 one-hot 分布（最大值概率为 1，其余为 0），等价于每步选择概率最高的 token，即贪心解码。"
  },
  {
    id: "t05-q03",
    topicId: 5,
    type: "single",
    difficulty: 2,
    question: "top-p（nucleus）采样的工作原理是？",
    options: [
      "只从概率最高的 k 个 token 中采样",
      "从累计概率达到阈值 p 的最小 token 集合中按原概率分布采样",
      "固定随机种子以确保输出一致",
      "在所有 token 上均匀随机采样"
    ],
    answer: 1,
    tags: ["采样", "top-p"],
    explanation: "nucleus sampling 将候选 token 按概率降序排列，选取累计概率 >= p 的最小子集，然后在该子集中按原概率分布重归一化后采样。相比 top-k 固定数量，top-p 能根据分布的尖锐程度自适应调整候选集大小。"
  },
  // ---- 场景应用题 ----
  {
    id: "t05-q04",
    topicId: 5,
    type: "multi",
    difficulty: 3,
    question: "你的 Agent 需要在'创意写作'和'数学计算'两个场景间切换。采样参数应如何调整？",
    options: [
      "创意写作时提高 temperature（如 0.8-1.2）以增加多样性",
      "数学计算时降低 temperature（如 0-0.3）以获得确定性的结果",
      "两个场景用相同的 temperature 以保证一致性",
      "创意写作时 top-p 设为极低值（如 0.1）来限制候选"
    ],
    answer: [0, 1],
    tags: ["场景", "采样策略"],
    explanation: "不同任务需要不同的采样策略：创意任务需要高温度和较大的 top-p 来增加多样性和创造性；确定性任务（数学、代码）需要低温度来减少随机性。Agent 应根据任务类型动态调整采样参数。"
  },
  {
    id: "t05-q05",
    topicId: 5,
    type: "single",
    difficulty: 3,
    question: "Agent 调用 LLM 时，某次请求的 prompt 有 8000 token，生成了 2000 token 的回复。prefill 阶段和 decode 阶段的计算量分别集中在？",
    options: [
      "prefill 阶段计算 8000 token 的 KV，decode 阶段每个新 token 计算一次增量 attention",
      "两者计算量完全相同",
      "prefill 阶段只计算模型参数，decode 阶段只计算 token 数",
      "prefill 阶段计算 2000 token，decode 阶段计算 8000 token"
    ],
    answer: 0,
    tags: ["场景", "推理性能"],
    explanation: "prefill 阶段一次性处理整个 prompt（8000 token），计算量由 prompt 长度决定；decode 阶段逐 token 生成，每步只需做增量 attention 计算（复杂度 O(1) 而非 O(n)）。这也是 Agent 场景下 prompt 长度比生成长度对时延影响更大的原因。"
  },
  {
    id: "t05-q06",
    topicId: 5,
    type: "single",
    difficulty: 4,
    question: "你的 Agent 在循环中多次调用 LLM，每次 prompt 都追加了历史对话。第 10 轮时发现响应变慢很多。根因最可能是？",
    options: [
      "每次请求都需要重新计算历史 token 的 KV Cache，且 prompt 越来越长",
      "LLM 服务端做了限流",
      "Agent 的工具调用次数太多",
      "网络带宽不够"
    ],
    answer: 0,
    tags: ["场景", "性能下降"],
    explanation: "每次请求的 prompt 包含完整历史，prefill 阶段的计算量线性增长。第 10 轮时 prompt 可能已是初始的 5-10 倍。解决方案包括：对话摘要压缩、滑动窗口截断历史、使用支持连续对话的 API（自动复用 KV Cache）。"
  },
  {
    id: "t05-q07",
    topicId: 5,
    type: "multi",
    difficulty: 4,
    question: "在 Agent 中为 LLM 设置 stop 序列时，以下哪些场景需要特殊处理？",
    options: [
      "stop 序列恰好出现在工具返回的自然语言内容中，导致提前截断",
      "模型在生成代码块时，代码内的 stop 序列不应触发停止",
      "多轮工具调用时，需要在每轮的工具调用结束后设置不同的 stop 序列",
      "stop 序列在 token 边界内被 split 成两个 token 时可能无法匹配"
    ],
    answer: [0, 1, 3],
    tags: ["场景", "stop序列"],
    explanation: "stop 序列的三个典型问题：1) 内容中出现导致误触发；2) 代码块内的特殊标记需要上下文感知；3) tokenization 边界可能导致跨 token 的 stop 序列无法匹配。应做后处理验证或使用 API 层提供的 stop 而非自行实现。"
  },
  // ---- 坑点/反模式/最佳实践 ----
  {
    id: "t05-q08",
    topicId: 5,
    type: "multi",
    difficulty: 4,
    question: "以下哪些是 LLM 推理阶段使用 sampling 参数的常见反模式？",
    options: [
      "同时设置 temperature=0 和 top_p=0.5，导致参数冲突",
      "对所有 Agent 任务使用相同的采样参数，不考虑任务性质",
      "把 temperature 设为 2.0 以上，导致输出几乎随机不可控",
      "在需要精确 JSON 输出的场景使用高 temperature"
    ],
    answer: [0, 1, 2, 3],
    tags: ["反模式", "采样"],
    explanation: "四项全是常见错误：temperature=0 已是贪心，再设 top_p 无意义；不同任务需要不同参数；temperature>2 使分布趋于均匀，输出质量严重下降；JSON 输出等结构生成需要确定性，低 temperature 是必要的。"
  },
  {
    id: "t05-q09",
    topicId: 5,
    type: "judge",
    difficulty: 1,
    question: "temperature 越高，模型输出越随机和多样化。",
    answer: true,
    tags: ["概念", "temperature"],
    explanation: "temperature 参数放大或缩小 logits 的差异。T>1 让概率分布更均匀，低概率 token 被选中的机会增大，输出更随机；T<1 让高概率 token 更突出，输出更确定。"
  },
  {
    id: "t05-q10",
    topicId: 5,
    type: "single",
    difficulty: 4,
    question: "你的 Agent 需要从 LLM 获取结构化的 JSON 输出。以下哪种方法最可靠？",
    options: [
      "使用模型的 JSON mode / structured outputs 功能，强制输出符合 JSON Schema",
      "在 prompt 中说'请返回 JSON 格式'然后手动解析",
      "把 temperature 设为 0 就能保证返回有效 JSON",
      "用正则表达式从模型输出中提取 JSON"
    ],
    answer: 0,
    tags: ["最佳实践", "结构化输出"],
    explanation: "仅靠 prompt 指令和 temperature 无法保证 JSON 格式正确性。JSON mode / structured outputs 会在采样阶段限制 token 选择，从机制上保证输出是合法 JSON。正则提取是脆弱的兜底方案，应作为辅助而非主要手段。"
  },
  // ---- 代码题 ----
  {
    id: "t05-q11",
    topicId: 5,
    type: "code",
    difficulty: 5,
    lang: "javascript",
    question: "实现一个 temperature 采样函数。输入 logits 数组和 temperature 参数，返回采样后的 token 索引。要求：1) temperature=0 时退化为贪心（取最大值索引）；2) temperature>0 时先除以 temperature 做 softmax，再按概率随机采样。",
    template: `function softmax(logits) {
  const max = Math.max(...logits);
  const exps = logits.map(x => Math.exp(x - max));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map(e => e / sum);
}

function sample(logits, temperature = 1.0) {
  // TODO: 实现 temperature 采样
  // temperature=0 → 贪心（argmax）
  // temperature>0 → softmax(logits / temperature) 后按概率采样
}

// 测试
// 用固定种子模拟（实际随机；这里验证逻辑不崩溃）
const logits = [1.0, 3.0, 0.5, 2.0];
console.log(sample(logits, 0));    // 应输出 1（最大值索引，贪心）
// temperature>0 时输出在 0-3 之间，多次调用结果可能不同`,
    expected: ["1"],
    answer: `function sample(logits, temperature = 1.0) {
  if (temperature === 0) {
    return logits.indexOf(Math.max(...logits));
  }
  const scaled = logits.map(l => l / temperature);
  const probs = softmax(scaled);
  const rand = Math.random();
  let cumulative = 0;
  for (let i = 0; i < probs.length; i++) {
    cumulative += probs[i];
    if (rand < cumulative) return i;
  }
  return probs.length - 1;
}`,
    explanation: "temperature 采样的两个关键步骤：1) 将 logits 除以 temperature（temperature<1 放大差异，>1 缩小差异）；2) softmax 得到概率分布后按概率随机采样。temperature=0 直接退化为贪心。这是 LLM 推理中最核心的采样逻辑，Agent 需要在不同任务中动态调整此参数。"
  },
  {
    id: "t05-q12",
    topicId: 5,
    type: "judge",
    difficulty: 2,
    question: "在 LLM 推理中，prefill 阶段的耗时主要由输出 token 数量决定。",
    answer: false,
    tags: ["推理", "性能"],
    explanation: "prefill 阶段处理输入 prompt，计算量由输入 token 数量决定。decode 阶段每步生成一个 token，耗时由输出 token 数量决定。Agent 中 prompt 通常包含历史对话和工具结果，prefill 往往比 decode 更耗时。"
  }
];
