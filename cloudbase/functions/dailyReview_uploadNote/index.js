const { getDb, now } = require("../_shared/db");
const { requireUser } = require("../_shared/auth");
const { success, failure } = require("../_shared/response");

exports.main = async (event = {}, context) => {
  try {
    const db = getDb();
    const user = await requireUser(event, context, db);
    const payload = event.payload || {};
    const note = {
      userId: user.userId,
      dailyReviewId: payload.dailyReviewId,
      fileId: payload.fileId,
      fileUrl: payload.fileUrl,
      fileType: payload.fileType,
      originalFilename: payload.originalFilename,
      ocrText: "",
      aiExtractedSummary: "",
      processingStatus: payload.processingStatus || "pending",
      createdAt: now()
    };
    const res = await db.collection("uploaded_notes").add(note);
    return success({ _id: res.id, ...note });
  } catch (error) {
    return failure(error, "保存上传笔记失败");
  }
};
