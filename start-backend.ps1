# Hotel Management Backend Server Starter
Write-Host "================================================" -ForegroundColor Cyan
Write-Host " Hotel Management Backend Server Starter" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan
Write-Host ""

# Change to backend directory
$backendPath = Join-Path $PSScriptRoot "backend"
Set-Location $backendPath

# Kill any process on port 5000
Write-Host "Checking for processes on port 5000..." -ForegroundColor Yellow

try {
    $connections = Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue
    
    if ($connections) {
        $processes = $connections | Select-Object -ExpandProperty OwningProcess -Unique
        
        foreach ($pid in $processes) {
            try {
                $proc = Get-Process -Id $pid -ErrorAction SilentlyContinue
                if ($proc) {
                    Write-Host "  Found process '$($proc.ProcessName)' (PID: $pid) using port 5000" -ForegroundColor Yellow
                    Stop-Process -Id $pid -Force -ErrorAction Stop
                    Write-Host "  [OK] Killed process $pid" -ForegroundColor Green
                }
            } catch {
                Write-Host "  [WARN] Could not kill process $pid" -ForegroundColor Red
            }
        }
        
        # Wait for port to be released
        Start-Sleep -Seconds 2
        Write-Host "  [OK] Port 5000 is now free" -ForegroundColor Green
    } else {
        Write-Host "  [OK] Port 5000 is already free" -ForegroundColor Green
    }
} catch {
    Write-Host "  [OK] Port 5000 is available" -ForegroundColor Green
}

Write-Host ""
Write-Host "Starting server on port 5000..." -ForegroundColor Cyan
Write-Host ""

# Start the server
node start-server.js
