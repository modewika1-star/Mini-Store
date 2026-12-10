$ErrorActionPreference = 'Stop'

Write-Host "`n=====================================" -ForegroundColor Cyan
Write-Host "        MINI STORE - SETUP" -ForegroundColor White
Write-Host "=====================================`n" -ForegroundColor Cyan

$node = Get-Command node -ErrorAction SilentlyContinue
$npm = Get-Command npm -ErrorAction SilentlyContinue

if (-not $node -or -not $npm) {
  Write-Host 'Node.js and npm are required. Install the current LTS version from https://nodejs.org/ and run this script again.' -ForegroundColor Red
  exit 1
}

$nodeVersion = (node -p "process.versions.node").Trim()
$parsedNodeVersion = [version]($nodeVersion -replace '[-+].*$', '')
if ($parsedNodeVersion -lt [version]'20.9.0') {
  Write-Host "Node.js 20.9 or newer is required. Detected: $nodeVersion" -ForegroundColor Red
  exit 1
}

Set-Location $PSScriptRoot

if (-not (Test-Path '.env.local')) {
  Copy-Item '.env.example' '.env.local'
  Write-Host 'Created .env.local from .env.example.' -ForegroundColor Green
}

if (-not (Test-Path 'node_modules')) {
  Write-Host "`nInstalling project dependencies..." -ForegroundColor Cyan
  npm install
  if ($LASTEXITCODE -ne 0) { throw 'npm install failed. Check your internet connection and try again.' }
} else {
  Write-Host 'Dependencies already exist. Skipping installation.' -ForegroundColor DarkGray
}

Write-Host "`nStarting Mini Store at http://localhost:3000 ...`n" -ForegroundColor Green
npm run dev
