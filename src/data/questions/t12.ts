import type { Question } from "@/types";

// 12 Prompt 上下文工程
export const T12: Question[] = [
  {
    id: "t12-q01",
    topicId: 12,
    type: "single",
    difficulty: 1,
    question: "Prompt Engineering 中 'few-shot' 的核心是？",
    options: [
      "只给指令不给示例",
      "给少量示例帮助模型理解任务格式",
      "让模型自己写示例",
      "使用更长的模型"
    ],
    answer: 1,
    tags: ["Prompt"],
    explanation: "few-shot 通过 2-5 个示例显著提升复杂任务的稳定性。"
  },
  {
    id: "t12-q02",
    topicId: 12,
    type: "single",
    difficulty: 2,
    question: "长上下文 LLM 中 'Lost in the Middle' 现象指？",
    options: [
      "中间信息容易被忽略，首尾信息更被关注",
      "模型卡死",
      "训练数据丢失",
      "前端样式丢失"
    ],
    answer: 0,
    tags: ["上下文"],
    explanation: "研究表明 U 形注意力分布：首尾 recall 高，中段最低，关键信息应放首尾。"
  },
  {
    id: "t12-q03",
    topicId: 12,
    type: "single",
    difficulty: 3,
    question: "上下文压缩 (Compaction) 的常见策略是？",
    options: [
      "删除全部历史",
      "由 LLM 把历史摘要成短文本 + 保留最近 N 轮原文",
      "随机丢弃",
      "无限追加"
    ],
    answer: 1,
    tags: ["上下文", "压缩"],
    explanation: "常用：历史摘要 + 最近 N 轮原文 + RAG 检索补充。"
  },
  {
    id: "t12-q04",
    topicId: 12,
    type: "multi",
    difficulty: 3,
    question: "良好的 System Prompt 应包含？",
    options: [
      "角色与目标",
      "输出格式与边界",
      "工具/限制说明",
      "随机 emoji 增加趣味"
    ],
    answer: [0, 1, 2],
    tags: ["System Prompt"],
    explanation: "Emoji 可加但非必要；约束/角色/格式是核心。"
  },
  {
    id: "t12-q05",
    topicId: 12,
    type: "judge",
    difficulty: 1,
    question: "Few-shot 示例越多样越好，几十个优于三五个。",
    answer: false,
    tags: ["Few-shot"],
    explanation: "过多示例挤占上下文且可能互相冲突；2-5 个高质量示例效果更好。"
  },
  {
    id: "t12-q06",
    topicId: 12,
    type: "code",
    difficulty: 2,
    lang: "javascript",
    question: "实现消息压缩器：保留最近 k 条 + 把更早的拼起来调用 summaryFn。",
    template: "function compact(messages, k, summaryFn){\n  // TODO: messages=[{role,content},...]\n}\nconst out = compact([{r:'u',c:'1'},{r:'u',c:'2'},{r:'u',c:'3'},{r:'u',c:'4'}], 2, xs=>xs.length);\nconsole.log(out.summary, JSON.stringify(out.tail));",
    expected: ["2", "[{\"r\":\"u\",\"c\":\"3\"},{\"r\":\"u\",\"c\":\"4\"}]"],
    explanation: "解法：tail=msgs.slice(-k); summary=summaryFn(msgs.slice(0,-k))。"
  }
];
