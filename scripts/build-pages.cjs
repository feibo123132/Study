const { spawnSync } = require("node:child_process");

const isWindows = process.platform === "win32";
const npmCommand = isWindows ? "npm.cmd" : "npm";

const result = spawnSync(npmCommand, ["run", "build", "--workspace", "frontend"], {
  stdio: "inherit",
  shell: isWindows,
  env: {
    ...process.env,
    GITHUB_PAGES: "true",
    NEXT_PUBLIC_USE_MOCK: process.env.NEXT_PUBLIC_USE_MOCK || "true"
  }
});

if (result.error) {
  console.error(result.error);
  process.exit(1);
}

process.exit(typeof result.status === "number" ? result.status : 1);
