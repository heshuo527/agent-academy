import type { Question } from "@/types";

// 28 多模态 Agent
export const T28: Question[] = [
  {
    id: "t28-q01", topicId: 28, type: "single", difficulty: 2,
    question: "多模态 Agent 与纯文本 Agent 最本质的区别是什么？",
    options: ["多模态 Agent 可以理解和处理图像、音频、视频等多种输入形式，而不仅是文本", "多模态 Agent 速度更快", "多模态 Agent 不需要 LLM", "两者完全相同"],
    answer: 0,
    tags: ["多模态", "概念"],
    explanation: "多模态 Agent 能接收和处理多种模态的输入（图像、音频、视频、PDF 等），通过 VLM（视觉语言模型）或专用编码器将非文本信息转为 LLM 可理解的特征，从而做出跨越模态的推理和决策。"
  },
  {
    id: "t28-q02", topicId: 28, type: "single", difficulty: 2,
    question: "目前主流的视觉语言模型（VLM）的工作方式是？",
    options: ["纯文本分析", "将图像通过视觉编码器（如 ViT）编码为特征向量序列，与文本 token 一起输入 LLM", "OCR 识别后纯文本处理", "图像二值化后处理"],
    answer: 1,
    tags: ["VLM", "概念"],
    explanation: "主流 VLM（GPT-4V、Claude Vision、Gemini、Qwen-VL）采用视觉编码器 + LLM 的架构。图像经 ViT 等编码器变为 patch embeddings，与文本 token embeddings 拼接后送入 LLM 做联合推理。"
  },
  {
    id: "t28-q03", topicId: 28, type: "single", difficulty: 3,
    question: "语音 Agent 中，STT（语音转文本）的错误会如何影响整个系统？",
    options: ["仅影响延迟", "级联放大：STT 错误 → 意图识别错误 → Tool 调用错误 → 最终结果错误", "无影响", "只影响用户体验"],
    answer: 1,
    tags: ["语音", "概念"],
    explanation: "语音 Agent 是级联系统：音频 → STT → LLM → Tool → 响应。STT 的错误会被下游放大（如「发微信给张伟」被识别成「发微信给章炜」），因为 LLM 会忠实地基于错误文本做推理和 Tool 调用。"
  },
  {
    id: "t28-q04", topicId: 28, type: "judge", difficulty: 1,
    question: "多模态 Agent 只能处理图像和文字，不能处理音频和视频。",
    answer: false,
    tags: ["多模态"],
    explanation: "多模态的范围远不止图像和文字。音频（语音识别、音乐理解）、视频（关键帧采样 + 时序理解）、PDF/表格（结构化文档理解）、甚至是传感器数据都属于多模态的范畴。现代多模态模型已支持多种模态的组合输入。"
  },
  {
    id: "t28-q05", topicId: 28, type: "single", difficulty: 3,
    question: "某多模态 Agent 需要从用户上传的 100 页 PDF 中提取关键信息。最佳的处理策略是？",
    options: ["直接上传 100 页图片给 VLM", "先用 PDF 解析提取文本和表格，按 chunk 分块，结合页面截图做视觉增强检索", "只读第 1 页", "OCR 全部再给 VLM"],
    answer: 1,
    tags: ["场景", "文档"],
    explanation: "对长文档直接全量传图给 VLM 会消耗大量 Token 且处理效果差。正确策略是 PDF → 文本解析（保留结构）+ 关键页面截图 → 文本检索定位相关 chunk → 只在需要视觉理解时（如图表、手写内容）传入截图。"
  },
  {
    id: "t28-q06", topicId: 28, type: "multi", difficulty: 3,
    question: "多模态 Agent 处理用户上传图片时，应采取哪些安全措施？",
    options: ["限制图片最大尺寸（如 20MB），防止 DoS 攻击", "校验 MIME 类型（通过魔数检测而非信任文件后缀）", "对图片内容做安全扫描（色情、暴力、敏感文字）", "不做任何限制以提升用户体验"],
    answer: [0, 1, 2],
    tags: ["场景", "安全"],
    explanation: "图片是多模态 Agent 的重要攻击面：大图可耗尽内存（DoS）、伪造 MIME 类型的恶意文件可触发解析漏洞、不当内容可能违反合规要求。魔数检测比文件后缀可靠，因为攻击者可轻易伪装后缀名。"
  },
  {
    id: "t28-q07", topicId: 28, type: "single", difficulty: 4,
    question: "用户上传了一张模糊的截图给 Agent 要求提取其中的表格数据。Agent 多次返回错误结果。最有效的改进方案是？",
    options: ["修改 Prompt 强调要仔细看", "在 VLM 调用前增加图像预处理步骤（去噪、超分辨率、对比度增强），并在 Prompt 中声明图像质量限制", "不断重试", "换更大的模型"],
    answer: 1,
    tags: ["场景", "图像质量"],
    explanation: "模糊图像是 VLM 的天然短板。与其让 VLM 盲猜，不如在预处理阶段做图像增强（如使用 Real-ESRGAN 做超分辨率）或直接告知用户图像无法识别。Prompt 中声明「如果图像不清晰无法识别，请告知用户」比盲目猜测更负责任。"
  },
  {
    id: "t28-q08", topicId: 28, type: "multi", difficulty: 4,
    question: "多模态 Agent 开发中的常见坑有哪些？",
    options: ["VLM 对图像中的文字存在幻觉（OCR 结果不可靠，尤其手写体和小字体）", "不同 VLM 支持的最大图像分辨率不同，上传超限图像会被静默缩放导致信息丢失", "多图对话中图像顺序对结果影响很大，但用户可能不在意顺序", "音频文件的采样率和格式不兼容导致 STT 结果完全错误"],
    answer: [0, 1, 2, 3],
    tags: ["坑点"],
    explanation: "四个全是真实问题：VLM 的文字识别不如专用 OCR，小字体/手写体极易出错；各 VLM 分辨率上限不同（如 GPT-4V 默认 512px），超限缩放后小文字会消失；多图顺序影响 VLM 理解；音频格式不兼容是 STT 服务最常见的问题之一。"
  },
  {
    id: "t28-q09", topicId: 28, type: "judge", difficulty: 2,
    question: "为了节省 Token，上传给 VLM 的图片压缩得越小越好。",
    answer: false,
    tags: ["反模式"],
    explanation: "过度压缩会导致图像中的关键细节（文字、图表数据、细小物体）完全丢失，使 VLM 输出准确率大幅下降。正确的做法是在分辨率、文件大小和可识别性之间取平衡，通常保留 512-1024px 的边长为佳。"
  },
  {
    id: "t28-q10", topicId: 28, type: "single", difficulty: 4,
    question: "视频理解 Agent 中，把所有帧都送给 VLM 处理有什么问题？",
    options: ["Token 成本爆炸（1 分钟视频 30fps = 1800 帧），且大量相邻帧内容重复无信息增益", "更准确", "处理更快", "没有这个问题"],
    answer: 0,
    tags: ["最佳实践", "视频"],
    explanation: "视频的相邻帧高度冗余。有效的做法是：关键帧采样（场景切换检测）+ 均匀采样（每秒 1-2 帧）+ 对关键帧用 VLM 理解，非关键帧用轻量 CLIP 做匹配。这样既保留了时序信息，又不会因全帧处理而导致成本和延迟爆炸。"
  },
  {
    id: "t28-q11", topicId: 28, type: "code", difficulty: 4, lang: "javascript",
    question: "实现图片 URL 验证与格式检测器：封装 ImageValidator 类，支持验证 URL 有效性、检测真实图片格式（通过魔数魔字节而非文件扩展名）、检查图片尺寸限制。",
    template: `class ImageValidator {
  constructor(options = {}) {
    this.maxSizeMB = options.maxSizeMB || 20;
    this.allowedFormats = options.allowedFormats || ['jpeg', 'png', 'gif', 'webp'];
  }

  // 魔数字节映射：格式名 → 十六进制签名
  static MAGIC_BYTES = {
    'jpeg': ['FFD8FF'],
    'png':  ['89504E47'],
    'gif':  ['47494638'],
    'webp': ['52494646'], // RIFF....WEBP
  };

  // 验证图片 URL 是否以合法扩展名结尾
  isValidImageUrl(url) {
    // TODO: 用正则匹配 url 是否以 .jpg/.jpeg/.png/.gif/.webp 结尾（忽略 query string）
  }

  // 通过魔数魔字节检测 Buffer/Base64 的真实格式
  detectFormat(buffer) {
    // buffer 是十六进制字符串或 Uint8Array
    // TODO: 取前 4 字节，与 MAGIC_BYTES 对比，返回格式名或 'unknown'
  }

  // 验证图片是否在尺寸限制内
  validateSize(sizeBytes) {
    // TODO: 返回 { valid: boolean, maxMB: number, actualMB: number }
  }

  // 综合验证
  validate(url, sizeBytes) {
    // TODO: 返回 { valid: boolean, errors: string[] }
  }
}

// 测试用例
const validator = new ImageValidator();

console.log(validator.isValidImageUrl('https://cdn.com/photo.jpg') === true);
console.log(validator.isValidImageUrl('https://cdn.com/photo.jpg?w=200') === true);
console.log(validator.isValidImageUrl('https://cdn.com/page.html') === false);

// 模拟魔数检测 (PNG: 89 50 4E 47)
const pngHeader = new Uint8Array([0x89, 0x50, 0x4E, 0x47]);
console.log(validator.detectFormat(pngHeader) === 'png');

const unknownBytes = new Uint8Array([0x00, 0x00, 0x00, 0x00]);
console.log(validator.detectFormat(unknownBytes) === 'unknown');

console.log(validator.validateSize(5 * 1024 * 1024).valid === true);
console.log(validator.validateSize(30 * 1024 * 1024).valid === false);`,
    expected: ["true", "true", "true", "true", "true", "true", "true"],
    explanation: "核心实现：Magic bytes 检测是安全关键步骤——不能信任文件扩展名。PNG 的魔数为 89 50 4E 47，JPEG 为 FF D8 FF，GIF 为 47 49 46 38，WebP 为 52 49 46 46（需额外验证后续字节 WEBP）。validate 方法综合 URL 检查 + 尺寸检查，在 Agent 实际下载图片前先做过滤，防止下载恶意文件或超大图片。生产环境还需验证下载后的实际文件魔数，即使用户声称上传的是 PNG。"
  }
];
