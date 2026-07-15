# Agent Academy

碎片化趣味学习 AI-Agent 高频面试题 H5 应用。

## 功能

- **30 个话题**：覆盖 Agent 基础、LLM、工程实践、高阶系统设计
- **SRS 间隔重复**：错题按 1/3/7/14 天自动回归，高效记忆
- **题型多样**：单选/多选/判断/填空/代码挑战（JS 真实运行）
- **成长系统**：XP / 等级 / 连续打卡 / 徽章墙
- **话题地图**：解锁进度一目了然

## 快速启动

```bash
cd agent-academy
pnpm install
pnpm dev
# 访问 http://localhost:3001
```

## 脚本

```bash
pnpm dev       # 开发服务器 (端口 3001)
pnpm build     # 生产构建
pnpm start     # 生产启动
pnpm test      # Vitest 单元测试
pnpm health    # 健康检查（curl + monitor.log）
```

## 项目结构

```
src/
├── app/           # Next.js 页面
│   ├── page.tsx        # 首页
│   ├── learn/          # 学习 / 答题
│   ├── code/           # 代码挑战
│   ├── map/            # 话题地图
│   ├── review/         # 错题复习
│   ├── profile/        # 个人中心
│   └── api/            # API Routes (health / questions / stats)
├── components/     # 通用组件
├── data/questions/ # 30 个话题题库 (t01.ts ~ t30.ts)
├── lib/            # 核心库 (srs / logger / codeRunner / shuffle)
├── store/          # Zustand 状态管理 + LocalStorage 持久化
└── types/          # TypeScript 类型定义
```

## 健康检查

```bash
node scripts/health.mjs
```

## 技术栈

Next.js 14 · TypeScript · Tailwind CSS · Framer Motion · Zustand · Lucide React
