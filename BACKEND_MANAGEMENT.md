# Backend Server Management

## Quick Start Scripts

### Option 1: PowerShell (Recommended for Windows)
```powershell
# Start the server (auto-kills port conflicts)
.\start-backend.ps1

# Stop the server
.\stop-backend.ps1
```

### Option 2: Batch Files
```cmd
# Start the server
start-backend.bat

# Stop the server
stop-backend.bat
```

### Option 3: NPM Commands
```bash
# Start with auto port cleanup
cd backend
npm start

# Start without cleanup (direct)
npm run start:direct

# Development mode with auto-reload
npm run dev

# Stop all node processes
npm run stop

# Restart server
npm run restart
```

## What These Scripts Do

### start-backend.ps1 / start-backend.bat
- ✅ Checks if port 5000 is in use
- ✅ Automatically kills any process using port 5000
- ✅ Waits for port to be released
- ✅ Starts the backend server
- ✅ Shows clear status messages

### stop-backend.ps1 / stop-backend.bat
- ✅ Finds all processes using ports 5000, 5001, 5002
- ✅ Forcefully stops them
- ✅ Cleans up any lingering backend processes

### start-server.js
- ✅ Programmatically checks and clears port 5000
- ✅ Works cross-platform (Windows, Mac, Linux)
- ✅ Handles graceful shutdown on Ctrl+C
- ✅ Shows detailed startup information

## Troubleshooting

### Port Already in Use Error
If you get "Port 5000 is already in use", run:
```powershell
.\stop-backend.ps1
```
Then start again:
```powershell
.\start-backend.ps1
```

### Permission Denied
If you get permission errors on Windows:
1. Right-click PowerShell
2. Select "Run as Administrator"
3. Run the script again

### PowerShell Execution Policy Error
If you get "cannot be loaded because running scripts is disabled":
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

## Manual Port Cleanup

### Windows PowerShell
```powershell
# Find process on port 5000
Get-NetTCPConnection -LocalPort 5000 | Select-Object -ExpandProperty OwningProcess

# Kill specific process (replace PID)
Stop-Process -Id <PID> -Force

# Kill all node processes
Stop-Process -Name node -Force
```

### Windows Command Prompt
```cmd
# Find process on port 5000
netstat -ano | findstr :5000

# Kill specific process (replace PID)
taskkill /F /PID <PID>

# Kill all node processes
taskkill /F /IM node.exe
```

## Environment Variables

Create a `.env` file in the backend directory:
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_USER=hotel_admin
DB_PASSWORD=hotel123
DB_NAME=hotel_management_system
```

## Server Features

The server now includes:
- ✅ Automatic port fallback (tries 5001, 5002, etc. if 5000 is busy)
- ✅ Graceful error handling
- ✅ Automatic port cleanup on startup
- ✅ Clear status messages
- ✅ Cross-platform support

## Starting Multiple Services

To run both backend and frontend:

**Terminal 1 (Backend):**
```powershell
.\start-backend.ps1
```

**Terminal 2 (Frontend):**
```powershell
cd project
npm run dev
```
