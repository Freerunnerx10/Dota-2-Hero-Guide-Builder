@echo off
rem Shows what an update would change, without writing anything.
cd /d "%~dp0"
call npm run update -- --dry-run %*
echo.
pause
