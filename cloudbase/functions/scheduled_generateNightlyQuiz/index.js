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
      const dailyReviews = (reviews.data || []).filter((item) => item.userId === userId);
      const mistakeRes = await db.collection("mistakes").where({ userId, isDeleted: false, masteryStatus: "unmastered" }).limit(20).get();
      const questions = aiService.generateReviewQuiz({ dailyReviews, recentMistakes: mistakeRes.data || [] });
      const quiz = {
        userId,
        date,
        title: "22:00 每晚小测",
        sourceDailyReviewId: dailyReviews[0]?._id || "",
        status: "pending",
        totalQuestions: questions.length,
        estimatedMinutes: 20,
        aiGenerationReason: "根据当天复盘和最近未掌握错题定时生成。",
        coveredKnowledgePoints: [...new Set(questions.map((q) => q.knowledgePointName))],
        createdAt: now(),
        updatedAt: now()
      };
      const quizAdd = await db.collection("review_quizzes").add(quiz);
      await Promise.all(questions.map((question) => db.collection("quiz_questions").add({ ...question, quizId: quizAdd.id, userId, createdAt: now() })));
      results.push({ userId, quizId: quizAdd.id, totalQuestions: questions.length });
    }

    return success({ date, generated: results.length, results });
  } catch (error) {
    return failure(error, "定时生成每晚小测失败");
  }
};
