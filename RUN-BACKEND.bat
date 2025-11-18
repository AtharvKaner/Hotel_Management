@echo off
title Hotel Management Backend Server
color 0A

echo ================================================
echo  Hotel Management Backend Server
echo ================================================
echo.

cd /d "%~dp0backend"

echo Starting server with auto port cleanup...
echo.

node start-server.js

if errorlevel 1 (
    echo.
    echo ERROR: Failed to start server!
    echo.
    pause
    exit /b 1
)
