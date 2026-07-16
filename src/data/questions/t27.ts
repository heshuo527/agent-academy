import type { Question } from "@/types";

// 27 代码 Agent
export const T27: Question[] = [
  {
    id: "t27-q01", topicId: 27, type: "single", difficulty: 2,
    question: "Code Agent 与传统代码补全工具（如 Copilot 补全）的核心区别是什么？",
    options: ["完全相同", "Code Agent 能自主规划多步骤任务（读文件→写代码→跑测试→修bug→提交），形成闭环", "Code Agent 速度更慢", "Code Agent 只能写前端"],
    answer: 1,
    tags: ["Code Agent", "概念"],
    explanation: "传统补全是单次预测下一段代码。Code Agent 是自主 Agent，能理解 Issue→搜索代码库→生成 patch→执行测试→根据报错修改→循环直到通过，实现端到端的代码任务闭环。"
  },
  {
    id: "t27-q02", topicId: 27, type: "single", difficulty: 2,
    question: "SWE-Bench 评测 Code Agent 的具体方式是什么？",
    options: ["人工评审代码风格", "从真实 GitHub 仓库的 Issue 出发，让 Agent 生成 patch，在 Docker 中运行测试验证是否修好", "比拼代码生成速度", "统计代码行数"],
    answer: 1,
    tags: ["评测", "概念"],
    explanation: "SWE-Bench 从 12 个流行 Python 仓库中收集真实的 Issue 和对应的 PR fix。Agent 看到 Issue 描述后在隔离的 Docker 环境中生成 patch，通过运行仓库原有的单元测试来判断是否真正解决了问题。"
  },
  {
    id: "t27-q03", topicId: 27, type: "single", difficulty: 3,
    question: "Code Agent 执行用户生成的代码时，沙箱隔离的首选方案是？",
    options: ["直接在当前进程执行", "Docker 容器或 WebAssembly 沙箱，限制网络/文件系统/系统调用", "不做隔离", "用 try-catch 包裹"],
    answer: 1,
    tags: ["沙箱", "概念"],
    explanation: "用户生成的代码可能包含 rm -rf /、fork bomb、反弹 shell 等恶意操作。Docker 容器配合 seccomp/AppArmor 配置、WASM 沙箱等方案能有效限制代码执行的影响范围。try-catch 只能捕获 JS 异常，无法防御系统级攻击。"
  },
  {
    id: "t27-q04", topicId: 27, type: "judge", difficulty: 1,
    question: "Code Agent 生成代码后可以不经过测试就直接提交到代码库。",
    answer: false,
    tags: ["Code Agent"],
    explanation: "Code Agent 生成的代码可能包含幻觉 API、逻辑漏洞或不兼容的语法。必须通过单元测试、Lint 检查等验证后才能合并。SWE-Bench 的评分也基于测试通过率，而非代码生成即得分。"
  },
  {
    id: "t27-q05", topicId: 27, type: "single", difficulty: 3,
    question: "某 Code Agent 需要修改一个大型项目的代码，但上下文窗口放不下整个代码库。最有效的策略是？",
    options: ["压缩代码", "使用代码检索（如 embedding + 向量搜索相关文件）+ 文件树感知的上下文选择", "随机选取文件", "只读前 100 行"],
    answer: 1,
    tags: ["场景", "上下文"],
    explanation: "Code Agent 面对大型代码库时不可能全量加载。常见的策略是：1) 通过文件树让 Agent 理解项目结构 2) 用向量检索找到与 Issue 最相关的代码文件 3) 只将关键文件的代码注入上下文。这正是 SWE-Agent 和 OpenHands 等框架的核心架构。"
  },
  {
    id: "t27-q06", topicId: 27, type: "single", difficulty: 4,
    question: "Code Agent 在修复一个 bug 时，先删除了整个函数然后重写。这个做法的问题是什么？",
    options: ["无问题", "可能引入了新的 bug（原本正常工作的边界处理被遗漏），且 diff 过大不利于 code review", "性能更好", "代码更简洁"],
    answer: 1,
    tags: ["场景", "反模式"],
    explanation: "最小化变更原则在 Code Agent 中同样重要。直接重写整个函数的风险远大于只修改出错的那几行。Agent 应被引导为生成最小 diff，这既利于人类 code review，也降低了引入新 bug 的概率。"
  },
  {
    id: "t27-q07", topicId: 27, type: "multi", difficulty: 3,
    question: "Code Agent 的自我纠错循环通常包含哪些步骤？",
    options: ["读取 Lint/编译错误输出", "根据报错信息定位到具体文件和行号", "生成修复 patch 并重新运行测试", "如果同一错误重试 3 次仍失败则放弃并报告给用户"],
    answer: [0, 1, 2, 3],
    tags: ["场景", "纠错"],
    explanation: "完整的自我纠错闭环：1) 执行代码并捕获错误 2) 解析错误信息的文件/行号/类型 3) 只修改相关代码（不重写整个文件）4) 重新测试 5) 设置最大重试次数防止死循环。这是 Code Agent 超越简单代码生成的核心能力。"
  },
  {
    id: "t27-q08", topicId: 27, type: "multi", difficulty: 4,
    question: "Code Agent 开发和评测中的常见坑有哪些？",
    options: ["用训练集（SWE-Bench 已知数据）的仓库测试导致数据泄露", "Docker 沙箱配置错误导致 Agent 实际拥有 host 文件系统访问权限", "忽略了编程语言的版本差异导致生成的代码语法不兼容", "评测时只看 pass@1 而不看多次采样的 pass@k，低估了 Agent 的实际能力"],
    answer: [0, 1, 2, 3],
    tags: ["坑点"],
    explanation: "四个全是真实坑点：数据泄露会导致过拟合评测结果虚高；沙箱配置错误是最危险的安全事故；Python 3.8 vs 3.12 的类型注解语法差异常被忽略；pass@1 是单次生成的能力，pass@k 反映多次尝试后的上限，两者含义不同。"
  },
  {
    id: "t27-q09", topicId: 27, type: "judge", difficulty: 2,
    question: "Code Agent 应该能处理所有编程语言，不需要针对不同语言做特殊适配。",
    answer: false,
    tags: ["反模式"],
    explanation: "不同编程语言的工具链、包管理器、测试框架完全不同的。Code Agent 需要感知当前项目的语言和工具配置，才能正确执行 Lint（ESLint vs ruff）、运行测试（jest vs pytest）、管理依赖（npm vs pip）。"
  },
  {
    id: "t27-q10", topicId: 27, type: "single", difficulty: 4,
    question: "让 Code Agent 阅读 git diff 而不是完整文件内容的优势是什么？",
    options: ["节省 Token（只传输变更部分），且让 Agent 关注点上变更而非整个文件", "无优势", "更慢", "更复杂"],
    answer: 0,
    tags: ["最佳实践"],
    explanation: "对于修复型任务，给 Agent 看 git diff（变更的上下文几行）比传完整文件效率高得多。既能大幅减少 Token 消耗（尤其在大型文件中只改几行时），也让 Agent 精确定位变更区域而不被无关代码干扰。"
  },
  {
    id: "t27-q11", topicId: 27, type: "code", difficulty: 4, lang: "javascript",
    question: "实现 AST diff 生成器：封装 AstDiffer 类，比较两个简化 AST（JSON 对象）的差异，返回新增、删除、修改的节点路径列表。",
    template: `class AstDiffer {
  // 比较两个 AST 节点，返回差异列表
  // 每个差异：{ type: 'added'|'removed'|'modified', path: string, oldValue?, newValue? }
  diff(oldAst, newAst, path = '') {
    const changes = [];

    // TODO: 处理类型不同的情况
    // TODO: 处理基本类型（string/number/boolean/null）
    // TODO: 处理数组（比较长度，递归比较元素）
    // TODO: 处理对象（比较 key 集合，递归比较值）

    return changes;
  }

  // 格式化输出：将差异列表转为可读的字符串数组
  format(changes) {
    // TODO: 格式化每条 change 为可读字符串
    // 如 '+ /body/0/type: Identifier'
  }
}

// 测试用例
const oldAst = {
  type: 'Program',
  body: [
    { type: 'VariableDeclaration', name: 'x', value: 1 },
    { type: 'ExpressionStatement', expr: 'console.log(x)' }
  ]
};
const newAst = {
  type: 'Program',
  body: [
    { type: 'VariableDeclaration', name: 'x', value: 2 },  // 值变了
    { type: 'ExpressionStatement', expr: 'console.log(x)' },
    { type: 'ReturnStatement', value: 'x' }                // 新增
  ]
};

const differ = new AstDiffer();
const changes = differ.diff(oldAst, newAst);
// 应该有 2 个变更：1 个修改 + 1 个新增
console.log(changes.length === 2);
console.log(changes.some(c => c.type === 'modified'));
console.log(changes.some(c => c.type === 'added'));`,
    expected: ["true", "true", "true"],
    explanation: "核心实现：diff(old, new, path) 递归比较两个节点。1) 类型不同 → { type: 'modified', path } 2) 基本类型 → 值不同则 modified 3) 数组 → 遍历 minLength，递归 diff；多余的元素标记 added/removed 4) 对象 → 合并 keys，递归 diff 每个 key。Path 格式：/body/0/value 表示 body 数组第 0 个元素的 value 属性。生产环境的 AST diff 通常基于具体的 AST 标准（如 ESTree、Babel AST），但核心递归比较逻辑相同。"
  }
];
