@echo off
setlocal

set "PROJECT_DIR=%~dp0"

cd /d "%PROJECT_DIR%"

echo === 薄荷工坊 / Mint Atelier ===
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found. Please install Node.js first:
  echo https://nodejs.org/
  echo.
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo npm was not found. Please install Node.js first:
  echo https://nodejs.org/
  echo.
pause
exit /b 1
)

echo Platform: Windows
echo.
echo /!\ 本地 CLI 默认路径为 macOS 路径，在 Windows 上需要手动配置。
echo.
echo 配置方式（二选一）：
echo 1. 将 CODEX_CLI_PATH 和 XHS_CLI_COMMAND 设为系统环境变量
echo 2. 在此批处理文件顶部 set 命令前添加：
echo    set "CODEX_CLI_PATH=C:\path\to\codex.exe"
echo    set "XHS_CLI_COMMAND=C:\path\to\xhs.exe"
echo.
echo 如果未安装本地 CLI，请在浏览器中切换为「云端 API」路线。
echo 按 Enter 继续启动，或关闭窗口取消...
pause >nul 2>nul

node scripts\start-fixed.mjs

echo.
pause
