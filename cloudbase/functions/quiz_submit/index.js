const { getDb, now } = require("../_shared/db");
const { requireUser } = require("../_shared/auth");
const { success, failure } = require("../_shared/response");

exports.main = async (event = {}, context) => {
  try {
    const db = getDb();
    const user = await requireUser(event, context, db);
    const quizId = event.id || event.quizId;
    const [quizRes, questionsRes, answersRes] = await Promise.all([
      db.collection("review_quizzes").where({ _id: quizId, userId: user.userId }).limit(1).get(),
      db.collection("quiz_questions").where({ quizId, userId: user.userId }).get(),
      db.collection("quiz_answers").where({ quizId, userId: user.userId }).get()
    ]);
    const quiz = quizRes.data?.[0];
    if (!quiz) return failure("QUIZ_NOT_FOUND", "未找到小测");
    const questions = questionsRes.data || [];
    const answers = answersRes.data || [];
    const answerMap = new Map(answers.map((item) => [item.questionId, item]));
    const correct = questions.filter((question) => answerMap.get(question._id)?.userAnswer === question.correctAnswer);
    const accuracyRate = questions.length ? Math.round((correct.length / questions.length) * 100) : 0;
    const score = correct.length * 10;
    await db.collection("review_quizzes").doc(quizId).update({ status: "submitted", submittedAt: now(), score, accuracyRate, updatedAt: now() });

    const wrongQuestions = questions.filter((question) => answerMap.get(question._id)?.userAnswer !== question.correctAnswer);
    await Promise.all(wrongQuestions.map((question) => db.collection("mistakes").add({
      userId: user.userId,
      sourceType: "quiz",
      sourceTitle: quiz.title,
      subjectId: question.subjectId,
      subjectName: question.subjectName,
      chapterId: question.chapterId,
      chapterName: question.chapterName,
      knowledgePointId: question.knowledgePointId,
      knowledgePointName: question.knowledgePointName,
      questionType: question.questionType,
      stem: question.stem,
      options: question.options,
      userAnswer: answerMap.get(question._id)?.userAnswer || "",
      correctAnswer: question.correctAnswer,
      explanation: question.explanation,
      mistakeReason: "knowledge_gap",
      masteryStatus: "unmastered",
      reviewCount: 0,
      tags: [question.subjectName, question.chapterName, question.knowledgePointName],
      isFavorite: false,
      isDeleted: false,
      createdAt: now(),
      updatedAt: now()
    })));

    return success({ ...quiz, status: "submitted", score, accuracyRate });
  } catch (error) {
    return failure(error, "提交整套小测失败");
  }
};
