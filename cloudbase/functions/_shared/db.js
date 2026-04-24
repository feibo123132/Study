let app;
let db;

function getApp() {
  if (app) return app;
  const cloudbase = require("@cloudbase/node-sdk");
  app = cloudbase.init({
    env: process.env.CLOUDBASE_ENV_ID || cloudbase.SYMBOL_CURRENT_ENV
  });
  return app;
}

function getDb() {
  if (db) return db;
  db = getApp().database();
  return db;
}

function now() {
  return new Date().toISOString();
}

async function safeGet(collection, where = {}, limit = 100) {
  const dbInstance = getDb();
  const res = await dbInstance.collection(collection).where(where).limit(limit).get();
  return res.data || [];
}

module.exports = { getApp, getDb, now, safeGet };
