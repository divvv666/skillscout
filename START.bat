@echo off
echo ========================================
echo SkillScout - Starting Development Server
echo ========================================
echo.

echo Step 1: Installing dependencies...
call npm install

if %errorlevel% neq 0 (
    echo.
    echo ERROR: npm install failed!
    echo Make sure Node.js is installed and restart your terminal.
    pause
    exit /b 1
)

echo.
echo Step 2: Starting development server...
echo.
echo Your app will be available at: http://localhost:3000
echo Press Ctrl+C to stop the server
echo.

call npm run dev

pause

