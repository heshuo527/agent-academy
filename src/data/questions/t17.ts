import type { Question } from "@/types";

// 17 记忆系统
export const T17: Question[] = [
  // ===== 概念级单选/判断 =====
  {
    id: "t17-q01",
    topicId: 17,
    type: "single",
    difficulty: 1,
    question: "Agent 中「短期记忆」通常指什么？",
    options: [
      "写入向量数据库的持久化知识",
      "当前上下文窗口中的对话历史和临时推理结果",
      "Redis 中的缓存数据",
      "模型训练时的权重"
    ],
    answer: 1,
    tags: ["短期记忆"],
    explanation: "短期记忆 = 当前上下文窗口中的内容：最近 N 轮对话、Tool 调用结果、中间推理步骤。窗口关闭或会话结束即消失。它是 Agent 最活跃但最易失的记忆层。"
  },
  {
    id: "t17-q02",
    topicId: 17,
    type: "single",
    difficulty: 2,
    question: "Agent 的「长期记忆」存入向量数据库后，检索的核心方式是？",
    options: [
      "按时间倒序全量读取",
      "将用户问题转为 embedding，通过向量相似度搜索最相关的记忆",
      "精确 ID 匹配",
      "随机抽样"
    ],
    answer: 1,
    tags: ["长期记忆"],
    explanation: "长期记忆以 embedding 形式存储，检索基于语义相似度。用户问题的 embedding 与记忆库中 embedding 做余弦相似度或欧氏距离比较，返回 top-k 最相关的记忆注入上下文。"
  },
  {
    id: "t17-q03",
    topicId: 17,
    type: "judge",
    difficulty: 1,
    question: "Agent 的记忆系统越完整越好，应该把用户的每一句话都保存下来。",
    answer: false,
    tags: ["记忆"],
    explanation: "过多记忆引入噪声 + 浪费 Token + 增加检索延迟。高效记忆系统的核心是「选择性保留」：只记高价值信息（用户偏好、关键事实、重要结论），定期清理冗余和过时记忆。"
  },
  // ===== 场景应用题 =====
  {
    id: "t17-q04",
    topicId: 17,
    type: "multi",
    difficulty: 3,
    question: "你正在设计一个个人助理 Agent 的记忆系统。以下哪些记忆类型应该分层管理？",
    options: [
      "用户偏好（语言、时区、通知设置）→ 语义记忆层",
      "Agent 与用户最近 5 轮对话 → 短期记忆层（上下文窗口）",
      "用户上周提到的旅行计划 → 情景记忆层（向量数据库）",
      "每次 LLM 推理的中间 token → 长期记忆层"
    ],
    answer: [0, 1, 2],
    tags: ["记忆分层"],
    explanation: "记忆系统应该按时效性和访问模式分层：短期（上下文窗口，秒级访问）→ 情景（近几周事件，向量检索）→ 语义（长期偏好，结构化存储）。LLM 的中间 token 是临时计算产物而非记忆。"
  },
  {
    id: "t17-q05",
    topicId: 17,
    type: "single",
    difficulty: 3,
    question: "Agent 的上下文窗口即将耗尽（接近 token 限制），但还有重要信息需要保留。最佳的「记忆压缩」策略是？",
    options: [
      "删除所有历史从零开始",
      "用 LLM 将历史摘要为 2-3 句 + 保留最近 3 轮原文 + 关键实体列表",
      "随机删除一半消息",
      "把历史消息截断到 100 字符"
    ],
    answer: 1,
    tags: ["记忆压缩"],
    explanation: "分层压缩是最佳实践：摘要保留会话脉络，最近原文保留细节精度，关键实体列表（人名/数字/决定）保留事实锚点。三层互补，信息损失可控。"
  },
  {
    id: "t17-q06",
    topicId: 17,
    type: "single",
    difficulty: 4,
    question: "用户说「和上次一样」，Agent 需要理解「上次」指的是什么。这需要哪种记忆检索能力？",
    options: [
      "在长期记忆中检索最近一次同类型交互的上下文",
      "把所有历史对话都翻出来让 LLM 自己找",
      "让用户解释「上次」是什么意思",
      "忽略这个请求"
    ],
    answer: 0,
    tags: ["情景记忆"],
    explanation: "「和上次一样」是情景记忆检索的典型场景：需要按「时间近度 + 语义相似度」找到上次同类型操作的上下文（如上次订餐的餐厅、上次设置的闹钟时间）。这要求记忆库同时索引时间和语义。"
  },
  {
    id: "t17-q07",
    topicId: 17,
    type: "multi",
    difficulty: 4,
    question: "设计记忆系统的「遗忘」机制时，以下哪些策略是合理的？",
    options: [
      "TTL（Time To Live）：超过 N 天未被访问的记忆自动淘汰",
      "重要性衰减：每次访问后权重衰减（或基于修正的 Ebbinghaus 遗忘曲线）",
      "容量淘汰：记忆总量超过阈值时按 LRU 或重要性排序淘汰",
      "用户手动标记「忘记这个」"
    ],
    answer: [0, 1, 2, 3],
    tags: ["遗忘机制"],
    explanation: "全部是合理策略。TTL 清理过期数据，衰减模拟人类遗忘规律，容量淘汰保证性能，用户主动遗忘是隐私合规要求（GDPR 被遗忘权）。好的记忆系统「记」和「忘」同样重要。"
  },
  // ===== 坑点/反模式题 =====
  {
    id: "t17-q08",
    topicId: 17,
    type: "single",
    difficulty: 4,
    question: "一个 Agent 把每次 LLM 推理的完整 output（包括 Token-by-token 流式输出）都存入了长期记忆库。这会导致什么严重问题？",
    options: [
      "磁盘很快装满，检索结果被海量低信息密度的推理过程淹没",
      "Agent 推理速度变快",
      "LLM 会更聪明",
      "前端渲染更快"
    ],
    answer: 0,
    tags: ["反模式"],
    explanation: "Token 级推理输出信息密度极低，存储它会导致：存储成本爆炸、检索信号被噪音淹没、记忆压缩变得困难。应该只存储推理的最终结论和关键中间假设，而非逐 token 输出。"
  },
  {
    id: "t17-q09",
    topicId: 17,
    type: "single",
    difficulty: 4,
    question: "团队用同一个向量数据库实例同时存记忆 embedding 和业务数据 embedding，无分区隔离。检索「用户偏好」时混入了「产品文档」内容。根本原因是？",
    options: [
      "向量数据库性能不够",
      "缺少命名空间/Collection 隔离：不同语义空间的 embedding 不应混在同一索引",
      "embedding 模型选错了",
      "需要更大的 top-k"
    ],
    answer: 1,
    tags: ["隔离"],
    explanation: "不同语义空间的向量混杂会导致检索精度严重下降。解决方案：按语义空间分 Collection 或加 metadata filter（memory_type = 'preference'），确保检索时只在相关子空间搜索。"
  },
  {
    id: "t17-q10",
    topicId: 17,
    type: "multi",
    difficulty: 5,
    question: "以下哪些关于 Agent 记忆的说法是正确的（不是误区）？",
    options: [
      "记忆不是越多越好：信息密度比总量更重要",
      "记忆压缩是有损的：关键信息可能被摘要过程丢失，需要验证机制",
      "不同用户间的记忆必须严格隔离，否则有严重隐私风险",
      "把整个对话历史存数据库就是完整的记忆系统"
    ],
    answer: [0, 1, 2],
    tags: ["最佳实践"],
    explanation: "前三条正确。第四条是典型误区：存储 ≠ 记忆系统。真正的记忆系统需要：结构化存储 + 语义检索 + 时效管理 + 压缩/遗忘 + 上下文注入的完整链路。"
  },
  // ===== 代码题 =====
  {
    id: "t17-q11",
    topicId: 17,
    type: "code",
    difficulty: 4,
    lang: "javascript",
    question: "实现 LRU + TTL 的记忆缓存。get(key) 时如果 key 不存在或已过期（超过 ttlMs）返回 null。set(key, value) 时如果容量满，淘汰最近最少使用且未过期的条目；如果全部过期，全部清空。",
    template: `// LRU + TTL 记忆缓存
class MemoryCache {
  constructor(capacity, ttlMs) {
    // TODO: 初始化
  }

  get(key) {
    // TODO: 返回 value 或 null（不存在/过期）
  }

  set(key, value) {
    // TODO: 写入，容量满时淘汰
  }

  size() {
    // TODO: 返回当前有效条目数
  }
}

// 测试
const cache = new MemoryCache(2, 1000);
cache.set('a', 1);
cache.set('b', 2);
console.log(cache.get('a')); // 1
cache.set('c', 3); // 淘汰 b（a 刚被访问）
console.log(cache.get('b')); // null
console.log(cache.get('c')); // 3

// TTL 测试
const cache2 = new MemoryCache(3, 50);
cache2.set('x', 10);
setTimeout(() => {
  console.log(cache2.get('x')); // null (expired)
  console.log(cache2.size());   // 0
}, 100);`,
    expected: ["1", "null", "3", "null", "0"],
    explanation: "LRU + TTL 是记忆缓存的最常用组合。核心：Map 保证插入顺序（LRU），get 时先检查 TTL，过期则删；set 时先清理过期 → 若满则删最旧的 → 插入。实际项目中 expiresAt 存 Date.now() + ttlMs 避免频繁 Date 比较。"
  },
  {
    id: "t17-q12",
    topicId: 17,
    type: "code",
    difficulty: 5,
    lang: "javascript",
    question: "实现记忆去重合并器。当新记忆与已有记忆语义高度重叠（通过简单的关键词 Jaccard 相似度判断），合并而非新增。合并时保留最新的 timestamp 和更完整的 content。",
    template: `// 记忆去重合并器
function mergeMemory(existing, newMemory, threshold = 0.5) {
  // existing: [{id, content, timestamp}, ...]
  // newMemory: {content, timestamp}
  // 用 Jaccard 相似度（基于 word set）判断是否与某条重复
  // 若相似度 >= threshold，合并（保留更完整的 content 和更新的 timestamp）
  // 返回 {merged: true|false, result: 合并后的列表}
}

// 测试
function jaccard(a, b) {
  const setA = new Set(a.toLowerCase().split(/\\s+/));
  const setB = new Set(b.toLowerCase().split(/\\s+/));
  const intersection = new Set([...setA].filter(x => setB.has(x)));
  const union = new Set([...setA, ...setB]);
  return intersection.size / union.size;
}

const existing = [
  {id:'m1', content:'User prefers dark mode', timestamp:1000},
  {id:'m2', content:'User lives in Beijing', timestamp:2000},
];
const newMem = {content:'User prefers dark mode for all apps', timestamp:3000};

// 由于手动实现 Jaccard 太复杂，这里直接给结果：Jaccard('User prefers dark mode', 'User prefers dark mode for all apps') ≈ 4/6 ≈ 0.67
// > 0.5，触发合并
const result = mergeMemory(existing, newMem, 0.5, jaccard);
console.log(result.merged);
console.log(result.result[0].content);
console.log(result.result[0].timestamp);`,
    expected: ["true", "User prefers dark mode for all apps", "3000"],
    explanation: "记忆去重是防止记忆膨胀的关键机制。简单的 Jaccard 相似度（word set 的交集/并集）即可检测高度重叠的记忆。合并策略：保留更长的 content + 更新的 timestamp。生产环境中可升级为 embedding 相似度检测。"
  }
];
