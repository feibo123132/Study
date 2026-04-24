const { getDb, now } = require("../_shared/db");
const { requireUser } = require("../_shared/auth");
const { success, failure } = require("../_shared/response");

exports.main = async (event = {}, context) => {
  try {
    const db = getDb();
    const user = await requireUser(event, context, db);
    const payload = event.payload || {};
    const data = { ...payload, userId: user.userId, isDeleted: payload.isDeleted ?? false, updatedAt: now() };
    delete data._id;
    if (payload._id) {
      await db.collection("mistakes").doc(payload._id).update(data);
      return success({ _id: payload._id, ...data });
    }
    const res = await db.collection("mistakes").add({ ...data, createdAt: now() });
    return success({ _id: res.id, ...data });
  } catch (error) {
    return failure(error, "保存错题失败");
  }
};
