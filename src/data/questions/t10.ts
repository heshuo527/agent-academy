import type { Question } from "@/types";

// 10 LangChain 框架
export const T10: Question[] = [
  // ---- 概念级 ----
  {
    id: "t10-q01",
    topicId: 10,
    type: "single",
    difficulty: 1,
    question: "LangChain 的核心抽象是？",
    options: [
      "Runnable / Chain / LCEL（LangChain Expression Language）",
      "Bean / Controller",
      "Servlet / Filter",
      "Middleware / Router"
    ],
    answer: 0,
    tags: ["LangChain", "概念"],
    explanation: "LangChain v0.1+ 的核心是 Runnable 接口 + LCEL。Runnable 统一了 Chain、Model、Retriever、Tool 等各种组件，LCEL 通过 pipe 操作符（|）提供了函数式组合能力。"
  },
  {
    id: "t10-q02",
    topicId: 10,
    type: "single",
    difficulty: 2,
    question: "LCEL 中 A | B 的语义是？",
    options: [
      "位或运算",
      "函数式组合：数据先经过 A 处理，输出作为 B 的输入",
      "A 和 B 并行执行",
      "A 或 B 任意一个成功即可"
    ],
    answer: 1,
    tags: ["LCEL", "概念"],
    explanation: "LCEL 的 pipe 操作符 (|) 实现了函数式 compose：chain = A | B 等价于 compose(B, A)，即输入先经 A 处理，A 的输出传给 B。这是 LangChain 构建 Chain 的核心语法。"
  },
  {
    id: "t10-q03",
    topicId: 10,
    type: "single",
    difficulty: 2,
    question: "LangChain 的 Memory 模块主要解决什么问题？",
    options: [
      "跨轮对话状态管理与上下文传递",
      "磁盘加密存储",
      "模型训练参数优化",
      "GPU 显存调度"
    ],
    answer: 0,
    tags: ["LangChain", "Memory"],
    explanation: "Memory 模块在 Chain 执行过程中管理对话历史：存储用户和 AI 的交互记录，在下次调用时将历史注入 prompt。它支持多种策略：滑动窗口、摘要压缩、向量检索等，解决 LLM 的无状态问题。"
  },
  // ---- 场景应用题 ----
  {
    id: "t10-q04",
    topicId: 10,
    type: "multi",
    difficulty: 3,
    question: "你的 Agent 使用 LangChain 构建，需要实现'用户提问 → 向量检索相关文档 → LLM 基于文档回答'的 RAG 流程。用 LCEL 表达这个 Chain，以下哪些组件是必需的？",
    options: [
      "Retriever：从向量库检索相关文档",
      "ChatModel：基于 prompt + 文档生成回答",
      "PromptTemplate：将用户问题和检索结果格式化为模型输入",
      "ORM：管理数据库迁移"
    ],
    answer: [0, 1, 2],
    tags: ["场景", "RAG"],
    explanation: "RAG 流程的 LCEL 表达：chain = {'context': retriever, 'question': RunnablePassthrough()} | prompt | model。Retriever 获取文档、PromptTemplate 格式化、Model 生成回答。ORM 不属于 LLM 应用层。"
  },
  {
    id: "t10-q05",
    topicId: 10,
    type: "single",
    difficulty: 3,
    question: "你使用 LangChain 的 AgentExecutor 构建了一个 Agent。在 Agent 开始执行任务后，你发现它卡住了——一直在反复调用同一个工具。LangChain 提供的解决方案是？",
    options: [
      "设置 max_iterations 和 early_stopping_method 参数",
      "换一个更大的模型",
      "减少注册的工具数量到 1 个",
      "把 Agent 改为直接调用 LLM"
    ],
    answer: 0,
    tags: ["场景", "循环控制"],
    explanation: "LangChain 的 AgentExecutor 提供了 max_iterations（最大迭代次数）和 early_stopping_method（超限后的行为：'force'强制返回最后结果，'generate'让模型生成最终答案）。这两个参数是防止无限循环的标准配置。"
  },
  {
    id: "t10-q06",
    topicId: 10,
    type: "single",
    difficulty: 4,
    question: "你的 LangChain Chain 需要根据用户输入的条件分支——如果问题涉及数据库则查询 DB、否则直接回答。最适合的 LangChain 组件是？",
    options: [
      "RunnableBranch：根据条件选择不同的 Runnable 执行路径",
      "直接把所有可能的路径串成一个长 Chain",
      "在 Tool 中手动判断",
      "用两个独立的 Agent 分别处理"
    ],
    answer: 0,
    tags: ["场景", "条件路由"],
    explanation: "RunnableBranch 是 LCEL 的条件路由组件：根据条件函数选择不同的 Runnable 执行路径。这比把所有路径串成长链更清晰、比手动判断更声明式、比双 Agent 更轻量。它天然支持 LCEL 的 pipe 语义。"
  },
  {
    id: "t10-q07",
    topicId: 10,
    type: "multi",
    difficulty: 4,
    question: "你用 LangChain 构建了一个多 Tool 的 Agent，但模型运行时偶尔会产生格式错误的 tool_call JSON。以下哪些 LangChain 机制可以帮助处理？",
    options: [
      "使用 OutputParserException 捕获解析错误，通过 handle_parsing_errors 参数配置回退策略",
      "自定义 OutputParser，在解析失败时返回修正后的结果或指示模型重试",
      "使用 with_retry() 方法让 Chain 在输出解析失败时自动重试",
      "关闭所有 Tool，让模型只输出文本"
    ],
    answer: [0, 1, 2],
    tags: ["场景", "容错"],
    explanation: "LangChain 提供了多层容错机制：handle_parsing_errors 控制 Agent 遇到解析错误时的行为；自定义 OutputParser 能做格式修正；with_retry 实现自动重试。关闭 Tool 会完全放弃 Agent 的能力，不是合理的容错方案。"
  },
  // ---- 坑点/反模式/最佳实践 ----
  {
    id: "t10-q08",
    topicId: 10,
    type: "multi",
    difficulty: 4,
    question: "以下哪些是使用 LangChain 时的常见反模式？",
    options: [
      "盲目使用 LangChain 的所有功能，但实际上只需要一个简单的 LLM 调用",
      "用 LangChain 包装一切，包括不需要抽象的简单逻辑",
      "不理解 LCEL 就使用 LangChain，导致 Chain 难以调试",
      "在项目中使用过多 LangChain 版本（如同时依赖 langchain 和 langchain-core 不同版本）"
    ],
    answer: [0, 1, 2, 3],
    tags: ["反模式", "LangChain"],
    explanation: "LangChain 的反模式核心是'过度使用'：简单场景不需要 Chain 抽象；理解 LCEL 才能有效调试；版本混用导致 API 不一致。LangChain 是工具而非银弹，选择合适的复杂度层级（直接 API 调用 < LCEL Chain < Agent）是架构师的能力。"
  },
  {
    id: "t10-q09",
    topicId: 10,
    type: "judge",
    difficulty: 1,
    question: "LangChain 必须配合 OpenAI 的模型才能使用。",
    answer: false,
    tags: ["概念", "生态"],
    explanation: "LangChain 是一个模型无关的框架，通过统一的 ChatModel 接口集成多家模型提供商：OpenAI、Anthropic（Claude）、Google（Gemini）、国内的通义千问/文心一言、以及 Ollama 等本地模型。你可以用任何支持的模型构建 Chain 和 Agent。"
  },
  {
    id: "t10-q10",
    topicId: 10,
    type: "single",
    difficulty: 4,
    question: "你的 LangChain Chain 在调试时发现中间步骤的输出不符合预期。最佳调试方法是？",
    options: [
      "使用 LCEL 的 .with_config({'callbacks': [...]}) 或全局设置 debug=True 查看每一步的输入输出",
      "在每个 Runnable 的 invoke 方法中加 print",
      "把 Chain 拆开逐个手动测试",
      "用 try-catch 包裹整个 Chain"
    ],
    answer: 0,
    tags: ["最佳实践", "调试"],
    explanation: "LangChain 的 callback 系统（如 ConsoleCallbackHandler）是官方推荐的调试方式：设置 langchain.debug = True 或使用 callbacks 参数可以在每一步自动打印输入输出，无需修改 Chain 代码。手动 print 会污染代码且难以管理。"
  },
  // ---- 代码题 ----
  {
    id: "t10-q11",
    topicId: 10,
    type: "code",
    difficulty: 5,
    lang: "javascript",
    question: "实现一个 LCEL 风格的 Runnable 链式组合器。Runnable 是一个有 invoke 方法的对象。实现 pipe 方法将两个 Runnable 串联，实现 RunnableSequence 支持链式调用。要求：1) baseRunnable.pipe(next) 返回新的 Runnable；2) 新 Runnable 的 invoke 先调 base 再调 next；3) RunnableSequence.from([...]) 从数组构建链。",
    template: `class Runnable {
  constructor(fn) {
    this._fn = fn;
  }

  invoke(input) {
    return this._fn(input);
  }

  pipe(next) {
    // TODO: 返回一个新的 Runnable，invoke 时先调 this 再调 next
  }
}

class RunnableSequence {
  static from(runnables) {
    // TODO: 返回一个 Runnable，按顺序执行所有 runnable
  }
}

// 测试
const addPrefix = new Runnable(x => 'prefix-' + x);
const addSuffix = new Runnable(x => x + '-suffix');
const toUpper = new Runnable(x => x.toUpperCase());

const chain1 = addPrefix.pipe(addSuffix);
console.log(chain1.invoke('hello'));

const chain2 = RunnableSequence.from([addPrefix, addSuffix, toUpper]);
console.log(chain2.invoke('hello'));

const chain3 = new Runnable(x => x * 2).pipe(new Runnable(x => x + 3));
console.log(chain3.invoke(5));
`,
    expected: ["prefix-hello-suffix", "PREFIX-HELLO-SUFFIX", "13"],
    answer: `class Runnable {
  constructor(fn) {
    this._fn = fn;
  }

  invoke(input) {
    return this._fn(input);
  }

  pipe(next) {
    const self = this;
    return new Runnable(function(input) {
      return next.invoke(self.invoke(input));
    });
  }
}

class RunnableSequence {
  static from(runnables) {
    return new Runnable(function(input) {
      let result = input;
      for (const r of runnables) {
        result = r.invoke(result);
      }
      return result;
    });
  }
}`,
    explanation: "这是 LangChain LCEL 的核心实现思想：pipe 返回闭包 Runnable，串联前一步的输出为后一步的输入（compose 语义）。RunnableSequence.from 将数组线性化为链。真正的 LCEL 还支持并行（RunnableParallel）、条件分支（RunnableBranch）等，但 pipe 是最基础的组合原语。理解这个模式就能理解 LangChain 的底层设计。"
  },
  {
    id: "t10-q12",
    topicId: 10,
    type: "judge",
    difficulty: 1,
    question: "LangChain 的 Runnable 接口统一了不同组件（Model、Chain、Retriever、Tool）的调用方式，都通过 invoke/stream/batch 方法执行。",
    answer: true,
    tags: ["LangChain", "Runnable"],
    explanation: "Runnable 接口是 LangChain 的统一抽象：所有组件实现相同的 invoke（单次调用）、stream（流式输出）、batch（批量调用）等方法。这使得不同的 Runnable 可以无缝 pipe 组合，而不需要关心它们的具体类型。"
  }
];
