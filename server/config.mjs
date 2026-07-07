// 薄荷工坊 — 集中配置模块
// 提供平台感知的默认路径，支持环境变量覆盖。
// 平台：darwin（macOS）、win32（Windows）、linux 及其他

import { platform } from "node:os";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

// ─── 项目根目录 ───────────────────────────────────────────
// 相对于本文件两层上级（server/config.mjs → server/ → repo root）
const __filename = fileURLToPath(import.meta.url);
export const repoRoot = path.resolve(path.dirname(__filename), "..");

// ─── 平台检测 ─────────────────────────────────────────────
const currentPlatform = platform();

function detectDefaults() {
  if (currentPlatform === "darwin") {
    return {
      codexCliPath: "/opt/homebrew/bin/codex",
      xhsCliCommand: "/Users/ice/.local/bin/xhs",
      xhsCookieSource: "none",
    };
  }

  // Windows 和 Linux — 依赖 PATH 中的同名命令
  return {
    codexCliPath: "codex",
    xhsCliCommand: "xhs",
    xhsCookieSource: "none",
  };
}

const defaults = detectDefaults();
const platformName =
  currentPlatform === "darwin" ? "macOS" :
  currentPlatform === "win32" ? "Windows" :
  currentPlatform === "linux" ? "Linux" :
  currentPlatform;

// ─── 导出配置 ─────────────────────────────────────────────
export const config = {
  /** Codex CLI 可执行文件路径 */
  codexCliPath: process.env.CODEX_CLI_PATH || defaults.codexCliPath,
  /** xhs CLI 可执行文件路径 */
  xhsCliCommand: process.env.XHS_CLI_COMMAND || defaults.xhsCliCommand,
  /** xhs CLI Cookie 来源 */
  xhsCookieSource: process.env.XHS_COOKIE_SOURCE || defaults.xhsCookieSource,
  /** 当前操作系统 */
  platform: currentPlatform,
  /** 可读平台名 */
  platformName,
  /** 是否为 Windows */
  isWindows: currentPlatform === "win32",
  /** 是否为 macOS */
  isMacOS: currentPlatform === "darwin",
};

// ─── 可执行文件可用性检查 ──────────────────────────────────
export function checkCliAvailable(cliPath) {
  if (!cliPath || !cliPath.trim()) {
    return `CLI 路径为空。请设置环境变量 CODEX_CLI_PATH。`;
  }
  if (!config.isWindows) {
    if (!cliPath.includes("/") && !cliPath.includes("\\")) {
      return null; // 纯命令名，依赖 PATH
    }
    if (!existsSync(cliPath)) {
      return `未找到 CLI 可执行文件：${cliPath}。请检查环境变量。`;
    }
  }
  return null;
}

// ─── 环境变量摘要 ──────────────────────────────────────────
export function envSummary() {
  const lines = [
    `平台：${config.platformName} (${config.platform})`,
    `项目根目录：${repoRoot}`,
    `CODEX_CLI_PATH：${config.codexCliPath}${config.codexCliPath === defaults.codexCliPath ? "（默认）" : "（已覆盖）"}`,
    `XHS_CLI_COMMAND：${config.xhsCliCommand}${config.xhsCliCommand === defaults.xhsCliCommand ? "（默认）" : "（已覆盖）"}`,
    `XHS_COOKIE_SOURCE：${config.xhsCookieSource}`,
  ];
  return lines.join("\n");
}
