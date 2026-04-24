const { getDb } = require("../_shared/db");
const { requireUser } = require("../_shared/auth");
const { success, failure } = require("../_shared/response");

exports.main = async (event = {}, context) => {
  try {
    const db = getDb();
    const user = await requireUser(event, context, db);
    const where = event.id ? { _id: event.id, userId: user.userId } : { userId: user.userId, date: event.date || new Date().toISOString().slice(0, 10) };
    const res = await db.collection("daily_reviews").where(where).limit(1).get();
    return success(res.data?.[0] || null);
  } catch (error) {
    return failure(error, "获取每日复盘失败");
  }
};
