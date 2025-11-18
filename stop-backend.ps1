# Stop all backend servers
Write-Host "================================================" -ForegroundColor Red
Write-Host " Stopping All Backend Servers" -ForegroundColor Red
Write-Host "================================================" -ForegroundColor Red
Write-Host ""

# Stop processes on ports
$ports = @(5000, 5001, 5002)

foreach ($port in $ports) {
    Write-Host "Checking port $port..." -ForegroundColor Yellow
    
    try {
        $connections = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
        
        if ($connections) {
            $processes = $connections | Select-Object -ExpandProperty OwningProcess -Unique
            
            foreach ($pid in $processes) {
                try {
                    $proc = Get-Process -Id $pid -ErrorAction SilentlyContinue
                    if ($proc) {
                        Write-Host "  Killing '$($proc.ProcessName)' (PID: $pid)" -ForegroundColor Yellow
                        Stop-Process -Id $pid -Force -ErrorAction Stop
                        Write-Host "  [OK] Process $pid stopped" -ForegroundColor Green
                    }
                } catch {
                    Write-Host "  [WARN] Could not stop process $pid" -ForegroundColor Red
                }
            }
        } else {
            Write-Host "  No processes found on port $port" -ForegroundColor Gray
        }
    } catch {
        Write-Host "  No processes found on port $port" -ForegroundColor Gray
    }
}

Write-Host ""
Write-Host "Done!" -ForegroundColor Green
Write-Host ""
