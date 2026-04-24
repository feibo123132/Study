const { getDb } = require("../_shared/db");
const { requireUser } = require("../_shared/auth");
const { success, failure } = require("../_shared/response");
const aiService = require("../_shared/aiService");

exports.main = async (event = {}, context) => {
  try {
    const db = getDb();
    const user = await requireUser(event, context, db);
    const res = await db.collection("mistakes").where({ _id: event.id, userId: user.userId, isDeleted: false }).limit(1).get();
    const mistake = res.data?.[0];
    if (!mistake) return failure("NOT_FOUND", "未找到错题");
    return success(aiService.generateSimilarQuestion({ mistake }));
  } catch (error) {
    return failure(error, "生成同类题失败");
  }
};
