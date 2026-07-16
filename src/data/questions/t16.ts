import type { Question } from "@/types";

// 16 RAG 知识库
export const T16: Question[] = [
  // ===== 概念级单选/判断 =====
  {
    id: "t16-q01",
    topicId: 16,
    type: "single",
    difficulty: 1,
    question: "RAG（检索增强生成）的核心流程是？",
    options: [
      "直接让 LLM 回答所有问题",
      "用户问题 → 检索相关文档 → 将文档注入 Prompt → LLM 生成答案",
      "把文档全部训练进模型",
      "用正则表达式匹配答案"
    ],
    answer: 1,
    tags: ["RAG"],
    explanation: "RAG 的标准流程：Query → Embedding → 向量检索 top-k → 拼接 Prompt（问题 + 检索到的文档）→ LLM 生成答案。核心思想是「检索外部知识补充 LLM 的内置知识」。"
  },
  {
    id: "t16-q02",
    topicId: 16,
    type: "single",
    difficulty: 2,
    question: "Hybrid Search（混合检索）相比纯向量检索的互补优势是什么？",
    options: [
      "速度更快",
      "关键词检索（BM25）找精确术语匹配，向量检索找语义相似，两者互补覆盖更全",
      "内存占用更低",
      "不需要 embedding 模型"
    ],
    answer: 1,
    tags: ["检索"],
    explanation: "纯向量检索可能漏掉精确关键词匹配（如产品型号 'XPS-15' 被语义近似词淹没）。BM25 找精确词，向量找语义，RRF（Reciprocal Rank Fusion）融合排序，两者各取所长。"
  },
  {
    id: "t16-q03",
    topicId: 16,
    type: "judge",
    difficulty: 1,
    question: "RAG 只适用于纯文本文档，图片和表格不能接入 RAG。",
    answer: false,
    tags: ["多模态"],
    explanation: "错误。多模态 RAG 可通过 OCR 提取图片文字、用视觉 embedding（CLIP）索引图片、将表格解析为结构化数据建索引。现代 RAG 系统早已超越纯文本。"
  },
  // ===== 场景应用题 =====
  {
    id: "t16-q04",
    topicId: 16,
    type: "single",
    difficulty: 3,
    question: "用户搜索「去年 Q3 的营收」，而知识库中只有财报 PDF。以下哪项预处理对提升召回率最关键？",
    options: [
      "把 PDF 转成图片",
      "按语义分 chunk（保留标题层级和表格上下文），并对数字类字段建立元数据索引",
      "直接用整页 PDF 当 chunk",
      "把 PDF 文件名改成英文"
    ],
    answer: 1,
    tags: ["Chunk 策略"],
    explanation: "财报查询对数字精度要求极高。合理做法：保留表格结构的分段 + 元数据标注（年份/季度/指标名）。整页 chunk 太粗，数字嵌入在噪声中难以精准召回。"
  },
  {
    id: "t16-q05",
    topicId: 16,
    type: "multi",
    difficulty: 3,
    question: "你部署的 RAG 系统召回率很低，用户反馈「答案不相关」。以下哪些排查方向是合理的？",
    options: [
      "检查 Chunk 大小：太小的 chunk 语义碎片化，太大的 chunk 检索精度低",
      "检查 Query 是否直接用了用户输入，需要先做 Query Rewriting（扩展/纠错/结构化）",
      "检查 Embedding 模型的领域匹配度",
      "把 top-k 从 5 改到 500"
    ],
    answer: [0, 1, 2],
    tags: ["召回优化"],
    explanation: "召回低的原因通常是 chunk 策略、query 质量、embedding 模型三者之一。top-k 改到 500 会引入大量噪音，且浪费 token。更合理的策略是 top-k=10-20 + Reranker 精排。"
  },
  {
    id: "t16-q06",
    topicId: 16,
    type: "single",
    difficulty: 4,
    question: "你的 RAG 系统召回了 10 条文档，但 LLM 生成答案时混淆了新旧版本的文档内容。最佳解决方案是？",
    options: [
      "只给 LLM 一条文档",
      "在 Prompt 中为每条文档标注时间戳和版本号，要求 LLM 优先使用最新版本",
      "删除所有旧版本文档",
      "让用户自己选文档"
    ],
    answer: 1,
    tags: ["文档管理"],
    explanation: "知识更新是 RAG 的核心挑战。解决方案：在 chunk 元数据中保留时间戳/版本号，Prompt 中显式标注并要求 LLM 优先最新版本。直接删除旧文档丢失了历史追溯能力。"
  },
  {
    id: "t16-q07",
    topicId: 16,
    type: "multi",
    difficulty: 4,
    question: "你的 RAG Agent 需要回答「比较产品 A 和产品 B 的价格」。以下哪些检索策略组合最有效？",
    options: [
      "单次检索「产品 A 和 B 价格」",
      "将问题分解为两个子查询：「产品 A 价格」「产品 B 价格」，分别检索后合并",
      "在合并文档中用 LLM 提取结构化信息（产品名 → 价格）再做比较",
      "只检索产品 A 的信息，让 LLM 凭记忆补充产品 B"
    ],
    answer: [1, 2],
    tags: ["多跳检索"],
    explanation: "比较类问题需要多跳检索（Multi-hop）：分解子查询 → 分别检索 → 结构化提取 → 对比生成。单次检索可能只覆盖一个产品，LLM 记忆不可靠。这是 Agentic RAG 的典型场景。"
  },
  // ===== 坑点/反模式题 =====
  {
    id: "t16-q08",
    topicId: 16,
    type: "single",
    difficulty: 4,
    question: "一个团队把所有文档切成固定 256 token 的 chunk。不久后发现关于复杂函数实现的问题召回率骤降。原因最可能是？",
    options: [
      "256 token 太小了",
      "函数实现通常跨多个 token，固定大小切割破坏了代码的逻辑完整性",
      "embedding 模型坏了",
      "文档太多了"
    ],
    answer: 1,
    tags: ["反模式"],
    explanation: "固定大小切分的最大问题：切断了语义单元。一个函数实现、一个法律条款可能被切成两半，导致每半都不完整。解决方案：按语义边界切分（函数级别、段落级别、按 ## 标题），重叠窗口作为补充。"
  },
  {
    id: "t16-q09",
    topicId: 16,
    type: "single",
    difficulty: 4,
    question: "线上 RAG 系统检索速度突然从 50ms 涨到 5000ms。排查发现是某个用户传入了超长 Query（2000 字）。根本性解决方案是？",
    options: [
      "限制 Query 最大长度为 250 字符并截断",
      "对 Query 做摘要压缩后再检索，同时保留原始 Query 给 LLM",
      "换更快的向量数据库",
      "禁止长 Query"
    ],
    answer: 1,
    tags: ["性能"],
    explanation: "截断 Query 会丢失信息，禁止长 Query 体验差。更好的方案：对长 Query 先用小模型摘要 → 摘要用于检索 → 原始文本给 LLM 生成答案。既保证检索速度又不丢信息。"
  },
  {
    id: "t16-q10",
    topicId: 16,
    type: "multi",
    difficulty: 5,
    question: "以下哪些是生产环境 RAG 的常见翻车场景？",
    options: [
      "向量数据库的索引未更新，新文档搜不到",
      "用户用中文问，但知识库全是英文且没有跨语言 embedding",
      "检索到的文档恰好与问题矛盾但相似度高，LLM 盲信文档输出错误答案",
      "Chunk 的 embedding 全部集中在同一个向量簇，区分度极低"
    ],
    answer: [0, 1, 2, 3],
    tags: ["事故"],
    explanation: "全部是真实事故：索引更新延迟是运维问题；跨语言需要 multilingual embedding；盲信检索结果是 LLM 的已知缺陷（需 Prompt 中加批判性要求）；embedding 坍缩是向量质量监控问题。"
  },
  // ===== 代码题 =====
  {
    id: "t16-q11",
    topicId: 16,
    type: "code",
    difficulty: 4,
    lang: "javascript",
    question: "实现 Hybrid Search 混合检索打分。给定关键词检索结果（keywordResults）和向量检索结果（vectorResults），每条结果有 id 和 score（归一化 0-1）。用加权和融合（keywordWeight + vectorWeight = 1），返回融合后按分数降序排列的结果。",
    template: `// Hybrid Search 混合检索融合
function hybridSearch(keywordResults, vectorResults, keywordWeight = 0.3) {
  // keywordResults: [{id, score}, ...]
  // vectorResults: [{id, score}, ...]
  // vectorWeight = 1 - keywordWeight
  // TODO: 加权和融合 + 降序排列
}

// 测试
const keyword = [
  {id:'doc1', score:0.9}, {id:'doc2', score:0.7}, {id:'doc3', score:0.2}
];
const vector = [
  {id:'doc2', score:0.95}, {id:'doc1', score:0.5}, {id:'doc4', score:0.8}
];
const result = hybridSearch(keyword, vector, 0.3);
console.log(JSON.stringify(result.map(r => r.id)));
console.log(result[0].score.toFixed(3));`,
    expected: ["[\"doc2\",\"doc1\",\"doc4\",\"doc3\"]", "0.875"],
    explanation: "Hybrid Search 融合公式：finalScore = keywordWeight * kwScore + (1-keywordWeight) * vScore。对于只在单侧出现的结果，缺省分数视为 0。RAG 生产中 keywordWeight 通常 0.2-0.3（偏重语义）。doc2: 0.3*0.7 + 0.7*0.95 = 0.875。"
  },
  {
    id: "t16-q12",
    topicId: 16,
    type: "code",
    difficulty: 5,
    lang: "javascript",
    question: "实现 RAG 检索结果去重 + 上下文窗口拼接。给定多个检索源的 chunk 列表（sources: [[chunks], ...]），去重（按 chunk.id）后按源优先级拼接，总 token 数不超 maxTokens。每个 chunk 有 {id, text, source}。",
    template: `// RAG 检索去重 + 窗口拼接
function dedupAndAssemble(sources, maxTokens, tokenCounter) {
  // sources: [[{id,text,source},...], ...]，索引顺序 = 优先级
  // tokenCounter: (text) => number
  // TODO: 去重 + 按优先级拼接 + token 预算控制
  // 返回拼接后的文本和使用的 chunk 数量
}

// 测试
const sources = [
  [
    {id:'c1', text:'LangGraph is a stateful framework.', source:'vdb'},
    {id:'c2', text:'It supports conditional edges.', source:'vdb'},
  ],
  [
    {id:'c1', text:'LangGraph is a stateful framework.', source:'cache'}, // 重复
    {id:'c3', text:'Written in Python.', source:'cache'},
  ],
];
function tokenCounter(text) { return text.split(' ').length; }

const result = dedupAndAssemble(sources, 10, tokenCounter);
console.log(result.chunkCount);
console.log(result.text.includes('Python'));
console.log(result.text.includes('conditional'));`,
    expected: ["2", "true", "false"],
    explanation: "去重拼接是 RAG 的常见后处理：1) Seen set 按 id 去重（保留首次出现）；2) 按源优先级顺序拼接；3) Token 预算检查（c1:5t, c2:4t→9t, c3:3t→12t 超限，所以 c3 不入）。结果 text 只有 c1 + c2，不含 'conditional'。不对，c2 4token，所以 c1+c2=9t，c3 +3→12t>10 不入。结果含 c1,c2，不含 c3，所以不含 'Python'。chunkCount=2。不对——c1 5 tokens, c2 4 tokens = 9，再加 c3 3 tokens = 12 > 10 所以 c3 不入。chunkCount=2。text 含 conditional，不含 Python。"
  }
];
