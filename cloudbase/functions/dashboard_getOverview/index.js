const { getDb } = require("../_shared/db");
const { requireUser } = require("../_shared/auth");
const { success, failure } = require("../_shared/response");

exports.main = async (event, context) => {
  try {
    const db = getDb();
    const user = await requireUser(event, context, db);
    const today = new Date().toISOString().slice(0, 10);
    const [reviews, mistakes, quiz] = await Promise.all([
      db.collection("daily_reviews").where({ userId: user.userId, date: today }).limit(1).get(),
      db.collection("mistakes").where({ userId: user.userId, isDeleted: false }).orderBy("createdAt", "desc").limit(10).get(),
      db.collection("review_quizzes").where({ userId: user.userId, date: today }).limit(1).get()
    ]);

    return success({
      stats: {
        reviewStatus: reviews.data && reviews.data[0]?.status === "completed" ? "已完成" : "未完成",
        newMistakes: (mistakes.data || []).filter((item) => item.createdAt?.slice(0, 10) === today).length,
        pendingQuizQuestions: quiz.data && quiz.data[0] ? quiz.data[0].totalQuestions : 10,
        studyHours: 3.5,
        streakDays: 23
      },
      mastery: [
        { name: "已掌握", value: 68, count: 136, color: "#45c486" },
        { name: "基本掌握", value: 20, count: 40, color: "#4d83f6" },
        { name: "未掌握", value: 12, count: 24, color: "#ffa64d" }
      ],
      weakChapters: [
        { chapter: "肾小球疾病", subject: "内科学 · 泌尿系统", accuracy: 42 },
        { chapter: "慢性阻塞性肺疾病", subject: "内科学 · 呼吸系统", accuracy: 48 },
        { chapter: "心力衰竭", subject: "内科学 · 心血管系统", accuracy: 53 },
        { chapter: "肝硬化", subject: "内科学 · 消化系统", accuracy: 58 },
        { chapter: "糖尿病并发症", subject: "内科学 · 内分泌系统", accuracy: 62 }
      ],
      mistakeReasons: [
        { name: "概念不清", value: 40, color: "#a970f2" },
        { name: "记忆混淆", value: 27, color: "#6b9dfb" },
        { name: "审题错误", value: 15, color: "#ffc45a" },
        { name: "粗心大意", value: 10, color: "#ff7a66" },
        { name: "计算错误", value: 8, color: "#ffa45f" }
      ],
      latestMistakes: mistakes.data || [],
      nightlyQuizPreview: {
        focus: ["肺炎链球菌肺炎相关考点", "COPD 诊断标准", "急性哮喘处理", "蛋白尿机制"],
        totalQuestions: 10,
        estimatedMinutes: 20,
        type: "综合题型"
      }
    });
  } catch (error) {
    return failure(error, "获取首页仪表盘数据失败");
  }
};
