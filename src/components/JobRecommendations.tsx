'use client'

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

interface JobRecommendationsProps {
  data: {
    jobs: JobRecommendation[]
    ineligible_jobs?: JobRecommendation[]
    skills_gaps: SkillsGap[]
    extracted_skills: string[]
    tailored_descriptions?: { [key: string]: string }
  }
}

export default function JobRecommendations({ data }: JobRecommendationsProps) {
  const { jobs, ineligible_jobs, skills_gaps, extracted_skills, tailored_descriptions } = data

  return (
    <div className="mt-8 space-y-8">
      {/* Extracted Skills */}
      {extracted_skills && extracted_skills.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Extracted Skills</h2>
          <div className="flex flex-wrap gap-2">
            {extracted_skills.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Job Recommendations */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Job Recommendations</h2>
        <div className="space-y-6">
          {jobs && jobs.length > 0 ? (
            jobs.map((job, idx) => (
              <div
                key={idx}
                className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {job.title}
                    </h3>
                    <p className="text-lg text-gray-700 mb-1">{job.company}</p>
                    <p className="text-sm text-gray-500">{job.location}</p>
                  </div>
                  <div className="text-right">
                    <div className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                      Match: {job.score}
                    </div>
                  </div>
                </div>

                {job.matched_skills && job.matched_skills.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Matched Skills:</p>
                    <div className="flex flex-wrap gap-2">
                      {job.matched_skills.map((skill, skillIdx) => (
                        <span
                          key={skillIdx}
                          className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {tailored_descriptions && tailored_descriptions[job.title] && (
                  <div className="mb-4 p-4 bg-indigo-50 rounded-lg">
                    <p className="text-sm font-medium text-gray-700 mb-2">Why this job matches you:</p>
                    <p className="text-sm text-gray-600">{tailored_descriptions[job.title]}</p>
                  </div>
                )}

                {job.description && (
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 line-clamp-3">{job.description}</p>
                  </div>
                )}

                <a
                  href={job.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition text-sm font-medium"
                >
                  View Job →
                </a>
              </div>
            ))
          ) : (
            <p className="text-gray-600">No job recommendations found. Try adjusting your profile or resume.</p>
          )}
        </div>
      </div>

      {/* Ineligible Jobs */}
      {ineligible_jobs && ineligible_jobs.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Jobs Removed Due to Visa Restrictions</h2>
          <p className="text-gray-600 mb-4">
            These jobs were filtered out based on your visa/citizenship status:
          </p>
          <div className="space-y-4">
            {ineligible_jobs.map((job, idx) => (
              <div key={idx} className="border-l-4 border-red-400 pl-4 py-2 bg-red-50 rounded">
                <h3 className="font-semibold text-gray-900 mb-1">{job.title} @ {job.company}</h3>
                <p className="text-sm text-red-700">
                  <span className="font-medium">Reason:</span> {job.ineligibility_reason || 'Visa eligibility issue'}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills Gaps */}
      {skills_gaps && skills_gaps.length > 0 && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Skills Gap Analysis</h2>
          <p className="text-gray-600 mb-4">
            These skills are frequently mentioned in job postings but may be missing from your resume:
          </p>
          <div className="space-y-4">
            {skills_gaps.map((gap, idx) => (
              <div key={idx} className="border-l-4 border-yellow-400 pl-4 py-2">
                <h3 className="font-semibold text-gray-900 mb-1">{gap.skill}</h3>
                <p className="text-sm text-gray-600 mb-2">
                  <span className="font-medium">Importance:</span> {gap.importance}
                </p>
                <p className="text-sm text-gray-700">{gap.recommendation}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

