const { getDb } = require("../_shared/db");
const { requireUser } = require("../_shared/auth");
const { success, failure } = require("../_shared/response");

exports.main = async (event = {}, context) => {
  try {
    const db = getDb();
    const user = await requireUser(event, context, db);
    const date = event.date || new Date().toISOString().slice(0, 10);
    const quizRes = await db.collection("review_quizzes").where({ userId: user.userId, date }).limit(1).get();
    const quiz = quizRes.data?.[0];
    if (!quiz) return success(null, "今日还未生成小测");
    const qRes = await db.collection("quiz_questions").where({ quizId: quiz._id, userId: user.userId }).orderBy("orderIndex", "asc").get();
    return success({ ...quiz, questions: qRes.data || [] });
  } catch (error) {
    return failure(error, "获取今日小测失败");
  }
};
