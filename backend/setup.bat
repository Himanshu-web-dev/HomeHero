@echo off
REM ============================================
REM Setup Script for HomeHero Backend (Windows)
REM ============================================

echo.
echo 🚀 HomeHero Backend Setup
echo ========================
echo.

REM Check Node.js
echo ✓ Checking Node.js...
node --version
echo.

REM Check npm
echo ✓ Checking npm...
npm --version
echo.

REM Install dependencies
echo ✓ Installing dependencies...
npm install
echo.

REM Create logs directory
echo ✓ Creating logs directory...
if not exist logs mkdir logs
echo.

REM Create uploads directory
echo ✓ Creating uploads directory...
if not exist uploads mkdir uploads
echo.

REM Copy .env.example to .env if it doesn't exist
if not exist .env (
  echo ✓ Creating .env file...
  copy .env.example .env
  echo   ⚠️  Please update .env with your configuration
) else (
  echo ✓ .env file already exists
)
echo.

echo.
echo ✅ Setup complete^!
echo.
echo 📝 Next steps:
echo 1. Update .env with your configuration
echo 2. Ensure MongoDB is running
echo 3. Run: npm run dev
echo.
echo 📖 Documentation: README.md
echo.

pause
