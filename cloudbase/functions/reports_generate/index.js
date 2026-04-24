const { getDb, now } = require("../_shared/db");
const { requireUser } = require("../_shared/auth");
const { success, failure } = require("../_shared/response");
const aiService = require("../_shared/aiService");

exports.main = async (event = {}, context) => {
  try {
    const db = getDb();
    const user = await requireUser(event, context, db);
    const report = {
      userId: user.userId,
      reportType: event.reportType || "daily",
      startDate: event.startDate || new Date().toISOString().slice(0, 10),
      endDate: event.endDate || new Date().toISOString().slice(0, 10),
      totalStudyHours: event.totalStudyHours || 3.5,
      totalMistakes: event.totalMistakes || 0,
      completedQuizzes: event.completedQuizzes || 0,
      masteredKnowledgePoints: event.masteredKnowledgePoints || 0,
      weakSubjects: [],
      weakChapters: [],
      mistakeReasonDistribution: {},
      subjectMasteryStats: {},
      studyTimeDistribution: {},
      aiAdvice: aiService.generateStudyAdvice(event),
      createdAt: now()
    };
    const res = await db.collection("study_reports").add(report);
    return success({ _id: res.id, ...report });
  } catch (error) {
    return failure(error, "生成学习报告失败");
  }
};
