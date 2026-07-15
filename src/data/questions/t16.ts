import type { Question } from "@/types";

// 16 RAG 知识库
export const T16: Question[] = [
  {
    id: "t16-q01", topicId: 16, type: "single", difficulty: 2,
    question: "RAG 中 Chunk 大小对效果的影响是？",
    options: ["越大越好", "越小越好", "过小丢失上下文，过大引入噪声，需根据任务调优", "对结果无影响"],
    answer: 2,
    tags: ["RAG", "Chunk"], explanation: "chunk 太小语义碎片化，太大引入无关噪声，需实验调优。"
  },
  {
    id: "t16-q02", topicId: 16, type: "single", difficulty: 2,
    question: "Hybrid Search（关键词 + 向量）相比纯向量检索的优势是？",
    options: ["速度更快", "兼顾精确关键词匹配与语义相似性", "内存占用更低", "无需 embedding 模型"],
    answer: 1,
    tags: ["检索"], explanation: "关键词检索（BM25）找精确术语，向量检索找语义相似，两者互补。"
  },
  {
    id: "t16-q03", topicId: 16, type: "single", difficulty: 3,
    question: "Reranker 在 RAG pipeline 中的作用是？",
    options: ["替代 Embedding 模型", "对初筛结果做精细重排提升 top-k 质量", "压缩向量维度", "存储原始文档"],
    answer: 1,
    tags: ["Reranker"], explanation: "两阶段：快速向量检索 → Cross-Encoder Reranker 精排。"
  },
  {
    id: "t16-q04", topicId: 16, type: "multi", difficulty: 3,
    question: "提升 RAG 召回率的常用手段有？",
    options: ["Query 改写 / HyDE", "使用 Parent Document Retriever", "元数据过滤", "增大 top-k"],
    answer: [0, 1, 2, 3],
    tags: ["召回"], explanation: "全部都是有效手段，过大 top-k 需配合 Reranker 过滤。"
  },
  {
    id: "t16-q05", topicId: 16, type: "judge", difficulty: 1,
    question: "RAG 只适用于文本数据。",
    answer: false,
    tags: ["多模态"], explanation: "PDF/图片/音视频可提取文字或 CLIP embedding 后接入 RAG。"
  },
  {
    id: "t16-q06", topicId: 16, type: "code", difficulty: 2, lang: "javascript",
    question: "实现 cosine 相似度：dot(a,b) / (norm(a)*norm(b))。",
    template: "function cosine(a,b){\n  // TODO\n}\nconsole.log(cosine([1,0],[0,1]).toFixed(4));\nconsole.log(cosine([1,1],[1,1]).toFixed(4));",
    expected: ["0.0000", "1.0000"],
    explanation: "解法：const dot=a.reduce((s,v,i)=>s+v*b[i],0)/(Math.hypot(...a)*Math.hypot(...b));"
  }
];
