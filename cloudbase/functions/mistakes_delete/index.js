const { getDb, now } = require("../_shared/db");
const { requireUser } = require("../_shared/auth");
const { success, failure } = require("../_shared/response");

exports.main = async (event = {}, context) => {
  try {
    const db = getDb();
    const user = await requireUser(event, context, db);
    if (!event.id) return failure("MISSING_ID", "缺少错题 ID");
    const exists = await db.collection("mistakes").where({ _id: event.id, userId: user.userId }).limit(1).get();
    if (!exists.data?.[0]) return failure("NOT_FOUND", "未找到错题");
    await db.collection("mistakes").doc(event.id).update({ isDeleted: true, updatedAt: now() });
    return success({ id: event.id, isDeleted: true });
  } catch (error) {
    return failure(error, "删除错题失败");
  }
};
