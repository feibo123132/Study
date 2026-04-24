const { getDb, now } = require("../_shared/db");
const { success, failure } = require("../_shared/response");
const aiService = require("../_shared/aiService");

exports.main = async (event = {}) => {
  try {
    const db = getDb();
    const date = event.date || new Date().toISOString().slice(0, 10);
    const reviews = await db.collection("daily_reviews").where({ date }).limit(1000).get();
    const userIds = [...new Set((reviews.data || []).map((item) => item.userId))];
    const results = [];

    for (const userId of userIds) {
      const [mistakes, quizzes, knowledge] = await Promise.all([
        db.collection("mistakes").where({ userId, isDeleted: false }).limit(500).get(),
        db.collection("review_quizzes").where({ userId, date }).limit(20).get(),
        db.collection("knowledge_points").where({ userId }).limit(500).get()
      ]);
      const report = {
        userId,
        reportType: "daily",
        startDate: date,
        endDate: date,
        totalStudyHours: 3.5,
        totalMistakes: mistakes.data?.length || 0,
        completedQuizzes: quizzes.data?.filter((q) => q.status === "submitted").length || 0,
        masteredKnowledgePoints: knowledge.data?.filter((k) => k.masteryLevel === "mastered").length || 0,
        weakSubjects: [],
        weakChapters: [],
        mistakeReasonDistribution: {},
        subjectMasteryStats: {},
        studyTimeDistribution: {},
        aiAdvice: aiService.generateStudyAdvice({ mistakes: mistakes.data, quizzes: quizzes.data, knowledge: knowledge.data }),
        createdAt: now()
      };
      const res = await db.collection("study_reports").add(report);
      results.push({ userId, reportId: res.id });
    }

    return success({ date, generated: results.length, results });
  } catch (error) {
    return failure(error, "定时生成日报失败");
  }
};
