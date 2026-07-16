import type { Question } from "@/types";

// 29 浏览器 Agent
export const T29: Question[] = [
  {
    id: "t29-q01", topicId: 29, type: "single", difficulty: 2,
    question: "Browser Agent 操作网页的核心底层协议是什么？",
    options: ["HTTP", "CDP（Chrome DevTools Protocol）", "WebSocket", "TCP"],
    answer: 1,
    tags: ["Browser Agent", "概念"],
    explanation: "CDP 是 Chrome/Edge 等浏览器暴露的底层调试协议，允许外部程序通过 WebSocket 连接控制浏览器的所有行为：导航、DOM 操作、网络拦截、截图、性能分析等。Playwright 和 Puppeteer 都是对 CDP 的高层封装。"
  },
  {
    id: "t29-q02", topicId: 29, type: "single", difficulty: 2,
    question: "Browser Agent 中检测页面加载完成的最可靠方式是什么？",
    options: ["固定等待 3 秒", "监听 domcontentloaded + networkidle 事件的组合", "检查页面 title", "随机等待"],
    answer: 1,
    tags: ["页面加载", "概念"],
    explanation: "固定等待不稳定（慢网络可能未加载完，快网络浪费时间）。domcontentloaded 保证 DOM 解析完（但异步内容可能还在加载），networkidle 等网络请求基本停止。两者组合是最可靠的方式。"
  },
  {
    id: "t29-q03", topicId: 29, type: "single", difficulty: 3,
    question: "Browser Agent 中，当目标网站有反爬机制（动态渲染、验证码、反自动化检测）时，最有效的策略是？",
    options: ["放弃该网站", "利用 LLM 的视觉理解能力直接「看」页面截图而非解析 HTML 结构，结合语义理解绕过动态 class/id", "暴力刷新", "改 IP"],
    answer: 1,
    tags: ["反爬", "概念"],
    explanation: "现代 Browser Agent 的趋势是视觉优先：用 Playwright 截图 → VLM 理解页面布局和内容 → 基于视觉坐标点击，而不是依赖 DOM 选择器（class/id 会变）。这种策略天然免疫反爬的动态 class/ID 混淆。"
  },
  {
    id: "t29-q04", topicId: 29, type: "judge", difficulty: 1,
    question: "Browser Agent 可以完全替代人类进行所有网页操作，包括处理验证码。",
    answer: false,
    tags: ["Browser Agent"],
    explanation: "Browser Agent 在简单表单填写、数据抓取、页面截图等场景能力强，但面对验证码（CAPTCHA）、滑块验证、复杂交互（拖拽排序、画布操作）等场景仍需人工介入或专门的绕过服务。验证码的设计初衷就是区分人类和机器。"
  },
  {
    id: "t29-q05", topicId: 29, type: "single", difficulty: 3,
    question: "某 Browser Agent 需要从电商网站抓取商品列表，但网站用了无限滚动加载。Agent 应该怎么处理？",
    options: ["只抓第一屏", "循环执行 scrollTo + waitForNewContent 直到没有新商品加载，期间设置最大滚动次数防止死循环", "随机滚动", "放弃抓取"],
    answer: 1,
    tags: ["场景", "无限滚动"],
    explanation: "无限滚动页面的内容通过 JS 动态加载。Agent 需要模拟用户滚动行为：滚动到底部 → 等待新内容出现 → 记录已抓取数量 → 若连续 N 次无新内容或达到最大滚动次数则停止。这个循环逻辑需要明确的终止条件防止死循环。"
  },
  {
    id: "t29-q06", topicId: 29, type: "single", difficulty: 4,
    question: "Browser Agent 在填写表单时，一个 input 的 DOM 选择器从 '#email-input' 变为了 '#:r1:'。这个变化最可能的原因是？",
    options: ["网站改版", "前端框架（React/Vue）使用了运行时生成的动态 ID，导致 CSS 选择器不稳定", "浏览器 bug", "CDN 问题"],
    answer: 1,
    tags: ["场景", "选择器"],
    explanation: "React/Vue/Svelte 等框架在 SSR 或运行时可能生成哈希/递增 ID，导致 DOM 选择器在不同构建或刷新后变化。Browser Agent 应优先使用稳定的选择器策略：语义角色（aria-label、placeholder text）、文本内容、或视觉定位（通过 VLM 截图识别位置坐标点击）。"
  },
  {
    id: "t29-q07", topicId: 29, type: "multi", difficulty: 3,
    question: "Browser Agent 需要采取哪些安全措施？",
    options: ["限制可导航的域名白名单，防止被诱导访问钓鱼或恶意网站", "在隔离的沙箱环境（Docker + 无头浏览器）中运行", "禁止 Agent 在密码输入框中输入或读取内容", "不做限制以提升灵活性"],
    answer: [0, 1, 2],
    tags: ["场景", "安全"],
    explanation: "Browser Agent 的安全不容忽视：域名白名单防止恶意跳转、沙箱隔离防止浏览器 0day 漏洞利用、密码框过滤防止敏感凭证泄露。尤其要防止 Agent 被 Prompt 注入诱导导航到攻击者控制的钓鱼页面。"
  },
  {
    id: "t29-q08", topicId: 29, type: "multi", difficulty: 4,
    question: "Browser Agent 开发中的常见坑有哪些？",
    options: ["页面加载时机判断不准，导致在 DOM 就绪前尝试操作元素而报错", "iframe/shadow DOM 内的元素无法被常规选择器定位", "使用了固定像素坐标点击，在不同分辨率屏幕下点击位置偏移", "未处理浏览器对话框（alert/confirm/prompt）导致 Playwright 卡死"],
    answer: [0, 1, 2, 3],
    tags: ["坑点"],
    explanation: "四个全是经典问题：DOM 未就绪操作是最常见的 flaky test 根因；iframe/shadow DOM 需要特殊 API（frameLocator、shadowRoot）才能穿透；固定坐标在不同视口下失效应使用元素中心点相对定位；未处理的 dialog 会阻塞 JS 执行导致整个脚本卡死。"
  },
  {
    id: "t29-q09", topicId: 29, type: "judge", difficulty: 2,
    question: "使用 XPath 选择器比 CSS 选择器更稳定，因此 Browser Agent 应优先使用 XPath。",
    answer: false,
    tags: ["反模式"],
    explanation: "XPath 同样依赖 DOM 结构（层级关系），在动态页面中一样不稳定。更稳定的策略是按语义定位（getByRole、getByLabel、getByPlaceholder、getByText 等），这些不依赖 DOM 结构而依赖用户可感知的属性。"
  },
  {
    id: "t29-q10", topicId: 29, type: "single", difficulty: 4,
    question: "用 VLM（视觉语言模型）+ 截图的方式操作网页 vs 用 DOM API 操作网页，以下哪个场景 VLM 更有优势？",
    options: ["需要精确提取表格中 1000 行的数值", "需要点击一个「提交」按钮，但该按钮的 DOM 选择器因前端框架每次构建都在变", "需要监控页面所有网络请求", "需要操作本地文件系统"],
    answer: 1,
    tags: ["最佳实践"],
    explanation: "VLM + 截图的最大优势是「所见即所得」：不需要关心 DOM 结构、class 名、框架细节。对于选择器不稳定的按钮，VLM 可以直观地从截图中识别「提交」按钮的位置并点击。但对于大批量结构化数据提取，DOM API 更精确高效。两者应组合使用。"
  },
  {
    id: "t29-q11", topicId: 29, type: "code", difficulty: 4, lang: "javascript",
    question: "实现 DOM 选择器简化器：封装 SelectorSimplifier 类，将复杂的 CSS 选择器规范化为更稳定的形式（去除动态 class、简化层级、保留语义属性）。",
    template: `class SelectorSimplifier {
  // 规范化一个 CSS 选择器，返回简化后的选择器
  simplify(selector) {
    // TODO: 处理以下情况
    // 1. 移除疑似动态的 class（匹配哈希模式如 css-1a2b3c4、随机后缀）
    // 2. 提取语义属性选择器（aria-label, data-testid, placeholder）
    // 3. 移除过深的嵌套层级（>3 层以上截断）
    // 4. trim 多余空格
    let simplified = selector.trim();

    // 检测并提取语义属性
    const ariaMatch = simplified.match(/\\[aria-label=["']([^"']+)["']\\]/);
    if (ariaMatch) {
      return \`[aria-label="\${ariaMatch[1]}"]\`;
    }

    const testIdMatch = simplified.match(/\\[data-testid=["']([^"']+)["']\\]/);
    if (testIdMatch) {
      return \`[data-testid="\${testIdMatch[1]}"]\`;
    }

    const placeholderMatch = simplified.match(/\\[placeholder=["']([^"']+)["']\\]/);
    if (placeholderMatch) {
      return \`[placeholder="\${placeholderMatch[1]}"]\`;
    }

    // 移除动态 class（格式: 短字母-哈希 如 css-1a2b3c4）
    simplified = simplified.replace(/\\.([a-z]+-[a-f0-9]{5,})\\b/gi, '');

    // 合并连续空格
    simplified = simplified.replace(/\\s+/g, ' ').trim();

    // 截断过深层级：保留最后 3 层
    const parts = simplified.split(/\\s*[>+~]\\s*/);
    if (parts.length > 3) {
      simplified = parts.slice(-3).join(' > ');
    }

    return simplified || selector;
  }

  // 批量简化
  simplifyAll(selectors) {
    // TODO
  }
}

// 测试用例
const simplifier = new SelectorSimplifier();

const r1 = simplifier.simplify('div.css-1a2b3c4[aria-label="提交"]');
console.log(r1 === '[aria-label="提交"]');

const r2 = simplifier.simplify('#root > div > section > main > .content > button');
console.log(r2 === 'main > .content > button');

const r3 = simplifier.simplify('[data-testid="login-btn"]');
console.log(r3 === '[data-testid="login-btn"]');

const r4 = simplifier.simplify('input[placeholder="请输入邮箱"]');
console.log(r4 === '[placeholder="请输入邮箱"]');

// 无语义属性的普通选择器也应返回有效结果
const r5 = simplifier.simplify('div.class1.class2 > span');
console.log(r5.length > 0 && r5.includes('span'));`,
    expected: ["true", "true", "true", "true", "true"],
    explanation: "核心逻辑：1) 优先提取语义属性（aria-label > data-testid > placeholder），这些是最稳定的选择器，不受框架和样式变更影响 2) 正则移除动态 CSS Module 类名（格式：短前缀 + 长哈希）3) 深度截断：过于深层的嵌套选择器（>3 层）极易因 DOM 结构调整而失效，保留最后 3 层足够定位且更鲁棒 4) Browser Agent 在实际使用中应优先让 LLM 生成基于语义的选择器，而非直接复制浏览器 DevTools 中的完整 CSS path。"
  }
];
