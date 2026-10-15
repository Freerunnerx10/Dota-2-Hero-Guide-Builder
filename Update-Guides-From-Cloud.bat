@echo off
rem Installs today's guides from the daily cloud build on GitHub (no stats pull on this PC). Close Dota 2 first.
cd /d "%~dp0"
call npm run update -- --cloud %*
if exist "output\preview\index.html" start "" "output\preview\index.html"
echo.
pause
