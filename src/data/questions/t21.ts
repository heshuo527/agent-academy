import type { Question } from "@/types";

// 21 向量数据库
export const T21: Question[] = [
  {
    id: "t21-q01", topicId: 21, type: "single", difficulty: 2,
    question: "向量数据库与传统关键词搜索的本质区别是？",
    options: ["向量数据库基于语义相似度匹配，关键词搜索基于精确词匹配", "向量数据库更快", "向量数据库存储更少", "两者完全相同"],
    answer: 0,
    tags: ["向量", "对比"],
    explanation: "向量数据库将文本映射到高维语义空间，通过向量距离衡量语义相似性，能召回近义但不含关键词的文档。关键词搜索依赖倒排索引的精确匹配，无法理解语义变换。"
  },
  {
    id: "t21-q02", topicId: 21, type: "single", difficulty: 2,
    question: "在 RAG 系统中，向量数据库的 chunk size（分块大小）选择过小时会导致什么问题？",
    options: ["嵌入速度更快", "语义信息碎片化，上下文中断，检索到不完整片段", "存储成本降低", "精确率提升"],
    answer: 1,
    tags: ["RAG", "chunk"],
    explanation: "Chunk 过小会把完整语义拆碎，导致 embedding 无法表征完整语义，检索到的片段缺少上下文。过大则噪声多、精度下降。通常 256-1024 tokens 是常用区间。"
  },
  {
    id: "t21-q03", topicId: 21, type: "single", difficulty: 3,
    question: "Milvus / Qdrant 等向量数据库中的 Collection 概念对应什么？",
    options: ["关系数据库中的表，存储同类向量的集合", "单一索引", "缓存层", "一个 API 请求"],
    answer: 0,
    tags: ["概念"],
    explanation: "Collection 是向量数据库中的逻辑存储单元，类似于关系数据库的表。同一 Collection 内的向量通常由同一 embedding 模型生成，维度和度量方式一致。"
  },
  {
    id: "t21-q04", topicId: 21, type: "multi", difficulty: 3,
    question: "下面哪些是向量相似度的度量方式？",
    options: ["余弦相似度（Cosine Similarity）", "欧氏距离（Euclidean Distance）", "内积（Dot Product）", "编辑距离（Edit Distance）"],
    answer: [0, 1, 2],
    tags: ["相似度"],
    explanation: "编辑距离是字符串级别的度量，不适用于向量空间。余弦相似度关注方向夹角、欧氏距离关注绝对距离、内积在归一化后等价于余弦相似度，三者都是向量检索的核心度量。"
  },
  {
    id: "t21-q05", topicId: 21, type: "judge", difficulty: 1,
    question: "ANN（近似最近邻）索引可以保证 100% 召回率。",
    answer: false,
    tags: ["ANN"],
    explanation: "ANN 以精度换速度，理论上不可能同时做到 100% 召回率和 O(log N) 的检索速度。实际应用中，召回率 95%-99% 已足够且远快于暴力搜索。"
  },
  {
    id: "t21-q06", topicId: 21, type: "single", difficulty: 4,
    question: "Agent 应用中，用户在查询向量数据库时附带 filter: {userId: 'u123'} 的主要目的是什么？",
    options: ["改变 embedding 值", "做租户隔离，只检索该用户拥有的文档", "加速向量计算", "压缩存储空间"],
    answer: 1,
    tags: ["场景", "多租户"],
    explanation: "在多租户 Agent 系统中，向量检索必须结合元数据过滤做租户隔离。如果不过滤 userId，可能把其他用户的私密文档检索出来返回，造成严重的数据泄露。"
  },
  {
    id: "t21-q07", topicId: 21, type: "single", difficulty: 3,
    question: "当 embedding 模型从 text-embedding-ada-002 切换到 text-embedding-3-large 时，已有向量数据库应该怎么处理？",
    options: ["直接查询，旧向量仍可用", "必须全量重新生成所有 embedding 并重建索引", "只重建索引", "不需要特别处理"],
    answer: 1,
    tags: ["场景", "迁移"],
    explanation: "不同 embedding 模型产生的向量维度和语义空间不同，不能混用。模型切换后旧向量与新查询不在同一空间，必须重新 embedding 全部数据并重建索引。"
  },
  {
    id: "t21-q08", topicId: 21, type: "single", difficulty: 4,
    question: "某 Agent 需要支持「找出与本文档语义相似、但发布时间在 2024 年后的文档」，最有效的实现方式是？",
    options: ["只用向量检索然后应用端过滤", "向量检索 + pre-filtering：先按时间过滤再计算向量相似度", "全文搜索", "随机采样"],
    answer: 1,
    tags: ["场景", "过滤"],
    explanation: "Pre-filtering 先用标量索引缩小候选集，再做向量检索，避免了向量检索后大量无效结果的传输与过滤开销。多数向量库（Qdrant、Milvus）原生支持这种混合查询。"
  },
  {
    id: "t21-q09", topicId: 21, type: "multi", difficulty: 4,
    question: "以下哪些是向量检索调优中常见的坑？",
    options: ["忽略了 embedding 模型的最大输入长度，导致长文本被截断", "不对向量做归一化就直接用内积做相似度度量", "元数据过滤写在应用层面非数据库层面，网络传输量暴增", "索引参数 nprobe/ef 设得越高越好，无副作用"],
    answer: [0, 1, 2],
    tags: ["坑点"],
    explanation: "nprobe/ef 过高会显著增加检索延迟，需要在召回率与延迟之间权衡。截断长文本丢失关键信息、未归一化的内积不能等价余弦相似度、应用层过滤浪费带宽，都是生产环境常见翻车点。"
  },
  {
    id: "t21-q10", topicId: 21, type: "judge", difficulty: 2,
    question: "向量数据库可以完全替代关系数据库存储所有业务数据。",
    answer: false,
    tags: ["反模式"],
    explanation: "向量数据库专为语义检索设计，不支持事务、关联查询、聚合分析等关系型操作。正确架构是关系数据库存储业务数据，向量数据库作为检索加速层，两者配合使用。"
  },
  {
    id: "t21-q11", topicId: 21, type: "code", difficulty: 4, lang: "javascript",
    question: "实现余弦相似度 top-k 检索器：给定 query 向量和 documents 数组（每条含 id、embedding、text），返回相似度最高的 k 条。要求封装成 TopKRetriever 类，支持 addDocuments 和 search 方法。",
    template: `class TopKRetriever {
  constructor() { this.docs = []; }
  addDocuments(docs) {
    // TODO: 将文档数组加入 this.docs
  }
  // 计算余弦相似度
  cosineSim(a, b) {
    // TODO: 返回两个向量的余弦相似度值
  }
  // 返回 top-k 结果，每条结果包含 id, text, score
  search(queryVec, k) {
    // TODO: 遍历所有文档，计算余弦相似度，返回分数最高的 k 条
  }
}

// 测试用例
const retriever = new TopKRetriever();
retriever.addDocuments([
  { id: 'd1', embedding: [1, 0, 0], text: '猫是哺乳动物' },
  { id: 'd2', embedding: [0, 1, 0], text: '狗喜欢散步' },
  { id: 'd3', embedding: [0.8, 0.2, 0], text: '小猫很可爱' },
]);
const results = retriever.search([1, 0, 0], 2);
// 输出分数最高的 2 条：d1 和 d3
console.log(results.length);
console.log(results[0].id);
console.log(results[0].score > results[1].score);`,
    expected: ["2", "d1", "true"],
    explanation: "余弦相似度公式：cos = (A·B) / (|A| * |B|)。核心实现：dotProduct = a.reduce((s, v, i) => s + v * b[i], 0); normA = Math.sqrt(a.reduce((s, v) => s + v * v, 0)); 相似度 = dotProduct / (normA * normB)。search 中计算所有文档的相似度后按 score 降序排序取前 k 个。"
  }
];
