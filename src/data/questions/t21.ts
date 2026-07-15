import type { Question } from "@/types";

// 21 向量数据库
export const T21: Question[] = [
  {
    id: "t21-q01", topicId: 21, type: "single", difficulty: 2,
    question: "ANN（Approximate Nearest Neighbor）索引的核心目标是？",
    options: ["100% 精确找到最近邻", "在可接受精度损失下大幅加速高维向量检索", "压缩向量存储体积", "替代关系数据库"],
    answer: 1,
    tags: ["向量", "ANN"], explanation: "高维空间精确最近邻复杂度为 O(N)，ANN 通过近似换取 O(log N) 或更快。"
  },
  {
    id: "t21-q02", topicId: 21, type: "single", difficulty: 2,
    question: "HNSW 与 IVF-PQ 的主要区别是？",
    options: ["HNSW 是图索引，IVF-PQ 是倒排+量化索引", "两者完全相同", "HNSW 只能处理小数据", "IVF-PQ 不需要内存"],
    answer: 0,
    tags: ["索引"], explanation: "HNSW 靠跳表式 NSW 图；IVF-PQ 靠聚类中心+Product Quantization 压缩。"
  },
  {
    id: "t21-q03", topicId: 21, type: "single", difficulty: 3,
    question: "向量数据库中 Metadata Filtering 的作用是？",
    options: ["改变 embedding 值", "在向量相似性搜索前/后按标量字段过滤", "压缩向量", "增加维度"],
    answer: 1,
    tags: ["过滤"], explanation: "元数据过滤（时间范围/类别等）可大幅提升精准召回率。"
  },
  {
    id: "t21-q04", topicId: 21, type: "multi", difficulty: 3,
    question: "常见的向量数据库有？",
    options: ["Pinecone / Milvus / Qdrant / Chroma / Weaviate", "MySQL / PostgreSQL", "Redis (通过插件)", "MongoDB"],
    answer: [0, 2, 3],
    tags: ["生态"], explanation: "MySQL 无原生向量支持；专用向量库在 ANN 性能上有优势。"
  },
  {
    id: "t21-q05", topicId: 21, type: "judge", difficulty: 1,
    question: "向量数据库的召回率永远是 100%。",
    answer: false,
    tags: ["ANN"], explanation: "ANN 是近似最近邻，召回率与速度存在 trade-off。"
  },
  {
    id: "t21-q06", topicId: 21, type: "code", difficulty: 2, lang: "javascript",
    question: "实现欧氏距离：l2([1,3],[4,0]) → sqrt((1-4)^2+(3-0)^2) = 5。",
    template: "function l2(a,b){\n  // TODO\n}\nconsole.log(l2([1,3],[4,0]));",
    expected: ["5"],
    explanation: "解法：Math.sqrt(a.reduce((s,v,i)=>s+(v-b[i])**2,0));"
  }
];
