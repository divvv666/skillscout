'use client'

import ResumeUpload from '@/components/ResumeUpload'
import JobRecommendations from '@/components/JobRecommendations'
import ExportButton from '@/components/ExportButton'
import { useState } from 'react'

interface JobRecommendation {
  title: string
  company: string
  location: string
  score: number
  matched_skills: string[]
  url: string
  description?: string
}

interface SkillsGap {
  skill: string
  importance: string
  recommendation: string
}

interface JobResponse {
  jobs: JobRecommendation[]
  skills_gaps: SkillsGap[]
  extracted_skills: string[]
  tailored_descriptions?: { [key: string]: string }
}

export default function UploadPage() {
  const [jobData, setJobData] = useState<JobResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleJobData = (data: JobResponse) => {
    setJobData(data)
    setError(null)
  }

  const handleError = (err: string) => {
    setError(err)
    setJobData(null)
  }

  const handleLoading = (isLoading: boolean) => {
    setLoading(isLoading)
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Upload Your Resume</h1>
          <p className="text-gray-600">Upload a PDF or paste your resume text to get AI-powered job recommendations</p>
        </div>

        <ResumeUpload 
          onJobData={handleJobData}
          onError={handleError}
          onLoading={handleLoading}
        />

        {error && (
          <div className="mt-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {loading && (
          <div className="mt-6 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            <p className="mt-2 text-gray-600">Analyzing your resume and finding job matches...</p>
          </div>
        )}

        {jobData && !loading && (
          <>
            <div className="mt-6 mb-4">
              <ExportButton data={jobData} />
            </div>
            <JobRecommendations data={jobData} />
          </>
        )}
      </div>
    </div>
  )
}

