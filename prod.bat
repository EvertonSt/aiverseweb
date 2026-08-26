@echo off
title AIVerseWeb production preview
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

echo Building production site ^(1-2 minutes^)...
call npm run build
if errorlevel 1 (
  echo.
  echo Build failed. Read the output above.
  pause
  exit /b 1
)

echo Building search index...
call npm run index

echo Starting preview server...
start "AIVerseWeb preview" cmd /k npm run preview

powershell -NoProfile -Command "for($i=0;$i -lt 60;$i++){try{Invoke-WebRequest 'http://localhost:4321' -UseBasicParsing -TimeoutSec 1 | Out-Null; break}catch{Start-Sleep -Seconds 1}}; Start-Process 'http://localhost:4321'"

echo.
echo Browser opened at http://localhost:4321 (production build with search).
echo Close the "AIVerseWeb preview" window to stop it.
timeout /t 4 >nul
