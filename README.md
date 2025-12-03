# SkillScout - AI-Powered Job Matching Platform

A modern web application that analyzes resumes and matches users with job opportunities using AI.

## Features

- 📄 **Resume Upload**: Upload PDF or paste resume text
- 🎯 **AI Job Matching**: Get personalized job recommendations
- 📊 **Skills Gap Analysis**: Identify missing skills and get recommendations
- 👤 **Profile Management**: Create and manage your job search preferences
- 🎨 **Modern UI**: Beautiful, responsive design with Tailwind CSS

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
skillscout/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── generate_jobs/    # API endpoint for job generation
│   │   ├── upload/                # Resume upload page
│   │   ├── profile/               # Profile management page
│   │   ├── layout.tsx             # Root layout
│   │   ├── page.tsx               # Landing page
│   │   └── globals.css            # Global styles
│   └── components/
│       ├── ResumeUpload.tsx       # Resume upload component
│       ├── JobRecommendations.tsx # Job results display
│       └── ProfileForm.tsx        # Profile form component
├── package.json
└── README.md
```

## API Endpoints

### POST `/api/generate_jobs`
Accepts resume file or text and returns job recommendations.

**Request:**
- FormData with `resume` (File) or `resume_text` (string)

**Response:**
```json
{
  "jobs": [...],
  "skills_gaps": [...],
  "extracted_skills": [...],
  "tailored_descriptions": {...}
}
```

## Next Steps

To connect to your Python backend:

1. Update `/api/generate_jobs/route.ts` to call your Python API
2. Or integrate the Python logic directly using child_process or a Python bridge
3. Add environment variables for API keys (TheirStack, etc.)

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Hook Form** - Form management
- **Axios** - HTTP client

## License

MIT

