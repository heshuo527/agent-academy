import type { Topic } from "@/types";

// 30 个话题：直接对照原图顺序，编号与原图一致（含跳号 27/28/29）。
export const TOPICS: Topic[] = [
  { id: 1, code: "t01", name: "Agent 基础", enName: "Agent Basics", category: "foundation", icon: "Brain", color: "#22d3ee", description: "Agent 的定义、组成与运行循环", totalQuestions: 0 },
  { id: 2, code: "t02", name: "Node.js 基础", enName: "Node.js Basics", category: "foundation", icon: "Server", color: "#10b981", description: "事件循环、模块化、异步与流", totalQuestions: 0 },
  { id: 3, code: "t03", name: "Python 基础", enName: "Python Basics", category: "foundation", icon: "Code2", color: "#f59e0b", description: "语法、异步与常用标准库", totalQuestions: 0 },
  { id: 4, code: "t04", name: "前端基础", enName: "Frontend Basics", category: "foundation", icon: "Monitor", color: "#ec4899", description: "HTML/CSS/JS、组件化与状态管理", totalQuestions: 0 },
  { id: 5, code: "t05", name: "LLM 推理机制", enName: "LLM Inference", category: "core", icon: "Cpu", color: "#a855f7", description: "Transformer、采样、解码策略", totalQuestions: 0 },
  { id: 6, code: "t06", name: "Function Calling", enName: "Function Calling", category: "core", icon: "Wand2", color: "#22d3ee", description: "Tool use、Schema 与协议设计", totalQuestions: 0 },
  { id: 7, code: "t07", name: "MCP 协议", enName: "MCP Protocol", category: "core", icon: "Network", color: "#10b981", description: "Model Context Protocol 原理与实现", totalQuestions: 0 },
  { id: 8, code: "t08", name: "Agent Skill", enName: "Agent Skill", category: "core", icon: "Sparkles", color: "#f59e0b", description: "技能封装、组合与发现机制", totalQuestions: 0 },
  { id: 9, code: "t09", name: "Agent 架构", enName: "Agent Architecture", category: "core", icon: "Layers", color: "#ec4899", description: "Plan / Act / Observe / Reflect 循环", totalQuestions: 0 },
  { id: 10, code: "t10", name: "LangChain 框架", enName: "LangChain", category: "core", icon: "Link2", color: "#a855f7", description: "Chain、Runnable 与生态", totalQuestions: 0 },
  { id: 11, code: "t11", name: "LangGraph 框架", enName: "LangGraph", category: "core", icon: "GitBranch", color: "#22d3ee", description: "有状态图、节点与边", totalQuestions: 0 },
  { id: 12, code: "t12", name: "Prompt 上下文工程", enName: "Prompt Context Eng.", category: "core", icon: "MessageSquare", color: "#10b981", description: "系统提示、少样本与上下文压缩", totalQuestions: 0 },
  { id: 13, code: "t13", name: "Agent Harness 工程", enName: "Agent Harness", category: "engineering", icon: "Briefcase", color: "#f59e0b", description: "运行时、沙箱与产物管理", totalQuestions: 0 },
  { id: 14, code: "t14", name: "多 Agent 协同", enName: "Multi-Agent", category: "engineering", icon: "Users", color: "#ec4899", description: "协作、消息传递与冲突解决", totalQuestions: 0 },
  { id: 15, code: "t15", name: "Workflow 工作流编排", enName: "Workflow", category: "engineering", icon: "Workflow", color: "#a855f7", description: "DAG、状态机与编排引擎", totalQuestions: 0 },
  { id: 16, code: "t16", name: "RAG 知识库", enName: "RAG", category: "engineering", icon: "BookOpen", color: "#22d3ee", description: "检索增强生成与索引策略", totalQuestions: 0 },
  { id: 17, code: "t17", name: "记忆系统", enName: "Memory System", category: "engineering", icon: "HardDrive", color: "#10b981", description: "短期 / 长期 / 情景记忆", totalQuestions: 0 },
  { id: 18, code: "t18", name: "任务推理策略", enName: "Reasoning", category: "engineering", icon: "Target", color: "#f59e0b", description: "CoT、ToT、ReAct 与规划", totalQuestions: 0 },
  { id: 19, code: "t19", name: "Agent UI 前端交互", enName: "Agent UI", category: "engineering", icon: "MonitorPlay", color: "#ec4899", description: "对话流、工具调用可视化", totalQuestions: 0 },
  { id: 20, code: "t20", name: "后端服务（API 设计）", enName: "Backend / API", category: "engineering", icon: "CloudCog", color: "#a855f7", description: "REST、WebSocket 与流式接口", totalQuestions: 0 },
  { id: 21, code: "t21", name: "向量数据库", enName: "Vector DB", category: "engineering", icon: "Database", color: "#22d3ee", description: "嵌入索引、ANN 与混合检索", totalQuestions: 0 },
  { id: 22, code: "t22", name: "流式输出（SSE 与 WebSocket）", enName: "Streaming", category: "engineering", icon: "Activity", color: "#10b981", description: "SSE、WS 与背压控制", totalQuestions: 0 },
  { id: 23, code: "t23", name: "可观测性（日志与成本分析）", enName: "Observability", category: "engineering", icon: "LineChart", color: "#f59e0b", description: "链路追踪、Token 成本与告警", totalQuestions: 0 },
  { id: 24, code: "t24", name: "自动化测试", enName: "Automation Testing", category: "engineering", icon: "ClipboardCheck", color: "#ec4899", description: "单测、Eval、回归与 Golden Set", totalQuestions: 0 },
  { id: 25, code: "t25", name: "工程化部署", enName: "Engineering Deploy", category: "engineering", icon: "CloudUpload", color: "#a855f7", description: "容器化、CICD 与灰度", totalQuestions: 0 },
  { id: 26, code: "t26", name: "安全治理与权限控制", enName: "Security", category: "advanced", icon: "ShieldCheck", color: "#22d3ee", description: "Prompt 注入、越权与审计", totalQuestions: 0 },
  { id: 28, code: "t28", name: "多模态 Agent", enName: "Multimodal Agent", category: "advanced", icon: "Image", color: "#10b981", description: "图像、语音、视频理解与生成", totalQuestions: 0 },
  { id: 27, code: "t27", name: "代码 Agent", enName: "Code Agent", category: "advanced", icon: "Code", color: "#f59e0b", description: "代码理解、修改与执行闭环", totalQuestions: 0 },
  { id: 29, code: "t29", name: "浏览器 Agent", enName: "Browser Agent", category: "advanced", icon: "Globe", color: "#ec4899", description: "DOM 操控、自动化与爬取", totalQuestions: 0 },
  { id: 30, code: "t30", name: "系统设计场景题", enName: "System Design", category: "advanced", icon: "Network", color: "#a855f7", description: "高可用、高并发与降级", totalQuestions: 0 }
];

export function topicById(id: number): Topic | undefined {
  return TOPICS.find((t) => t.id === id);
}

export function topicByCode(code: string): Topic | undefined {
  return TOPICS.find((t) => t.code === code);
}
