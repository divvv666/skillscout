@echo off
echo ========================================
echo Push SkillScout to GitHub
echo ========================================
echo.
echo Step 1: Create GitHub repo at https://github.com/new
echo         Name: skillscout
echo         Don't initialize with README
echo.
echo Step 2: After creating, enter your GitHub username:
set /p GITHUB_USER="Enter your GitHub username: "
echo.
echo Step 3: Pushing to GitHub...
git remote add origin https://github.com/%GITHUB_USER%/skillscout.git
git push -u origin main
echo.
echo Done! Now go to Vercel and import from GitHub!
pause

