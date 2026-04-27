@echo off
title HARA Exposure - Starting...
color 0A

echo.
echo ========================================
echo   HARA Exposure Application
echo   Starting Server and Frontend...
echo ========================================
echo.

REM Проверка наличия Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Node.js not found!
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

REM Переход в директорию проекта
cd /d "%~dp0"

echo [1/3] Installing dependencies...
call npm install --silent

if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo [2/3] Building frontend...
call npm run build --silent

if %ERRORLEVEL% NEQ 0 (
    echo [ERROR] Failed to build frontend
    pause
    exit /b 1
)

echo.
echo [3/3] Starting server...
echo.
echo ========================================
echo   Server will start on port 3000
echo   Open: http://localhost:3000
echo ========================================
echo.
echo Press Ctrl+C to stop the server
echo.

REM Запуск сервера
call npm run server

pause
