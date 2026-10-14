@echo off
rem Updates every guide in your Steam guides folder. Close Dota 2 first.
cd /d "%~dp0"
call npm run update -- %*
echo.
pause
