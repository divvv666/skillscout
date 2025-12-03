@echo off
echo ========================================
echo Deploying SkillScout to Vercel
echo ========================================
echo.
echo Step 1: Authenticating with Vercel...
echo This will open your browser for login.
echo.
pause
vercel login
echo.
echo Step 2: Deploying to Vercel...
echo.
vercel --prod --yes
echo.
echo Done! Check the URL above!
pause

