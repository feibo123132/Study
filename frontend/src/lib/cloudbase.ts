import type { ApiResult } from "./types";

export const useMock = process.env.NEXT_PUBLIC_USE_MOCK !== "false";
export const cloudbaseEnvId = process.env.NEXT_PUBLIC_CLOUDBASE_ENV_ID ?? "";

let appPromise: Promise<any> | null = null;

async function getCloudbaseApp() {
  if (typeof window === "undefined") {
    throw new Error("CloudBase JS SDK 只能在浏览器端初始化");
  }
  if (!cloudbaseEnvId) {
    throw new Error("缺少 NEXT_PUBLIC_CLOUDBASE_ENV_ID");
  }
  if (!appPromise) {
    appPromise = import("@cloudbase/js-sdk").then(async (mod) => {
      const cloudbase = mod.default;
      const app = cloudbase.init({ env: cloudbaseEnvId });
      const auth = app.auth();
      const state = await auth.getLoginState();
      if (!state) {
        await auth.anonymousAuthProvider().signIn();
      }
      return app;
    });
  }
  return appPromise;
}

export async function callFunction<T>(name: string, data?: Record<string, unknown>): Promise<ApiResult<T>> {
  if (useMock || !cloudbaseEnvId) {
    return {
      success: false,
      error: "MOCK_MODE",
      message: "当前处于 mock 模式，未调用 CloudBase"
    };
  }

  try {
    const app = await getCloudbaseApp();
    const result = await app.callFunction({ name, data: data ?? {} });
    return result.result as ApiResult<T>;
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "CloudBase 调用失败",
      message: "已自动回退到 mock 数据"
    };
  }
}
