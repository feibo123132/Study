const { now } = require("./db");

const MOCK_USER = {
  userId: "mock-user-001",
  openid: "mock-openid",
  nickname: "医学生",
  avatarUrl: "",
  role: "student"
};

function getAuthIdentity(event = {}, context = {}) {
  const openid = context.OPENID || context.openId || event.openid || "";
  const userId = event.userId || (openid ? `tcb-${openid}` : MOCK_USER.userId);
  return {
    userId,
    openid: openid || MOCK_USER.openid
  };
}

async function requireUser(event, context, db) {
  const identity = getAuthIdentity(event, context);
  if (!db) {
    return { ...MOCK_USER, ...identity };
  }

  const users = db.collection("users");
  const existed = await users.where({ userId: identity.userId }).limit(1).get();
  if (existed.data && existed.data[0]) {
    return existed.data[0];
  }

  const user = {
    userId: identity.userId,
    openid: identity.openid,
    nickname: identity.userId === MOCK_USER.userId ? MOCK_USER.nickname : "医学生",
    avatarUrl: "",
    role: "student",
    createdAt: now(),
    updatedAt: now()
  };
  await users.add(user);
  return user;
}

module.exports = { MOCK_USER, getAuthIdentity, requireUser };
