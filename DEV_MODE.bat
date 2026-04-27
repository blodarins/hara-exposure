@echo off
title HARA Exposure - Development Mode
color 0E

cd /d "%~dp0"

echo.
echo ========================================
echo   HARA Exposure - Development Mode
echo   Frontend: http://localhost:3000 (Vite)
echo   Backend: http://localhost:3000/api
echo ========================================
echo.

REM Открыть браузер
start "" "http://localhost:3000"

REM Запустить dev сервер (с hot reload)
call npm run dev

pause
