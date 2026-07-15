import type { Question } from "@/types";

// 03 Python 基础
export const T03: Question[] = [
  {
    id: "t03-q01",
    topicId: 3,
    type: "single",
    difficulty: 1,
    question: "Python 中 list 与 tuple 的核心区别是？",
    options: ["tuple 可变 list 不可变", "list 可变 tuple 不可变", "两者完全等价", "list 不能存放不同类型"],
    answer: 1,
    tags: ["数据结构"],
    explanation: "list 是可变序列，tuple 是不可变序列。tuple 可作 dict key，list 不行。"
  },
  {
    id: "t03-q02",
    topicId: 3,
    type: "single",
    difficulty: 2,
    question: "asyncio 中 await 一个 coroutine 的作用是？",
    options: ["并行执行", "挂起当前协程并交出控制权", "终止程序", "转换成线程"],
    answer: 1,
    tags: ["asyncio"],
    explanation: "await 挂起当前协程，让事件循环调度其他任务，等到 awaitable 完成后再恢复。"
  },
  {
    id: "t03-q03",
    topicId: 3,
    type: "single",
    difficulty: 2,
    question: "GIL 对多线程 Python 程序的主要影响是？",
    options: [
      "CPU 密集任务可真正并行",
      "同一时刻只有一个线程执行 Python 字节码，CPU 密集任务受限于单核",
      "完全不影响多线程",
      "导致内存泄漏"
    ],
    answer: 1,
    tags: ["GIL"],
    explanation: "GIL 保证解释器线程安全，但使得 CPU 密集的多线程无法利用多核，I/O 密集场景影响较小。"
  },
  {
    id: "t03-q04",
    topicId: 3,
    type: "multi",
    difficulty: 3,
    question: "下面哪些写法符合 Pythonic 风格？",
    options: [
      "用 enumerate 替代 range(len(x))",
      "用 dataclass 替代手动 __init__",
      "用 with 管理文件/锁等资源",
      "在循环里大量用 global 修改变量"
    ],
    answer: [0, 1, 2],
    tags: ["风格"],
    explanation: "PEP 8 推荐 enumerate、dataclass 与 with；滥用 global 违反封装原则。"
  },
  {
    id: "t03-q05",
    topicId: 3,
    type: "judge",
    difficulty: 1,
    question: "Python 中字典的 key 必须是不可变类型。",
    answer: true,
    tags: ["dict"],
    explanation: "dict 通过 hash 索引 key，因此 key 必须可哈希（不可变类型如 str/int/tuple）。"
  },
  {
    id: "t03-q06",
    topicId: 3,
    type: "code",
    difficulty: 2,
    lang: "python",
    question: "用一行代码实现：对列表 [1,2,3,4,5] 求所有偶数的平方和。",
    template: "# Python 代码题\n# 输入 lst = [1,2,3,4,5]\n# 用一行代码输出所有偶数的平方和\n",
    answer: "sum(x*x for x in [1,2,3,4,5] if x%2==0)",
    explanation: "解法：sum(x*x for x in lst if x%2==0)  考察生成器表达式与条件过滤。"
  }
];
