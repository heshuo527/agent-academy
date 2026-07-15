import type { Question } from "@/types";

// 08 Agent Skill
export const T08: Question[] = [
  {
    id: "t08-q01",
    topicId: 8,
    type: "single",
    difficulty: 2,
    question: "Agent 中 'Skill' 与 'Tool' 的主要区别是？",
    options: [
      "Skill 是一组能力/流程的封装，Tool 是原子能力",
      "Tool 是抽象概念，Skill 是具体实现",
      "二者完全相同",
      "Skill 只能用 Python 实现"
    ],
    answer: 0,
    tags: ["Skill"],
    explanation: "Skill 通常把多个 Tool 与决策流程打包（如 '订机票'），Tool 是原子动作（如 '搜索航班'）。"
  },
  {
    id: "t08-q02",
    topicId: 8,
    type: "single",
    difficulty: 2,
    question: "OpenAI 提出的 Skills / Anthropic Skills 的核心理念是？",
    options: [
      "把指令/资源/脚本打包成可复用的能力包",
      "完全替代 fine-tuning",
      "替代模型权重",
      "只用于图像生成"
    ],
    answer: 0,
    tags: ["Skill"],
    explanation: "Skill 是可声明、可版本化的能力包，让模型在合适场景自动调用。"
  },
  {
    id: "t08-q03",
    topicId: 8,
    type: "single",
    difficulty: 3,
    question: "Skill 注册时的关键元数据是？",
    options: [
      "名称、描述、触发条件、依赖",
      "只有名称",
      "作者头像",
      "随机种子"
    ],
    answer: 0,
    tags: ["Skill", "元数据"],
    explanation: "模型基于描述与触发条件决定何时启用 Skill。"
  },
  {
    id: "t08-q04",
    topicId: 8,
    type: "multi",
    difficulty: 3,
    question: "良好的 Skill 设计原则包括？",
    options: [
      "描述简洁且含正反例",
      "幂等或显式标注副作用",
      "允许组合嵌套复用",
      "Skill 数量越多越好"
    ],
    answer: [0, 1, 2],
    tags: ["设计"],
    explanation: "Skill 不是越多越好，过多会互相干扰并撑爆上下文。"
  },
  {
    id: "t08-q05",
    topicId: 8,
    type: "judge",
    difficulty: 1,
    question: "Skill 本质上也是一种可被 LLM 调用的结构化能力。",
    answer: true,
    tags: ["概念"],
    explanation: "Skill 由模型在上下文中识别并触发，本质是结构化能力的封装。"
  },
  {
    id: "t08-q06",
    topicId: 8,
    type: "code",
    difficulty: 2,
    lang: "javascript",
    question: "实现 Skill 注册表：register / list / findByKeyword。",
    template: "const skills = [];\nfunction regSkill(name, desc, fn){ /* TODO */ }\nfunction findSkill(kw){ /* TODO */ }\nregSkill('weather','查天气',()=>'sunny');\nconsole.log(findSkill('天气')[0].name);",
    expected: ["weather"],
    explanation: "解法：skills.push({name,desc,fn}); findSkill(kw) -> skills.filter(s => s.desc.includes(kw));"
  }
];
