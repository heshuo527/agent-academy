import type { Question } from "@/types";

// 05 LLM 推理机制
export const T05: Question[] = [
  {
    id: "t05-q01",
    topicId: 5,
    type: "single",
    difficulty: 2,
    question: "Transformer 解码时，KV Cache 的主要作用是？",
    options: [
      "缓存模型参数",
      "避免重复计算历史 token 的 Key/Value，提升推理速度",
      "压缩词表",
      "持久化对话"
    ],
    answer: 1,
    tags: ["推理", "KV Cache"],
    explanation: "自回归生成时已计算过的 K/V 缓存起来，避免每步重算整段历史。"
  },
  {
    id: "t05-q02",
    topicId: 5,
    type: "single",
    difficulty: 2,
    question: "下面哪种采样策略温度 T=0 时退化为贪心？",
    options: ["top-p", "temperature", "top-k", "beam search"],
    answer: 1,
    tags: ["采样"],
    explanation: "temperature=0 时 softmax 输出退化为 argmax，等价贪心解码。"
  },
  {
    id: "t05-q03",
    topicId: 5,
    type: "single",
    difficulty: 3,
    question: "top-p（nucleus）采样的核心思想是？",
    options: [
      "只采样概率最高的 k 个 token",
      "从累计概率达到 p 的最小 token 集合中采样",
      "固定随机种子",
      "在所有 token 上均匀采样"
    ],
    answer: 1,
    tags: ["采样", "top-p"],
    explanation: "nucleus 选取累计概率 >= p 的最小候选集合，按概率重采样。"
  },
  {
    id: "t05-q04",
    topicId: 5,
    type: "multi",
    difficulty: 3,
    question: "影响 LLM 推理时延的因素包括？",
    options: [
      "prefill 长度与 decode 步数",
      "KV Cache 命中与显存带宽",
      "采样策略与 batch 大小",
      "模型的训练语料"
    ],
    answer: [0, 1, 2],
    tags: ["性能"],
    explanation: "时延由计算/IO 决定，与历史训练语料无关。"
  },
  {
    id: "t05-q05",
    topicId: 5,
    type: "judge",
    difficulty: 1,
    question: "temperature 越高，输出越发散与随机。",
    answer: true,
    tags: ["温度"],
    explanation: "T 拉大 logits 分布 → 概率更均匀 → 采样更随机；T→0 → 贪心。"
  },
  {
    id: "t05-q06",
    topicId: 5,
    type: "code",
    difficulty: 3,
    lang: "javascript",
    question: "实现 greedy decode：给定 logits 数组，输出最大值的索引。",
    template: "function greedy(logits){\n  // TODO\n}\nconsole.log(greedy([1.1, 3.2, 0.5, 2.4]));",
    expected: ["1"],
    explanation: "解法：return logits.indexOf(Math.max(...logits));  考察基础解码策略。"
  }
];
