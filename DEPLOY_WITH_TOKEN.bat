@echo off
echo ========================================
echo Deploy SkillScout to Vercel
echo ========================================
echo.
echo Step 1: Get your Vercel token
echo Go to: https://vercel.com/account/tokens
echo Create a token and paste it below:
echo.
set /p VERCEL_TOKEN="Paste your Vercel token here: "
echo.
echo Step 2: Setting token and deploying...
set VERCEL_TOKEN=%VERCEL_TOKEN%
vercel --token %VERCEL_TOKEN% --prod --yes
echo.
echo Done! Check the URL above!
pause

