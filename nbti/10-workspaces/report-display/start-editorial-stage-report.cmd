@echo off
setlocal

set "ROOT=%~dp0"
set "URL=http://127.0.0.1:4173/60-design-workspaces/editorial-stage-report/web/index.html"

cd /d "%ROOT%"

where node >nul 2>nul
if errorlevel 1 (
  echo [NBti] Node.js was not found. Please install Node.js first.
  pause
  exit /b 1
)

if not exist "%ROOT%node_modules\gsap\dist\gsap.min.js" (
  echo [NBti] Installing dependencies...
  call npm.cmd install
  if errorlevel 1 (
    echo [NBti] npm install failed.
    pause
    exit /b 1
  )
)

echo [NBti] Opening Editorial Stage Report...
start "" "%URL%"
echo [NBti] Local server: %URL%
echo [NBti] Press Ctrl+C in this window to stop.

node "%ROOT%scripts\start-editorial-stage-report.mjs"

endlocal
