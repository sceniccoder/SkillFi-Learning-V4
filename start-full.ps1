# SkillFi Quick Start Script
# This script helps you set up and run SkillFi with all features working

Write-Host "🚀 SkillFi - Production-Grade Platform Setup" -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "✓ Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "  Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "  ✗ Node.js not found. Please install Node.js from nodejs.org" -ForegroundColor Red
    exit 1
}

# Check if dependencies are installed
Write-Host ""
Write-Host "✓ Checking dependencies..." -ForegroundColor Yellow
if (-Not (Test-Path "node_modules")) {
    Write-Host "  Installing dependencies..." -ForegroundColor Yellow
    npm install
    Write-Host "  ✓ Dependencies installed" -ForegroundColor Green
} else {
    Write-Host "  ✓ Dependencies already installed" -ForegroundColor Green
}

# Check for .env.local file
Write-Host ""
Write-Host "✓ Checking environment configuration..." -ForegroundColor Yellow
if (-Not (Test-Path ".env.local")) {
    Write-Host "  ⚠ .env.local file not found" -ForegroundColor Yellow
    Write-Host "  Creating .env.local from template..." -ForegroundColor Yellow
    Copy-Item ".env.example" -Destination ".env.local"
    Write-Host "  ✓ Created .env.local file" -ForegroundColor Green
    Write-Host ""
    Write-Host "  📝 IMPORTANT: You need to configure your database!" -ForegroundColor Red
    Write-Host "     Edit .env.local and set your DATABASE_URL" -ForegroundColor Red
    Write-Host ""
    Write-Host "     Two options:" -ForegroundColor Cyan
    Write-Host "     1. Supabase (recommended - no installation):" -ForegroundColor Cyan
    Write-Host "        - Go to supabase.com" -ForegroundColor White
    Write-Host "        - Create free project" -ForegroundColor White
    Write-Host "        - Run database/schema.sql in SQL Editor" -ForegroundColor White
    Write-Host "        - Run database/seed.sql in SQL Editor" -ForegroundColor White
    Write-Host "        - Get connection string from Settings → Database" -ForegroundColor White
    Write-Host ""
    Write-Host "     2. Local PostgreSQL:" -ForegroundColor Cyan
    Write-Host "        - Install PostgreSQL (choco install postgresql)" -ForegroundColor White
    Write-Host "        - Run: psql -U postgres -d skillfi_db -f database/schema.sql" -ForegroundColor White
    Write-Host "        - Run: psql -U postgres -d skillfi_db -f database/seed.sql" -ForegroundColor White
    Write-Host ""
    
    $continue = Read-Host "Press Enter after configuring DATABASE_URL (or Ctrl+C to exit)"
} else {
    Write-Host "  ✓ .env.local file exists" -ForegroundColor Green
}

# Display database setup status
Write-Host ""
Write-Host "📊 Database Setup" -ForegroundColor Yellow
Write-Host "   Schema file: database/schema.sql" -ForegroundColor White
Write-Host "   Seed file: database/seed.sql" -ForegroundColor White
Write-Host "   Documentation: database/README.md" -ForegroundColor White

# Display demo credentials
Write-Host ""
Write-Host "🔑 Demo Login Credentials" -ForegroundColor Yellow
Write-Host "   Password for all accounts: password123" -ForegroundColor White
Write-Host ""
Write-Host "   Students:" -ForegroundColor Cyan
Write-Host "   • priya.sharma@dtu.ac.in" -ForegroundColor White
Write-Host "   • arjun.mehta@iitb.ac.in" -ForegroundColor White
Write-Host ""
Write-Host "   Placement Cells:" -ForegroundColor Cyan
Write-Host "   • placement@dtu.ac.in" -ForegroundColor White
Write-Host "   • placement@iitb.ac.in" -ForegroundColor White
Write-Host ""
Write-Host "   Recruiters:" -ForegroundColor Cyan
Write-Host "   • hiring@techcorp.com" -ForegroundColor White
Write-Host "   • hr@innovate.io" -ForegroundColor White

# Start the development server
Write-Host ""
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host "🚀 Starting SkillFi Development Server..." -ForegroundColor Cyan
Write-Host "=============================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "   Local: http://localhost:3000" -ForegroundColor Green
Write-Host "   Login: http://localhost:3000/auth/login" -ForegroundColor Green
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

npm run dev
