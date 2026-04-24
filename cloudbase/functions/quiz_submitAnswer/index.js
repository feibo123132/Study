const { getDb, now } = require("../_shared/db");
const { requireUser } = require("../_shared/auth");
const { success, failure } = require("../_shared/response");

exports.main = async (event = {}, context) => {
  try {
    const db = getDb();
    const user = await requireUser(event, context, db);
    const questionRes = await db.collection("quiz_questions").where({ _id: event.questionId, quizId: event.quizId, userId: user.userId }).limit(1).get();
    const question = questionRes.data?.[0];
    if (!question) return failure("QUESTION_NOT_FOUND", "未找到题目");
    const answer = {
      quizId: event.quizId,
      questionId: event.questionId,
      userId: user.userId,
      userAnswer: event.userAnswer,
      isCorrect: event.userAnswer === question.correctAnswer,
      isMarked: Boolean(event.isMarked),
      isFavorite: Boolean(event.isFavorite),
      note: event.note || "",
      answeredAt: now(),
      createdAt: now()
    };
    const existed = await db.collection("quiz_answers").where({ quizId: event.quizId, questionId: event.questionId, userId: user.userId }).limit(1).get();
    if (existed.data?.[0]) {
      await db.collection("quiz_answers").doc(existed.data[0]._id).update(answer);
      return success({ _id: existed.data[0]._id, ...answer });
    }
    const res = await db.collection("quiz_answers").add(answer);
    return success({ _id: res.id, ...answer });
  } catch (error) {
    return failure(error, "提交单题答案失败");
  }
};
