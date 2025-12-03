'use client'

interface ExportButtonProps {
  data: {
    jobs: any[]
    ineligible_jobs?: any[]
    extracted_skills: string[]
    skills_gaps: any[]
    user?: {
      name: string
      email: string
    }
  }
}

export default function ExportButton({ data }: ExportButtonProps) {
  const exportJSON = () => {
    const exportData = {
      user: data.user || {},
      date: new Date().toISOString(),
      matches: data.jobs.map(job => ({
        title: job.title,
        company: job.company,
        location: job.location,
        score: job.score,
        matched_skills: job.matched_skills,
        url: job.url
      })),
      ineligible_jobs: data.ineligible_jobs || [],
      extracted_skills: data.extracted_skills,
      skills_gaps: data.skills_gaps
    }

    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `skillscout_matches_${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const exportTXT = () => {
    let text = `=== SkillScout Job Matches ===\n`
    text += `Date: ${new Date().toISOString().split('T')[0]}\n\n`
    
    if (data.user?.name) {
      text += `User: ${data.user.name}\n`
    }
    
    text += `\n=== Extracted Skills ===\n`
    text += data.extracted_skills.join(', ') + '\n\n'
    
    text += `=== Job Matches ===\n\n`
    data.jobs.forEach((job, idx) => {
      text += `🔹 Job Match #${idx + 1}\n`
      text += `Title: ${job.title}\n`
      text += `Company: ${job.company}\n`
      text += `Location: ${job.location}\n`
      text += `Score: ${job.score}\n`
      text += `Matched Skills: ${job.matched_skills.join(', ')}\n`
      text += `URL: ${job.url}\n\n`
    })

    if (data.ineligible_jobs && data.ineligible_jobs.length > 0) {
      text += `=== Jobs Removed Due to Visa Restrictions ===\n\n`
      data.ineligible_jobs.forEach(job => {
        text += `${job.title} @ ${job.company}\n`
        text += `Reason: ${job.ineligibility_reason || 'Visa eligibility issue'}\n\n`
      })
    }

    if (data.skills_gaps && data.skills_gaps.length > 0) {
      text += `=== Skills Gap Analysis ===\n\n`
      data.skills_gaps.forEach(gap => {
        text += `${gap.skill}\n`
        text += `Importance: ${gap.importance}\n`
        text += `Recommendation: ${gap.recommendation}\n\n`
      })
    }

    const blob = new Blob([text], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `skillscout_matches_${new Date().toISOString().split('T')[0]}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const generateEmailDraft = () => {
    const today = new Date().toISOString().split('T')[0]
    const subject = `SkillScout Daily Matches — ${today}`
    
    // Plain text version
    let textBody = `Hi ${data.user?.name || 'there'},\n\n`
    textBody += `Here are your top job matches for today:\n\n`
    
    data.jobs.slice(0, 10).forEach((job, idx) => {
      textBody += `${idx + 1}. ${job.title} @ ${job.company}\n`
      textBody += `   Location: ${job.location}\n`
      textBody += `   Match Score: ${job.score}\n`
      if (job.matched_skills.length > 0) {
        textBody += `   Matched Skills: ${job.matched_skills.join(', ')}\n`
      }
      textBody += `   URL: ${job.url}\n\n`
    })

    if (data.ineligible_jobs && data.ineligible_jobs.length > 0) {
      textBody += `Jobs removed due to visa/eligibility rules:\n`
      data.ineligible_jobs.slice(0, 5).forEach(job => {
        textBody += `- ${job.title} @ ${job.company}  (${job.ineligibility_reason || 'Visa issue'})\n`
      })
      textBody += `\n`
    }

    textBody += `Best,\nSkillScout`

    // HTML version
    let htmlBody = `<html><body style="font-family:Arial, sans-serif; font-size:14px; color:#333;">`
    htmlBody += `<p>Hi ${data.user?.name || 'there'},</p>`
    htmlBody += `<p>Here are your top job matches for <strong>${today}</strong>:</p>`
    htmlBody += `<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;font-family:Arial;font-size:13px;">`
    htmlBody += `<tr style="background-color:#f0f0f0;"><th style="padding:8px;border-bottom:1px solid #dddddd;text-align:left;">#</th>`
    htmlBody += `<th style="padding:8px;border-bottom:1px solid #dddddd;text-align:left;">Title</th>`
    htmlBody += `<th style="padding:8px;border-bottom:1px solid #dddddd;text-align:left;">Company</th>`
    htmlBody += `<th style="padding:8px;border-bottom:1px solid #dddddd;text-align:left;">Location</th>`
    htmlBody += `<th style="padding:8px;border-bottom:1px solid #dddddd;text-align:left;">Score</th>`
    htmlBody += `<th style="padding:8px;border-bottom:1px solid #dddddd;text-align:left;">Matched Skills</th>`
    htmlBody += `<th style="padding:8px;border-bottom:1px solid #dddddd;text-align:left;">Job Link</th></tr>`

    data.jobs.slice(0, 10).forEach((job, idx) => {
      htmlBody += `<tr>`
      htmlBody += `<td style="padding:8px;border-bottom:1px solid #dddddd;">${idx + 1}</td>`
      htmlBody += `<td style="padding:8px;border-bottom:1px solid #dddddd;">${job.title}</td>`
      htmlBody += `<td style="padding:8px;border-bottom:1px solid #dddddd;">${job.company}</td>`
      htmlBody += `<td style="padding:8px;border-bottom:1px solid #dddddd;">${job.location}</td>`
      htmlBody += `<td style="padding:8px;border-bottom:1px solid #dddddd;">${job.score}</td>`
      htmlBody += `<td style="padding:8px;border-bottom:1px solid #dddddd;">${job.matched_skills.join(', ') || 'None'}</td>`
      htmlBody += `<td style="padding:8px;border-bottom:1px solid #dddddd;"><a href="${job.url}">Link</a></td>`
      htmlBody += `</tr>`
    })

    htmlBody += `</table>`
    htmlBody += `<p style="margin-top:20px;">Best,<br/>SkillScout</p>`
    htmlBody += `</body></html>`

    // Create downloadable files
    const textBlob = new Blob([textBody], { type: 'text/plain' })
    const htmlBlob = new Blob([htmlBody], { type: 'text/html' })
    
    const textUrl = URL.createObjectURL(textBlob)
    const htmlUrl = URL.createObjectURL(htmlBlob)
    
    const textLink = document.createElement('a')
    textLink.href = textUrl
    textLink.download = `email_draft_${today}.txt`
    document.body.appendChild(textLink)
    textLink.click()
    document.body.removeChild(textLink)
    
    setTimeout(() => {
      const htmlLink = document.createElement('a')
      htmlLink.href = htmlUrl
      htmlLink.download = `email_draft_${today}.html`
      document.body.appendChild(htmlLink)
      htmlLink.click()
      document.body.removeChild(htmlLink)
      URL.revokeObjectURL(textUrl)
      URL.revokeObjectURL(htmlUrl)
    }, 100)
  }

  return (
    <div className="flex gap-3 flex-wrap">
      <button
        onClick={exportJSON}
        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium"
      >
        Export JSON
      </button>
      <button
        onClick={exportTXT}
        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium"
      >
        Export TXT
      </button>
      <button
        onClick={generateEmailDraft}
        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
      >
        Generate Email Draft
      </button>
    </div>
  )
}

