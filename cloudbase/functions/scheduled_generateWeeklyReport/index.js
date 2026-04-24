const { getDb, now } = require("../_shared/db");
const { success, failure } = require("../_shared/response");
const aiService = require("../_shared/aiService");

exports.main = async (event = {}) => {
  try {
    const db = getDb();
    const end = event.endDate || new Date().toISOString().slice(0, 10);
    const startDate = new Date(end);
    startDate.setDate(startDate.getDate() - 6);
    const start = event.startDate || startDate.toISOString().slice(0, 10);
    const users = await db.collection("users").limit(1000).get();
    const results = [];

    for (const user of users.data || []) {
      const report = {
        userId: user.userId,
        reportType: "weekly",
        startDate: start,
        endDate: end,
        totalStudyHours: 18.5,
        totalMistakes: 0,
        completedQuizzes: 0,
        masteredKnowledgePoints: 0,
        weakSubjects: [],
        weakChapters: [],
        mistakeReasonDistribution: {},
        subjectMasteryStats: {},
        studyTimeDistribution: {},
        aiAdvice: aiService.generateStudyAdvice({ user }),
        createdAt: now()
      };
      const res = await db.collection("study_reports").add(report);
      results.push({ userId: user.userId, reportId: res.id });
    }

    return success({ startDate: start, endDate: end, generated: results.length, results });
  } catch (error) {
    return failure(error, "定时生成周报失败");
  }
};
