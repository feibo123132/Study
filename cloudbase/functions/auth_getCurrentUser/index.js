const { getDb } = require("../_shared/db");
const { requireUser } = require("../_shared/auth");
const { success, failure } = require("../_shared/response");

exports.main = async (event, context) => {
  try {
    const user = await requireUser(event, context, getDb());
    return success(user);
  } catch (error) {
    return failure(error, "获取当前用户失败");
  }
};
