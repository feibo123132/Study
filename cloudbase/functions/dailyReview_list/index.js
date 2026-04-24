const { getDb } = require("../_shared/db");
const { requireUser } = require("../_shared/auth");
const { success, failure } = require("../_shared/response");

exports.main = async (event = {}, context) => {
  try {
    const db = getDb();
    const user = await requireUser(event, context, db);
    const query = { userId: user.userId };
    const res = await db.collection("daily_reviews").where(query).orderBy("date", "desc").limit(event.limit || 50).get();
    return success(res.data || []);
  } catch (error) {
    return failure(error, "获取每日复盘列表失败");
  }
};
