@echo off
title HARA Exposure - Stop All
color 0C

echo.
echo ========================================
echo   Stopping HARA Exposure...
echo ========================================
echo.

REM Остановить все процессы Node.js
taskkill /F /IM node.exe >nul 2>&1

if %ERRORLEVEL% EQU 0 (
    echo [OK] All Node.js processes stopped
) else (
    echo [INFO] No Node.js processes running
)

echo.
echo Done!
timeout /t 3 >nul
