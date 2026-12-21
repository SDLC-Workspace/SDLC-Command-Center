# Local backup launcher for SDLC Command Center (Windows PowerShell)
# Starts backend (port 4000) and frontend (port 5173) in separate windows.
$ErrorActionPreference = 'Stop'
$RepoRoot = Split-Path -Parent $PSScriptRoot

Write-Host "Starting SDLC Command Center local backup..." -ForegroundColor Green
Start-Process powershell -ArgumentList @('-NoExit', '-Command', "Set-Location '$RepoRoot\backend'; npm run dev")
Start-Process powershell -ArgumentList @('-NoExit', '-Command', "Set-Location '$RepoRoot\frontend'; npm run dev")

Write-Host ""
Write-Host "  Frontend: http://localhost:5173"
Write-Host "  Backend:  http://localhost:4000/api/v1/health"
Write-Host "  DB ping:  http://localhost:4000/api/v1/health/db"
Write-Host ""
Write-Host "Close the two spawned terminal windows to stop the servers."
