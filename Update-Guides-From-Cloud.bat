@echo off
rem Gets the latest tool, then installs today's guides from the daily cloud build on GitHub (no stats pull on this PC). Close Dota 2 first.
rem Runs inside one block, and the code update runs from a copy, so git pull can safely change these files.
cd /d "%~dp0"
(
  copy /y "scripts\get-latest-code.cmd" "%TEMP%\dota-guides-get-code.cmd" >nul && call "%TEMP%\dota-guides-get-code.cmd" && call npm run update -- --cloud %*
  if exist "output\preview\index.html" start "" "output\preview\index.html"
  echo.
  pause
  exit /b
)
