import type { Question } from "@/types";

// 19 Agent UI 前端交互
export const T19: Question[] = [
  {
    id: "t19-q01", topicId: 19, type: "single", difficulty: 2,
    question: "Agent UI 中 Tool 调用过程的可视化通常包括？",
    options: ["显示调用中/成功/失败状态", "仅显示最终结果", "显示源码", "关闭所有动画"],
    answer: 0,
    tags: ["Agent UI"], explanation: "Tool 可视化帮助用户理解 Agent 行为，建立信任感。"
  },
  {
    id: "t19-q02", topicId: 19, type: "single", difficulty: 2,
    question: "Agent 对话中流式输出（SSE/Streaming）的体验优势是？",
    options: ["减少服务器负载", "让用户感知实时推理过程，减少等待焦虑", "提高模型准确率", "减少 Token 消耗"],
    answer: 1,
    tags: ["流式"], explanation: "流式输出降低感知时延，是 Agent 对话体验的关键要素。"
  },
  {
    id: "t19-q03", topicId: 19, type: "single", difficulty: 3,
    question: "Human-in-the-loop 在 Agent UI 中如何体现？",
    options: ["Agent 全自动执行无需用户参与", "在关键节点暂停等待用户确认或编辑", "仅在结束后显示日志", "用户必须输入所有指令"],
    answer: 1,
    tags: ["HitL"], explanation: "关键决策/执行点插入人工审批，防止 Agent 行为失控。"
  },
  {
    id: "t19-q04", topicId: 19, type: "multi", difficulty: 3,
    question: "好的 Agent 对话设计应关注？",
    options: ["即时反馈与加载状态", "错误提示清晰可操作", "支持撤销/回退", "所有交互必须通过语音"],
    answer: [0, 1, 2],
    tags: ["UX"], explanation: "语音并非必需，视具体场景而定。"
  },
  {
    id: "t19-q05", topicId: 19, type: "judge", difficulty: 1,
    question: "流式输出（SSE）可以用来显示 Agent 的思考过程。",
    answer: true,
    tags: ["流式"], explanation: "SSE 可以逐 token 推送 LLM 输出，也可推送内部推理日志。"
  },
  {
    id: "t19-q06", topicId: 19, type: "code", difficulty: 2, lang: "javascript",
    question: "实现打字机效果函数 typeWriter(el, text, cb)，每秒写一个字，完成后调用 cb。",
    template: "// 简化测试：返回每步累积字符串的数组\nfunction typeWriter(text){\n  return Array.from({length:text.length},(_,i)=>text.slice(0,i+1));\n}\nconsole.log(JSON.stringify(typeWriter('hi')));",
    expected: ["[\"h\",\"hi\"]"],
    explanation: "解法：slice 每次增加一个字符。真实 DOM 版本用 setInterval + el.textContent += char。"
  }
];
