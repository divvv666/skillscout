@echo off
echo ========================================
echo Starting SkillScout Development Server
echo ========================================
echo.
echo This will start the server on http://localhost:3000
echo.
echo IMPORTANT: Keep this window open while using the app!
echo Press Ctrl+C to stop the server
echo.
echo Starting server...
echo.

cd /d "%~dp0"
npm run dev

pause

