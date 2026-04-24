# AGENTS.md

1. 本项目是医学考研西综学习系统。
2. 不允许使用 Django、PostgreSQL、Celery、Redis。
3. 后端使用 CloudBase 文档型数据库、云函数、云存储、定时触发器。
4. 前端使用 Next.js、React、TypeScript、Tailwind CSS。
5. 所有 AI API Key 不得进入前端。
6. 所有医学内容仅用于考试学习，不构成临床诊疗建议。
7. 不允许内置真实版权真题，只能使用原创模拟题。
8. 代码修改后必须尽量运行构建或测试。
9. 新功能应优先保持 mock 模式可演示。
10. 数据访问必须通过 `lib/api.ts` 封装，不要在组件中直接访问数据库。
