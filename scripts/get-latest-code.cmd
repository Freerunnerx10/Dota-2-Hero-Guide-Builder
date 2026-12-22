@echo off
rem Gets the latest version of the tool before an update (called by the Update and Preview .bat files).
rem Files the tool writes itself (game data and generated guides) are put back first, so they can't block the pull.
rem Your own changes to other files are kept: if they clash with the update, it stops and lists them.
where git >nul 2>nul
if errorlevel 1 (
  echo git was not found, so the tool's code was not updated. Carrying on with this version.
  exit /b 0
)
echo === Getting the latest version of the tool ===
set "LOCK_BEFORE="
for /f %%h in ('git rev-parse HEAD:package-lock.json 2^>nul') do set "LOCK_BEFORE=%%h"
git checkout -- knowledge/game output 2>nul
git pull --ff-only
if errorlevel 1 (
  echo.
  echo Stopped: the tool's code could not be updated ^(git pull failed^). Files changed on this PC:
  git status --short
  echo Undo or commit those changes, then run this again.
  exit /b 1
)
set "LOCK_AFTER="
for /f %%h in ('git rev-parse HEAD:package-lock.json 2^>nul') do set "LOCK_AFTER=%%h"
if not "%LOCK_BEFORE%"=="%LOCK_AFTER%" (
  echo The tool's packages changed: installing them.
  call npm ci
  if errorlevel 1 (
    echo Stopped: npm ci failed.
    exit /b 1
  )
)
exit /b 0
