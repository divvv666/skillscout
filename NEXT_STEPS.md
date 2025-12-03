# Next Steps - Once Node.js is Installed

## Quick Start (3 Commands)

Once Node.js is installed and your terminal is restarted:

```bash
# 1. Navigate to project (if not already there)
cd C:\Users\divc\Desktop\skillscout

# 2. Install all dependencies
npm install

# 3. Start the development server
npm run dev
```

**OR** simply double-click `START.bat` file in the skillscout folder!

## What You'll See

After running `npm run dev`, you should see:

```
  ▲ Next.js 14.x.x
  - Local:        http://localhost:3000
  ✓ Ready in 2.5s
```

## Then Open Your Browser

Go to: **http://localhost:3000**

## Test Checklist

### ✅ Test 1: Landing Page
- Should see "SkillScout" logo and hero section
- Click "Upload Resume" button

### ✅ Test 2: Resume Upload
1. Go to `/upload` page
2. Upload a PDF file OR paste resume text
3. Click "Generate Job Recommendations"
4. **Expected**: See job matches, extracted skills, skills gaps

### ✅ Test 3: Profile Form
1. Go to `/profile` page
2. Fill out the form (all fields including visa status)
3. Click "Save Profile"
4. **Expected**: Alert saying "Profile saved successfully!"

### ✅ Test 4: Export Functions
1. After getting job recommendations
2. Click "Export JSON" - downloads JSON file
3. Click "Export TXT" - downloads text file
4. Click "Generate Email Draft" - downloads HTML + TXT email files

## Troubleshooting

### If `npm install` fails:
- Make sure Node.js is installed: https://nodejs.org/
- **Restart your terminal/PowerShell** after installing Node.js
- Try: `npm cache clean --force` then `npm install` again

### If `npm run dev` fails:
- Make sure you ran `npm install` first
- Check that you're in the correct folder: `C:\Users\divc\Desktop\skillscout`
- Look at the error message for specific issues

### If port 3000 is busy:
- Next.js will automatically use 3001, 3002, etc.
- Check the terminal output for the actual port number

## Expected Features Working

✅ Landing page with navigation
✅ Resume upload (PDF or text)
✅ Job recommendations with match scores
✅ Extracted skills display
✅ Skills gap analysis
✅ Visa eligibility filtering
✅ Ineligible jobs display
✅ Export to JSON/TXT
✅ Email draft generation (HTML + text)
✅ Complete profile form with all fields

## All Set!

Once you see the "Ready" message and can access http://localhost:3000, your SkillScout app is running! 🎉

