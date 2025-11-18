@echo off
echo ================================================
echo  Hotel Management Backend Server Starter
echo ================================================
echo.

cd /d "%~dp0backend"

echo Checking for processes on port 5000...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":5000" ^| find "LISTENING"') do (
    echo Found process %%a using port 5000
    echo Killing process...
    taskkill /F /PID %%a >nul 2>&1
)

timeout /t 2 /nobreak >nul

echo.
echo Starting server...
echo.
node start-server.js

pause
