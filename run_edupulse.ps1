
Write-Host "Stopping existing servers..."

# Function to kill process on port
function Stop-PortProcess {
    param([int]$port)
    $connections = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
    if ($connections) {
        $pidsToKill = $connections | Select-Object -ExpandProperty OwningProcess -Unique
        foreach ($pidToKill in $pidsToKill) {
            try {
                Stop-Process -Id $pidToKill -Force -ErrorAction SilentlyContinue
                Write-Host "Stopped process $pidToKill on port $port"
            } catch {
                Write-Host "Could not stop process $pidToKill on port $port"
            }
        }
    }
}

Stop-PortProcess 8000
Stop-PortProcess 5173

Write-Host "Starting EduPulse Backend..."
$backendPath = Join-Path $PSScriptRoot "backend"
Set-Location $backendPath

# Venv handling
if (-not (Test-Path "venv")) {
    Write-Host "Creating virtual environment..."
    python -m venv venv
}

# Activate venv logic for the script's session (so we can use pip)
$venvScripts = Join-Path $backendPath "venv\Scripts"
$env:Path = "$venvScripts;$env:Path"

Write-Host "Installing backend requirements..."
pip install -r requirements.txt

Write-Host "Starting Uvicorn in a new window..."
# Launch backend in a new visible window
$backendCmd = "cd '$backendPath'; if (Test-Path 'venv') { .\venv\Scripts\activate }; uvicorn main:app --reload --port 8000"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "$backendCmd"

Write-Host "Starting EduPulse Frontend..."
$frontendPath = Join-Path $PSScriptRoot "frontend"
Set-Location $frontendPath

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing frontend dependencies..."
    npm install
}

Write-Host "Launching Vite Server in a new window..."
# Launch frontend in a new visible window
$frontendCmd = "cd '$frontendPath'; npm run dev -- --port 5173"
Start-Process powershell -ArgumentList "-NoExit", "-Command", "$frontendCmd"

Write-Host "------------------------------------------------"
Write-Host "EduPulse is starting in separate windows!"
Write-Host "Backend: http://localhost:8000"
Write-Host "Frontend: http://localhost:5173"
Write-Host "Keep this window open or close it, servers are in new windows."
Write-Host "------------------------------------------------"

# Keep window open slightly to show message
Start-Sleep -Seconds 5
