@echo off
rem Updates every guide in your Steam guides folder. Close Dota 2 first.
cd /d "%~dp0"
call npm run update -- %*
if exist "output\preview\index.html" start "" "output\preview\index.html"
echo.
pause
