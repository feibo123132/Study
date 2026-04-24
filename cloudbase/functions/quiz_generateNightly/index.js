const { getDb, now } = require("../_shared/db");
const { requireUser } = require("../_shared/auth");
const { success, failure } = require("../_shared/response");
const aiService = require("../_shared/aiService");

exports.main = async (event = {}, context) => {
  try {
    const db = getDb();
    const user = await requireUser(event, context, db);
    const date = event.date || new Date().toISOString().slice(0, 10);
    const reviewRes = await db.collection("daily_reviews").where({ userId: user.userId, date }).limit(1).get();
    const questions = aiService.generateReviewQuiz({ dailyReview: reviewRes.data?.[0] });
    const quizDoc = {
      userId: user.userId,
      date,
      title: "22:00 每晚小测",
      sourceDailyReviewId: reviewRes.data?.[0]?._id || "",
      status: "pending",
      totalQuestions: questions.length,
      estimatedMinutes: 20,
      aiGenerationReason: "根据今日复盘和最近未掌握错题生成。",
      coveredKnowledgePoints: [...new Set(questions.map((q) => q.knowledgePointName))],
      createdAt: now(),
      updatedAt: now()
    };
    const quizAdd = await db.collection("review_quizzes").add(quizDoc);
    await Promise.all(questions.map((question) => db.collection("quiz_questions").add({ ...question, quizId: quizAdd.id, userId: user.userId, createdAt: now() })));
    return success({ _id: quizAdd.id, ...quizDoc, questions });
  } catch (error) {
    return failure(error, "生成每晚小测失败");
  }
};
