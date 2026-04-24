# CloudBase 数据库说明

本目录提供文档型数据库集合、索引和演示 seed 数据。

关键原则：

- 所有用户业务数据必须带 `userId`。
- 可同时保存 CloudBase 注入的 `_openid`，但业务隔离以 `userId` 为主。
- 错题删除使用软删除：`isDeleted = true`。
- 上传文件记录必须保存 `userId` 与 `dailyReviewId`。
- 示例题均为原创模拟题，不包含真实版权真题。

导入顺序建议：

1. `subjects`
2. `chapters`
3. `users`
4. `knowledge_points`
5. `daily_reviews`
6. `mistakes`
7. `review_quizzes`
8. `quiz_questions`
9. `quiz_answers`
10. `study_reports`
