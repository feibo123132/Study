const { getDb } = require("../_shared/db");
const { requireUser } = require("../_shared/auth");
const { success, failure } = require("../_shared/response");

exports.main = async (event = {}, context) => {
  try {
    const db = getDb();
    const user = await requireUser(event, context, db);
    const where = { userId: user.userId };
    if (event.subjectId) where.subjectId = event.subjectId;
    if (event.chapterId) where.chapterId = event.chapterId;
    if (event.masteryLevel) where.masteryLevel = event.masteryLevel;
    const res = await db.collection("knowledge_points").where(where).limit(event.limit || 200).get();
    let data = res.data || [];
    if (event.keyword) data = data.filter((item) => JSON.stringify(item).includes(event.keyword));
    return success(data);
  } catch (error) {
    return failure(error, "获取知识点列表失败");
  }
};
