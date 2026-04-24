const { getDb, now } = require("../_shared/db");
const { requireUser } = require("../_shared/auth");
const { success, failure } = require("../_shared/response");
const aiService = require("../_shared/aiService");

exports.main = async (event = {}, context) => {
  try {
    const db = getDb();
    const user = await requireUser(event, context, db);
    const reviewRes = await db.collection("daily_reviews").where({ _id: event.id, userId: user.userId }).limit(1).get();
    const review = reviewRes.data?.[0];
    if (!review) return failure("NOT_FOUND", "未找到复盘记录");
    const ai = aiService.generateDailyReview(review);
    await db.collection("daily_reviews").doc(review._id).update({ ...ai, status: "generated", updatedAt: now() });
    return success({ ...review, ...ai, status: "generated" });
  } catch (error) {
    return failure(error, "生成 AI 复盘失败");
  }
};
