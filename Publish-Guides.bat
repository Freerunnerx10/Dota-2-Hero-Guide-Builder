@echo off
rem Publishes your Dota 2 guides one after another by clicking through Dota's Guides page. See scripts\publish-guides.ps1.
rem In Dota 2 open Guides, My Guides, and select the first guide to publish before starting.
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "scripts\publish-guides.ps1" %*
echo.
pause
