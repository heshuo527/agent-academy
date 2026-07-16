import type { Question } from "@/types";

// 08 Agent Skill
export const T08: Question[] = [
  // ---- 概念级 ----
  {
    id: "t08-q01",
    topicId: 8,
    type: "single",
    difficulty: 2,
    question: "Agent 中 'Skill' 与 'Tool' 的核心区别是？",
    options: [
      "Skill 是一组能力与决策流程的封装，Tool 是单一原子操作",
      "Tool 是抽象概念，Skill 是具体实现",
      "两者完全等价，只是名称不同",
      "Skill 只能用 Python 实现"
    ],
    answer: 0,
    tags: ["Skill", "概念"],
    explanation: "Skill 将多个 Tool 调用与决策逻辑打包为一个可复用的能力单元（如'规划旅行'包含搜索、预订、日程编排等多个步骤）。Tool 是原子操作（如'搜索航班'）。Skill 封装了领域知识和工作流，Tool 封装了单一函数的接口。"
  },
  {
    id: "t08-q02",
    topicId: 8,
    type: "single",
    difficulty: 2,
    question: "Skill 注册时需要包含哪些关键元数据？",
    options: [
      "name、description、触发条件（何时使用）、依赖的 Tool 列表",
      "只需要 name",
      "name、作者头像、GitHub 链接",
      "随机种子和模型名称"
    ],
    answer: 0,
    tags: ["Skill", "元数据"],
    explanation: "Skill 的元数据是模型决策的依据：name 标识、description 帮助模型理解能力边界、触发条件定义适用场景、依赖声明确保前置 Tool 可用。这些元数据会注入到 prompt 中供模型选择。"
  },
  {
    id: "t08-q03",
    topicId: 8,
    type: "single",
    difficulty: 2,
    question: "OpenAI 和 Anthropic 提出的 Skills 概念的共同核心理念是？",
    options: [
      "将指令、资源和执行脚本打包为可声明、可版本化的可复用能力包",
      "完全替代模型 fine-tuning",
      "替换模型权重文件",
      "专门用于图像生成的插件系统"
    ],
    answer: 0,
    tags: ["Skill", "概念"],
    explanation: "Skills 是可声明、可分发的能力包，让模型在合适的场景自动发现并调用。它们不替代 fine-tuning 或模型权重，而是作为 prompt engineering 和工具链的工程化封装手段。"
  },
  // ---- 场景应用题 ----
  {
    id: "t08-q04",
    topicId: 8,
    type: "multi",
    difficulty: 3,
    question: "你要为 Agent 设计一个'代码审查' Skill。该 Skill 应该包含哪些组件？",
    options: [
      "Skill 描述：说明适用场景（PR review、安全检查）、依赖的 Tool（readFile、git diff）",
      "执行步骤：先 git diff 获取变更 → 逐文件读取 → 按审查清单检查 → 输出 Review 报告",
      "触发条件：用户提到'review'、'code review'、'PR'等关键词时自动激活",
      "把 Skill 的所有代码写死在 Agent 主循环中"
    ],
    answer: [0, 1, 2],
    tags: ["场景", "Skill设计"],
    explanation: "一个好的 Skill 包含：清晰的描述和依赖声明、结构化的执行步骤、触发条件。把代码写死进主循环则违背了 Skill 模块化、可插拔的设计初衷。Skill 应该可以独立开发、测试和部署。"
  },
  {
    id: "t08-q05",
    topicId: 8,
    type: "single",
    difficulty: 3,
    question: "Agent 同时注册了 3 个 Skill：'weather'、'stock'、'news'。用户说'今天适合出门吗？'。作为 Skill 路由策略，Agent 应该？",
    options: [
      "分析用户意图，匹配到最相关的 Skill（weather），调用天气 Skill 获取数据后综合判断",
      "同时调用全部 3 个 Skill 再让用户选择",
      "随机选一个 Skill 执行",
      "不调用任何 Skill，直接让 LLM 编造一个回答"
    ],
    answer: 0,
    tags: ["场景", "Skill路由"],
    explanation: "Skill 路由的核心是意图匹配：分析用户输入 → 匹配 Skill 的触发条件/描述 → 激活最相关的 Skill。同时全调浪费资源且返回大量无关信息；随机选择不可靠；不调用则浪费 Skill 能力。"
  },
  {
    id: "t08-q06",
    topicId: 8,
    type: "single",
    difficulty: 4,
    question: "你的'数据分析' Skill 在调用过程中，依赖的'数据库查询' Tool 返回了空结果集。Skill 的正确行为是？",
    options: [
      "将空结果作为正常情况返回给 LLM，附带说明'查询返回 0 条记录'",
      "抛出异常让 Agent 主循环处理",
      "编造一些假数据填充结果",
      "无限重试直到返回数据"
    ],
    answer: 0,
    tags: ["场景", "错误处理"],
    explanation: "空结果是正常的业务状态，不是异常。Skill 应将空结果与错误区分开：空结果应正常返回并附上下文（如'未找到匹配记录'），让 LLM 据此向用户传达。抛异常会让 Agent 误以为工具故障；编造数据是严重违规。"
  },
  {
    id: "t08-q07",
    topicId: 8,
    type: "multi",
    difficulty: 4,
    question: "在设计 Skill 的权限和安全模型时，以下哪些考虑是正确的？",
    options: [
      "每个 Skill 声明所需的权限（如文件读写、网络访问），Agent 主循环在激活 Skill 前检查授权",
      "Skill 之间应隔离，一个 Skill 的错误不应导致其他 Skill 崩溃",
      "Skill 调用审计日志记录每次激活的时间、参数、结果摘要",
      "所有 Skill 默认获得全部权限，出现问题再回收"
    ],
    answer: [0, 1, 2],
    tags: ["场景", "安全"],
    explanation: "最小权限原则是 Skill 安全的基础：声明权限、主循环检查、Skill 间隔离、审计日志。默认全部权限违背了安全设计原则，一个恶意或有 bug 的 Skill 就可能造成严重破坏。"
  },
  // ---- 坑点/反模式/最佳实践 ----
  {
    id: "t08-q08",
    topicId: 8,
    type: "multi",
    difficulty: 4,
    question: "以下哪些是 Skill 开发中的常见反模式？",
    options: [
      "Skill 的描述写得过于宽泛（如'处理任何事情'），导致被频繁错误激活",
      "一个 Skill 包含了太多不相关的功能，应拆分为多个专项 Skill",
      "Skill 内部硬编码了特定模型的行为，换模型后无法工作",
      "Skill 越多越好，应该把所有可能用到的 Skill 都注册给 Agent"
    ],
    answer: [0, 1, 2, 3],
    tags: ["反模式", "Skill"],
    explanation: "四个都是实际反模式：模糊描述导致路由错误、功能混杂降低可维护性、硬编码模型行为降低可移植性、Skill 过载增加上下文和决策成本。Skill 应保持专注、清晰、模型无关、按需注册。"
  },
  {
    id: "t08-q09",
    topicId: 8,
    type: "judge",
    difficulty: 1,
    question: "Skill 本质上是可被 LLM 在上下文中识别并触发的结构化能力封装。",
    answer: true,
    tags: ["概念", "Skill"],
    explanation: "Skill 通过描述和触发条件注入到 prompt 中，LLM 在运行时识别用户意图并决定是否激活。它是对 'prompt + 工具链 + 决策流程' 的工程化封装，使 Agent 能力模块化和可复用。"
  },
  {
    id: "t08-q10",
    topicId: 8,
    type: "single",
    difficulty: 4,
    question: "两个 Skill 的触发条件高度重叠（如都匹配到'分析数据'），会导致什么问题？最佳解决方案是？",
    options: [
      "模型可能选择错误的 Skill。应为每个 Skill 增加区分度高的描述，或者合并为复合 Skill 并在内部做子路由",
      "不会有问题，模型总能选对",
      "应该随机选一个执行",
      "两个都执行，取先返回的结果"
    ],
    answer: 0,
    tags: ["坑点", "路由冲突"],
    explanation: "Skill 触发条件重叠会导致模型选择困难。解决方案：1) 增加区分度的描述和正反例；2) 在 Skill 描述中明确适用边界；3) 如果功能确实高度相关，考虑合并为一个 Skill 并在内部做子路由分发。"
  },
  // ---- 代码题 ----
  {
    id: "t08-q11",
    topicId: 8,
    type: "code",
    difficulty: 5,
    lang: "javascript",
    question: "实现一个 Skill 注册与路由分发器。支持 registerSkill 注册 Skill（含 name、description、triggers 触发关键词数组、handler 执行函数），route 根据用户输入匹配最相关的 Skill 并调用。匹配规则：用户输入包含 triggers 中关键词数最多的 Skill；平局时选先注册的。无匹配时抛出 'No skill matched'。",
    template: `class SkillRouter {
  constructor() {
    this.skills = [];
  }

  // 注册技能
  registerSkill(name, description, triggers, handler) {
    // TODO
  }

  // 根据用户输入路由到最匹配的技能
  route(userInput) {
    // TODO: 匹配 triggers 关键词，选命中数最多的 skill
    // 无匹配时 throw new Error('No skill matched')
  }
}

const router = new SkillRouter();
router.registerSkill('weather', '查询天气', ['天气', '下雨', '温度'], () => '天气结果');
router.registerSkill('stock', '查询股票', ['股票', '涨跌', '大盘'], () => '股票结果');
router.registerSkill('travel', '规划旅行', ['旅行', '机票', '酒店', '天气'], () => '旅行结果');

// '今天天气怎么样' → 命中 weather(天气)
console.log(router.route('今天天气怎么样'));

// '我想查股票' → 命中 stock(股票)
console.log(router.route('我想查股票'));

// '去三亚旅行要带什么，天气如何' → 命中 travel(旅行,天气=2个) 而非 weather(天气=1个)
console.log(router.route('去三亚旅行要带什么，天气如何'));

try { router.route('今天几号'); } catch(e) { console.log(e.message); }`,
    expected: ["天气结果", "股票结果", "旅行结果", "No skill matched"],
    answer: `class SkillRouter {
  constructor() {
    this.skills = [];
  }

  registerSkill(name, description, triggers, handler) {
    this.skills.push({ name, description, triggers, handler });
  }

  route(userInput) {
    let best = null;
    let bestScore = 0;

    for (const skill of this.skills) {
      let score = 0;
      for (const trigger of skill.triggers) {
        if (userInput.includes(trigger)) {
          score++;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        best = skill;
      }
    }

    if (!best) throw new Error('No skill matched');
    return best.handler();
  }
}`,
    explanation: "SkillRouter 是 Agent Skill 系统的核心：registerSkill 注册带触发关键词的 Skill，route 根据输入计算匹配度（命中关键词数）选取最佳 Skill。关键词匹配是最简单实用的意图路由方式，工业级实现还会结合语义相似度、用户上下文等。先注册优先策略解决了平局时的确定性。"
  },
  {
    id: "t08-q12",
    topicId: 8,
    type: "judge",
    difficulty: 1,
    question: "Skill 的 handler 函数返回的结果不需要任何格式化，直接给 LLM 即可。",
    answer: false,
    tags: ["最佳实践"],
    explanation: "Skill handler 的返回结果应结构化（如 { success: true, data: ..., summary: ... }），包含结果数据和可读摘要。原始数据直接抛给 LLM 会增加 token 消耗和解析难度。好的 Skill 输出格式能让 LLM 更准确地理解和利用结果。"
  }
];
