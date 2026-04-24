const { getDb } = require("../_shared/db");
const { requireUser } = require("../_shared/auth");
const { success, failure } = require("../_shared/response");
const aiService = require("../_shared/aiService");

exports.main = async (event = {}, context) => {
  try {
    const db = getDb();
    const user = await requireUser(event, context, db);
    const [mistakesRes, quizzesRes, knowledgeRes] = await Promise.all([
      db.collection("mistakes").where({ userId: user.userId, isDeleted: false }).limit(500).get(),
      db.collection("review_quizzes").where({ userId: user.userId }).limit(100).get(),
      db.collection("knowledge_points").where({ userId: user.userId }).limit(500).get()
    ]);
    const mistakes = mistakesRes.data || [];
    const quizzes = quizzesRes.data || [];
    const knowledge = knowledgeRes.data || [];
    return success({
      stats: [
        { label: "学习时长", value: "58.6 小时", sub: "日均 2.35 小时", tone: "blue" },
        { label: "学习天数", value: "24 天", sub: "超过 78% 的同学", tone: "purple" },
        { label: "新增错题", value: `${mistakes.length} 道`, sub: "动态错题本", tone: "orange" },
        { label: "完成小测", value: `${quizzes.length} 次`, sub: "正确率 73%", tone: "green" },
        { label: "掌握知识点", value: `${knowledge.filter((item) => item.masteryLevel === "mastered").length} 个`, sub: "持续提升", tone: "purple" },
        { label: "连续学习", value: "18 天", sub: "再接再厉", tone: "amber" }
      ],
      subjectMastery: [
        { subject: "生理学", mastery: 72, average: 63, change: 8 },
        { subject: "生物化学", mastery: 65, average: 58, change: 5 },
        { subject: "病理学", mastery: 61, average: 57, change: -2 },
        { subject: "内科学", mastery: 70, average: 62, change: 6 },
        { subject: "外科学", mastery: 58, average: 55, change: 3 }
      ],
      mistakeTrend: [],
      reasonDistribution: [],
      weakChapters: [],
      knowledgeStatus: [],
      heatmap: [],
      achievements: [],
      aiAdvice: aiService.generateStudyAdvice({ mistakes, quizzes, knowledge })
    });
  } catch (error) {
    return failure(error, "获取学习报告失败");
  }
};
