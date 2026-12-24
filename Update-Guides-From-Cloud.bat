@echo off
rem Gets the latest tool, uses the daily cloud build's game data and stats, updates every installed guide and adds guides for new heroes and positions. Close Dota 2 first.
rem Runs inside one block, and the code update runs from a copy, so git pull can safely change these files.
cd /d "%~dp0"
(
  copy /y "scripts\get-latest-code.cmd" "%TEMP%\dota-guides-get-code.cmd" >nul && call "%TEMP%\dota-guides-get-code.cmd" && call npm run update -- --cloud --add-new-positions %*
  if exist "output\preview\index.html" start "" "output\preview\index.html"
  echo.
  pause
  exit /b
)
