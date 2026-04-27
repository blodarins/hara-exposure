@echo off
title HARA Exposure - Quick Start
color 0B

cd /d "%~dp0"

echo.
echo ========================================
echo   HARA Exposure - Quick Start
echo ========================================
echo.
echo Starting server...
echo Open: http://localhost:3000
echo.

start "" "http://localhost:3000"

call npm run server

pause
