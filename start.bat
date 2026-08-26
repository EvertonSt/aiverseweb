@echo off
title AIVerseWeb launcher
cd /d "%~dp0"

where npm >nul 2>nul
if errorlevel 1 (
  echo npm not found. Install Node.js from https://nodejs.org first.
  pause
  exit /b 1
)

if not exist node_modules (
  echo First run - installing dependencies, this takes 1-3 minutes...
  call npm install
  if errorlevel 1 (
    echo.
    echo npm install failed. Read the output above.
    pause
    exit /b 1
  )
)

echo Starting AIVerseWeb...
start "AIVerseWeb dev server" cmd /k npm run dev

powershell -NoProfile -Command "for($i=0;$i -lt 60;$i++){try{Invoke-WebRequest 'http://localhost:4321' -UseBasicParsing -TimeoutSec 1 | Out-Null; break}catch{Start-Sleep -Seconds 1}}; Start-Process 'http://localhost:4321'"

echo.
echo Browser opened at http://localhost:4321
echo The site runs in the "AIVerseWeb dev server" window - close that window to stop it.
timeout /t 4 >nul
