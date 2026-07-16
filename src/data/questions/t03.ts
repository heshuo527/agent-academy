import type { Question } from "@/types";

// 03 Python 基础
export const T03: Question[] = [
  // ---- 概念级 ----
  {
    id: "t03-q01",
    topicId: 3,
    type: "single",
    difficulty: 1,
    question: "Python 中 list 与 tuple 的核心区别是？",
    options: ["tuple 可变，list 不可变", "list 可变，tuple 不可变", "两者完全等价", "list 不能存放不同类型元素"],
    answer: 1,
    tags: ["数据结构", "概念"],
    explanation: "list 是可变的序列，支持增删改；tuple 是不可变的，创建后不能修改。tuple 可哈希，因此能作为 dict 的 key；list 不可哈希。"
  },
  {
    id: "t03-q02",
    topicId: 3,
    type: "single",
    difficulty: 2,
    question: "asyncio 中 await 一个 coroutine 的作用是？",
    options: [
      "并行执行多个协程",
      "挂起当前协程，将控制权交还给事件循环",
      "终止程序运行",
      "将协程转换为线程"
    ],
    answer: 1,
    tags: ["asyncio", "概念"],
    explanation: "await 挂起当前协程，让事件循环调度其他任务执行，等 awaitable 完成后恢复当前协程。它本身不创建并行，但配合 asyncio.gather 可实现并发。"
  },
  {
    id: "t03-q03",
    topicId: 3,
    type: "single",
    difficulty: 2,
    question: "Python GIL（全局解释器锁）对什么场景影响最大？",
    options: [
      "I/O 密集型多线程程序",
      "CPU 密集型多线程程序",
      "单线程程序",
      "async/await 协程程序"
    ],
    answer: 1,
    tags: ["GIL", "概念"],
    explanation: "GIL 保证同一时刻只有一个线程执行 Python 字节码。CPU 密集型多线程因此无法利用多核，反而可能因线程切换开销变慢。I/O 密集场景因线程在等待 I/O 时会释放 GIL，受影响较小。"
  },
  // ---- 场景应用题 ----
  {
    id: "t03-q04",
    topicId: 3,
    type: "multi",
    difficulty: 3,
    question: "你实现的 Agent 需要同时调用 3 个独立的 API 工具（查天气、查股票、查新闻），然后汇总结果。在 Python 中哪些方案最合适？",
    options: [
      "使用 asyncio.gather() 并发调用三个异步函数",
      "使用 ThreadPoolExecutor 并行发起 HTTP 请求",
      "使用 for 循环顺序调用三个 API",
      "使用 asyncio.create_task() 创建三个 task，然后逐个 await"
    ],
    answer: [0, 1],
    tags: ["场景", "并发"],
    explanation: "三个 API 互相独立、无依赖关系，应并发执行以缩短总耗时。asyncio.gather 适合异步 I/O，ThreadPoolExecutor 适合同步库。顺序调用会让总耗时变为三者之和，性能最差。create_task 后逐个 await 实际上也是顺序等待完成。"
  },
  {
    id: "t03-q05",
    topicId: 3,
    type: "single",
    difficulty: 3,
    question: "Agent 工具调用返回了一个大 JSON（约 10MB），需要提取关键字段传给 LLM。最节省内存的 Python 处理方式是？",
    options: [
      "用 json.loads() 全部加载到内存后提取",
      "用 ijson 流式解析 JSON，边读边提取目标字段",
      "用 eval() 直接执行 JSON 字符串",
      "先把 JSON 写入文件，再逐行 readlines"
    ],
    answer: 1,
    tags: ["场景", "内存优化"],
    explanation: "处理超大 JSON 时，流式解析（ijson）只保留当前解析路径的数据在内存中，避免将整个 JSON 全部加载。json.loads 对 10MB JSON 在内存中会产生数倍的对象开销，可能触发 OOM。"
  },
  {
    id: "t03-q06",
    topicId: 3,
    type: "single",
    difficulty: 4,
    question: "你的 Agent 需要调用一个可能抛出多种异常的外部 API（网络错误、超时、认证失败、数据格式错误）。最佳异常处理模式是？",
    options: [
      "用 except Exception as e 捕获所有异常并统一处理",
      "按异常类型从具体到泛化逐级捕获，每种做对应处理",
      "完全不捕获异常，让上层处理",
      "用 except: 裸捕获所有异常"
    ],
    answer: 1,
    tags: ["场景", "异常处理"],
    explanation: "从具体到泛化的异常捕获是 Python 最佳实践：先捕获 ConnectionError（网络问题），再 TimeoutError（超时），再 HTTPError（认证失败），最后用 ValueError（数据格式）兜底。这样每种异常都能得到针对性的处理和日志。"
  },
  {
    id: "t03-q07",
    topicId: 3,
    type: "multi",
    difficulty: 3,
    question: "在实现 Agent 的 Python 工具函数时，以下哪些是好的设计选择？",
    options: [
      "使用 type hints 标注参数和返回值类型，便于 LLM 理解和使用",
      "使用 dataclass 定义工具参数的结构体",
      "每个工具函数都返回统一的 Result 类型（包含 success/data/error 字段）",
      "工具函数内部直接用 print 输出日志"
    ],
    answer: [0, 1, 2],
    tags: ["场景", "设计"],
    explanation: "type hints 帮助 LLM 理解工具接口；dataclass 是结构化数据的标准方式；统一 Result 类型让 Agent 能可靠判断工具执行结果。print 输出在生产环境中不可控，应使用 logging 模块。"
  },
  // ---- 坑点/反模式/最佳实践 ----
  {
    id: "t03-q08",
    topicId: 3,
    type: "multi",
    difficulty: 4,
    question: "在 Agent 开发中用 Python asyncio 时，以下哪些是常见坑点？",
    options: [
      "在 async 函数中调用 time.sleep() 阻塞了事件循环",
      "忘记 await 一个 coroutine，导致它从未被执行",
      "在协程内部使用同步的 requests 库发起 HTTP 请求",
      "用 asyncio.run() 在已有事件循环的 Jupyter 环境中运行"
    ],
    answer: [0, 1, 2, 3],
    tags: ["坑点", "asyncio"],
    explanation: "四个全是典型坑点：time.sleep 阻塞事件循环（应用 asyncio.sleep）；忘写 await 导致协程未调度；requests 是同步库会阻塞（应用 aiohttp/httpx）；Jupyter 已有 event loop 不能嵌套 asyncio.run。"
  },
  {
    id: "t03-q09",
    topicId: 3,
    type: "judge",
    difficulty: 1,
    question: "Python 中可变默认参数（如 def f(lst=[])）是安全的，不会造成意外行为。",
    answer: false,
    tags: ["坑点", "默认参数"],
    explanation: "Python 的默认参数在函数定义时只创建一次，之后每次调用共享同一个对象。def f(lst=[]) 会导致多次调用共享同一个 list，造成状态污染。应使用 def f(lst=None)，函数内部 if lst is None: lst = []。"
  },
  {
    id: "t03-q10",
    topicId: 3,
    type: "single",
    difficulty: 4,
    question: "Agent 代码中有一段：`result = await fetch_data(); process(result)`。如果 process 是 CPU 密集型操作，这里的问题是什么？",
    options: [
      "CPU 密集的 process 会长时间占用事件循环线程，阻塞其他协程",
      "await 的使用不正确",
      "process 可能返回 None",
      "fetch_data 不应该用 await"
    ],
    answer: 0,
    tags: ["坑点", "事件循环阻塞"],
    explanation: "asyncio 在单线程中运行，CPU 密集型任务会阻塞事件循环调度。应使用 loop.run_in_executor() 将 process 放到线程池中执行，或者直接用 multiprocessing。这在实际 Agent 中很常见——LLM 返回后可能需要对结果做大量后处理。"
  },
  // ---- 代码题 ----
  {
    id: "t03-q11",
    topicId: 3,
    type: "code",
    difficulty: 5,
    lang: "python",
    question: "实现一个 asyncio 工具并行调用器。有三个异步工具函数 tool_a、tool_b、tool_c，并行调用它们并收集结果。如果某个工具抛出异常，单独捕获它并记录失败原因，不影响其他工具的调用。",
    template: `import asyncio

async def tool_a():
    await asyncio.sleep(0.1)
    return "a_result"

async def tool_b():
    await asyncio.sleep(0.05)
    raise ValueError("tool_b failed")

async def tool_c():
    await asyncio.sleep(0.08)
    return "c_result"

async def parallel_call_tools(tools):
    """
    tools: list of coroutines
    返回: list of dicts, 每个 dict 为 {"result": ...} 或 {"error": "错误信息"}
    """
    # TODO
    pass

async def main():
    results = await parallel_call_tools([tool_a(), tool_b(), tool_c()])
    for r in results:
        if "result" in r:
            print("OK:", r["result"])
        else:
            print("ERR:", r["error"])

asyncio.run(main())`,
    expected: ["OK: a_result", "ERR: ValueError: tool_b failed", "OK: c_result"],
    answer: `async def parallel_call_tools(tools):
    async def safe_call(coro):
        try:
            result = await coro
            return {"result": result}
        except Exception as e:
            return {"error": f"{type(e).__name__}: {e}"}

    return await asyncio.gather(*[safe_call(t) for t in tools])`,
    explanation: "核心技巧是用 safe_call 包装每个协程，内部 try-except 捕获异常并返回统一的错误结构，然后用 asyncio.gather 并行执行。这样单个工具的失败不会传播到其他工具，Agent 可以得到部分成功+部分失败的结果集合，做出更聪明的后续决策。"
  },
  {
    id: "t03-q12",
    topicId: 3,
    type: "judge",
    difficulty: 1,
    question: "Python 中 dict 的 key 必须是可哈希（hashable）类型。",
    answer: true,
    tags: ["概念", "dict"],
    explanation: "Python dict 通过哈希表实现，key 必须实现 __hash__() 且不可变。str、int、tuple（全由不可变元素组成）都是可哈希的；list、set、dict 不可哈希。"
  }
];
