const { getDb } = require("../_shared/db");
const { requireUser } = require("../_shared/auth");
const { success, failure } = require("../_shared/response");

exports.main = async (event = {}, context) => {
  try {
    const db = getDb();
    const user = await requireUser(event, context, db);
    const page = Number(event.page || 1);
    const pageSize = Number(event.pageSize || 10);
    const where = { userId: user.userId, isDeleted: false };
    if (event.subjectId) where.subjectId = event.subjectId;
    if (event.chapterId) where.chapterId = event.chapterId;
    if (event.knowledgePointId) where.knowledgePointId = event.knowledgePointId;
    if (event.mistakeReason) where.mistakeReason = event.mistakeReason;
    if (event.masteryStatus) where.masteryStatus = event.masteryStatus;
    const query = db.collection("mistakes").where(where);
    const [countRes, dataRes] = await Promise.all([
      query.count(),
      query.orderBy("createdAt", "desc").skip((page - 1) * pageSize).limit(pageSize).get()
    ]);
    let items = dataRes.data || [];
    if (event.keyword) {
      items = items.filter((item) => JSON.stringify(item).includes(event.keyword));
    }
    return success({ items, total: countRes.total || items.length, page, pageSize });
  } catch (error) {
    return failure(error, "获取错题列表失败");
  }
};
