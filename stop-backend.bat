@echo off
echo ================================================
echo  Stopping All Backend Servers
echo ================================================
echo.

echo Killing all node processes on port 5000...
for /f "tokens=5" %%a in ('netstat -aon ^| find ":5000" ^| find "LISTENING"') do (
    echo Killing process %%a
    taskkill /F /PID %%a
)

echo.
echo Done!
pause
