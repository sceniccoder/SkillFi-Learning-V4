# SkillFi Platform - Quick Start Script

Write-Host "========================================" -ForegroundColor Red
Write-Host "   SkillFi Platform - Quick Start" -ForegroundColor White
Write-Host "========================================" -ForegroundColor Red
Write-Host ""

Write-Host "Where Employability Is Earned, Not Claimed." -ForegroundColor DarkGray
Write-Host ""

# Check if node_modules exists
if (-Not (Test-Path "node_modules")) {
    Write-Host "[1/3] Installing dependencies..." -ForegroundColor Yellow
    npm install
    Write-Host "✓ Dependencies installed!" -ForegroundColor Green
    Write-Host ""
} else {
    Write-Host "✓ Dependencies already installed" -ForegroundColor Green
    Write-Host ""
}

Write-Host "[2/3] Starting development server..." -ForegroundColor Yellow
Write-Host ""
Write-Host "The platform will open at: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Demo Routes:" -ForegroundColor White
Write-Host "  → Landing Page:     http://localhost:3000" -ForegroundColor Gray
Write-Host "  → Student Dashboard: http://localhost:3000/student" -ForegroundColor Gray
Write-Host "  → Placement Cell:    http://localhost:3000/placement" -ForegroundColor Gray
Write-Host "  → Recruiter:         http://localhost:3000/recruiter" -ForegroundColor Gray
Write-Host "  → Login:             http://localhost:3000/auth/login" -ForegroundColor Gray
Write-Host "  → Register:          http://localhost:3000/auth/register" -ForegroundColor Gray
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor DarkGray
Write-Host ""
Write-Host "[3/3] Running..." -ForegroundColor Yellow
Write-Host ""

npm run dev
