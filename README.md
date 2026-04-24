# 西综每日复盘系统

一个面向医学考研西综复习的 AI 辅助学习 MVP。系统以每日复盘为核心，串联学习记录、笔记上传、错题整理、每晚小测、学习报告和后续 CloudBase 数据同步能力。

> 本系统内容仅用于医学考试学习与复习，不构成临床诊疗建议。

## 技术栈

- 前端：Next.js App Router、React、TypeScript、Tailwind CSS、lucide-react、recharts
- 后端：腾讯云开发 CloudBase 文档型数据库、云函数、云存储、定时触发器
- AI：第一版为 mock AI service，真实 API 仅允许在 CloudBase 云函数中读取密钥

## 目录结构

```text
xizong-review-system/
  frontend/                 Next.js 前端
  cloudbase/                CloudBase 数据库、云函数、定时任务配置
  .env.example              环境变量示例
  AGENTS.md                 工程约束
```

## 环境变量

复制 `.env.example` 到 `.env.local` 或部署环境变量：

```bash
NEXT_PUBLIC_CLOUDBASE_ENV_ID=
NEXT_PUBLIC_USE_MOCK=true
AI_PROVIDER=mock
OPENAI_API_KEY=
DEEPSEEK_API_KEY=
QWEN_API_KEY=
CLOUDBASE_ENV_ID=
```

`NEXT_PUBLIC_USE_MOCK=true` 时，前端完全使用 mock 数据，可离线演示。设为 `false` 且配置 CloudBase 环境后，前端会通过 `frontend/src/lib/api.ts` 调用 CloudBase 云函数。

## 启动前端

```bash
npm install
npm run dev
```

默认访问：

- `http://localhost:3000/dashboard`
- `http://localhost:3000/daily-review`
- `http://localhost:3000/mistakes`
- `http://localhost:3000/nightly-quiz`
- `http://localhost:3000/reports`

## CloudBase 集合

已在 `cloudbase/database/collections.json` 预留：

- `users`
- `subjects`
- `chapters`
- `knowledge_points`
- `daily_reviews`
- `uploaded_notes`
- `mistakes`
- `review_quizzes`
- `quiz_questions`
- `quiz_answers`
- `study_reports`

## 云函数

CloudBase 云函数位于 `cloudbase/functions`。所有云函数统一返回：

```json
{ "success": true, "data": {}, "message": "" }
```

失败时：

```json
{ "success": false, "error": "", "message": "" }
```

关键函数包括 `dashboard_getOverview`、`dailyReview_save`、`dailyReview_generateAIReview`、`mistakes_list`、`quiz_submit`、`reports_getSummary`、`knowledge_list`。

## 定时任务

`cloudbase/cloudbaserc.json` 预留：

- 每天 22:00：`scheduled_generateNightlyQuiz`
- 每天 23:00：`scheduled_generateDailyReport`
- 每周日 22:30：`scheduled_generateWeeklyReport`

## 默认 mock 用户

- `userId`: `mock-user-001`
- `nickname`: `医学生`
- `role`: `student`

## 已实现功能

- 蓝白色医学学习 SaaS 风格布局与固定左侧导航栏
- 首页仪表盘、今日复盘、动态错题本、每晚小测、学习报告
- 知识点库、笔记资料库、计划提醒、设置基础页面
- mock 数据模式下完整可演示
- 每晚小测可选择答案、标记、收藏、提交、查看解析
- 今日复盘可保存草稿、上传文件 UI、mock 生成 AI 回顾
- 错题本可搜索、筛选、分页、查看解析、修改掌握状态
- 学习报告包含雷达图、柱状图、折线图、环形图和热力图
- CloudBase 数据库配置、云函数骨架和 mock AI service

## 已预留但未完整实现

- OCR 识别课堂截图
- 上传 20 年真题形成个人知识库
- 真题向量检索
- 微信提醒
- 多用户班级系统
- 管理员后台
- 真实 AI API 接入
- 知识点图谱
- 遗忘曲线精细化
- 移动端小程序版

## 后续迭代建议

1. 先创建 CloudBase 环境并导入 `cloudbase/database/seedData.json`。
2. 将前端 `NEXT_PUBLIC_USE_MOCK=false`，验证云函数调用链。
3. 在 `_shared/aiService.js` 内接入真实模型 API，并只在云函数环境读取 API Key。
4. 补充 CloudBase 安全规则，确保所有用户数据按 `userId` 隔离。
5. 增加 OCR 和资料知识库索引能力。
