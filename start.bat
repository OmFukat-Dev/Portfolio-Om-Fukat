@echo off
cd /d "%~dp0"
node_modules\.bin\vite.cmd --config vite.config.dev.ts
pause
