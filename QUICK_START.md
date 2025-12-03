# Quick Start Guide - SkillScout

## Step 1: Install Node.js (Required)

**Download and install Node.js:**
1. Go to: https://nodejs.org/
2. Download the **LTS version** (recommended)
3. Run the installer and follow the prompts
4. **Restart your terminal/PowerShell** after installation

**Verify installation:**
```bash
node --version
npm --version
```

## Step 2: Install Project Dependencies

Open PowerShell in the skillscout folder and run:

```bash
cd C:\Users\divc\Desktop\skillscout
npm install
```

This will install all required packages (Next.js, React, Tailwind, etc.)

## Step 3: Start the Development Server

```bash
npm run dev
```

You should see:
```
  ▲ Next.js 14.x.x
  - Local:        http://localhost:3000
  - Ready in X seconds
```

## Step 4: Open in Browser

Open your browser and go to:
**http://localhost:3000**

## Step 5: Test the Application

### Test Resume Upload:
1. Click "Upload Resume" or go to `/upload`
2. Either:
   - Upload a PDF file, OR
   - Click "Paste Text" and paste resume text
3. Click "Generate Job Recommendations"
4. You should see:
   - Extracted skills
   - Job recommendations with match scores
   - Skills gap analysis
   - Export buttons

### Test Profile Form:
1. Click "Profile" or go to `/profile`
2. Fill out the form (all fields match your Python requirements)
3. Click "Save Profile"

### Test Export:
1. After getting job recommendations, use the export buttons:
   - **Export JSON** - Downloads job matches as JSON
   - **Export TXT** - Downloads as text file
   - **Generate Email Draft** - Downloads HTML + text email files

## Troubleshooting

### If npm install fails:
- Make sure Node.js is installed and terminal is restarted
- Try: `npm cache clean --force` then `npm install`

### If port 3000 is busy:
- The server will automatically use port 3001, 3002, etc.
- Check the terminal output for the actual port

### If you see errors:
- Make sure you're in the correct directory: `C:\Users\divc\Desktop\skillscout`
- Check that all files were created correctly

## What to Expect

✅ Landing page with navigation
✅ Resume upload with PDF or text
✅ Job recommendations with scores
✅ Skills gap analysis
✅ Visa filtering (if applicable)
✅ Export functionality
✅ Profile form with all fields

## Next Steps After Testing

1. **Connect to Python backend**: Update the API route to call your Python script
2. **Add PDF parsing**: Install `pdf-parse` properly for real PDF extraction
3. **Add environment variables**: Create `.env.local` for API keys
4. **Deploy**: When ready, deploy to Vercel or your hosting platform

