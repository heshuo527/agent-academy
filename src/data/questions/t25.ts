import type { Question } from "@/types";

// 25 工程化部署
export const T25: Question[] = [
  {
    id: "t25-q01", topicId: 25, type: "single", difficulty: 2,
    question: "Agent 服务容器化的核心收益是？",
    options: ["减少代码行数", "环境一致性与资源隔离", "提升推理速度", "替代监控"],
    answer: 1,
    tags: ["部署"], explanation: "容器化确保 dev/staging/prod 环境一致，是微服务化的基础。"
  },
  {
    id: "t25-q02", topicId: 25, type: "single", difficulty: 2,
    question: "灰度发布在 Agent 服务中的特殊考量是？",
    options: ["只关注 CPU", "Agent 行为在流量切换时可能不一致，需观察 Tool 调用成功率", "不需要观察", "只测内存"],
    answer: 1,
    tags: ["灰度"], explanation: "Agent 行为不确定性高，灰度期间需监控 Tool 成功率与输出质量。"
  },
  {
    id: "t25-q03", topicId: 25, type: "single", difficulty: 3,
    question: "Agent 服务的优雅停机重点是？",
    options: ["强制 kill -9", "等待正在进行的推理完成后再退出，避免结果丢失", "直接返回 500", "忽略进行中的请求"],
    answer: 1,
    tags: ["优雅停机"], explanation: "SIGTERM 时停止接收新请求，等待存量推理完成再退出。"
  },
  {
    id: "t25-q04", topicId: 25, type: "multi", difficulty: 3,
    question: "Agent CICD 流程中的关键环节有？",
    options: ["代码 lint 与单元测试", "Agent 行为自动化 Eval", "镜像构建与扫描", "直接合并到 main"],
    answer: [0, 1, 2],
    tags: ["CICD"], explanation: "直接合 main 是反模式，需 code review + eval 通过后才能合并。"
  },
  {
    id: "t25-q05", topicId: 25, type: "judge", difficulty: 1,
    question: "Agent 服务不需要健康检查接口。",
    answer: false,
    tags: ["部署"], explanation: "健康检查（/health）用于负载均衡器探活与 K8s readiness 感知。"
  },
  {
    id: "t25-q06", topicId: 25, type: "code", difficulty: 2, lang: "javascript",
    question: "实现版本比较：semver('1.2.3','1.2.4') → -1；相等返回 0。",
    template: "function semver(a,b){\n  // TODO\n}\nconsole.log(semver('1.2.3','1.2.4'),semver('2.0.0','1.9.9'),semver('1.0','1.0'));",
    expected: ["-1 1 0"],
    explanation: "解法：split('.'); return a.localeCompare(b,'en',{numeric:true}); 或逐段比较数值。"
  }
];
