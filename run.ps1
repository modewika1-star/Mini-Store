$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
if (-not (Test-Path 'node_modules')) {
  Write-Host 'Dependencies are missing. Run .\setup.ps1 first.' -ForegroundColor Yellow
  exit 1
}
npm run dev
