'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'

interface FormData {
  name: string
  email: string
  skills: string
  industries: string
  experienceLevel: string
  targetTitles: string
  city: string
  state: string
  country: string
  remoteOk: boolean
  radius: number
  salaryMin: number
  salaryMax: number
  employmentType: string[]
  excludeKeywords: string
  preferredCompanies: string
  avoidCompanies: string
  jobAgeLimit: number
  visaStatus: string
}

export default function ProfileForm() {
  const { register, handleSubmit, watch, setValue } = useForm<FormData>({
    defaultValues: {
      name: 'Div',
      email: '',
      skills: 'write',
      industries: 'healthcare',
      experienceLevel: 'entry',
      targetTitles: 'oil and gas',
      city: 'Atlanta',
      state: 'GA',
      country: 'US',
      remoteOk: false,
      radius: 100,
      salaryMin: 80000,
      salaryMax: 150000,
      employmentType: ['full-time'],
      excludeKeywords: '',
      preferredCompanies: '',
      avoidCompanies: '',
      jobAgeLimit: 45,
      visaStatus: 'unspecified',
    },
  })

  const [employmentTypes, setEmploymentTypes] = useState<string[]>(['full-time'])
  const [showEmploymentDropdown, setShowEmploymentDropdown] = useState(false)
  const employmentOptions = ['full-time', 'part-time', 'contract', 'internship', 'temporary']

  const remoteOk = watch('remoteOk')
  const jobAgeLimit = watch('jobAgeLimit')

  const onSubmit = (data: FormData) => {
    const formData = {
      ...data,
      employmentType: employmentTypes,
    }
    console.log('Form submitted:', formData)
    alert('Profile saved successfully!')
    // Here you would typically send this to your backend API
  }

  const toggleEmploymentType = (type: string) => {
    if (employmentTypes.includes(type)) {
      setEmploymentTypes(employmentTypes.filter(t => t !== type))
    } else {
      setEmploymentTypes([...employmentTypes, type])
    }
  }

  const increment = (field: 'salaryMin' | 'salaryMax' | 'radius', step: number = 1000) => {
    const current = watch(field) || 0
    setValue(field, current + step)
  }

  const decrement = (field: 'salaryMin' | 'salaryMax' | 'radius', step: number = 1000) => {
    const current = watch(field) || 0
    setValue(field, Math.max(0, current - step))
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow-lg p-8">
      {/* User Profile Section */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">User Profile</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Name
            </label>
            <input
              {...register('name')}
              type="text"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              {...register('email')}
              type="email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="your.email@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Skills (comma-separated)
            </label>
            <textarea
              {...register('skills')}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Industries (comma-separated)
            </label>
            <textarea
              {...register('industries')}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Experience level
            </label>
            <select
              {...register('experienceLevel')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="entry">Entry</option>
              <option value="mid">Mid</option>
              <option value="senior">Senior</option>
              <option value="executive">Executive</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Target titles (comma-separated)
            </label>
            <textarea
              {...register('targetTitles')}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Preferences Section */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Preferences</h2>
        
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                City
              </label>
              <input
                {...register('city')}
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                State
              </label>
              <input
                {...register('state')}
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Country
              </label>
              <input
                {...register('country')}
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                {...register('remoteOk')}
                type="checkbox"
                className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500"
              />
              <span className="text-sm font-medium text-gray-700">Remote OK</span>
            </label>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Radius (miles)
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => decrement('radius', 10)}
                className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100"
              >
                −
              </button>
              <input
                {...register('radius', { valueAsNumber: true })}
                type="number"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              />
              <button
                type="button"
                onClick={() => increment('radius', 10)}
                className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100"
              >
                +
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Salary min
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => decrement('salaryMin', 1000)}
                  className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100"
                >
                  −
                </button>
                <input
                  {...register('salaryMin', { valueAsNumber: true })}
                  type="number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={() => increment('salaryMin', 1000)}
                  className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Salary max
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => decrement('salaryMax', 1000)}
                  className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100"
                >
                  −
                </button>
                <input
                  {...register('salaryMax', { valueAsNumber: true })}
                  type="number"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <button
                  type="button"
                  onClick={() => increment('salaryMax', 1000)}
                  className="px-3 py-1 border border-gray-300 rounded hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Employment type
            </label>
            <div className="relative">
              <div
                onClick={() => setShowEmploymentDropdown(!showEmploymentDropdown)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg cursor-pointer flex items-center justify-between"
              >
                <div className="flex gap-2 flex-wrap">
                  {employmentTypes.length > 0 ? (
                    employmentTypes.map(type => (
                      <span
                        key={type}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-indigo-100 text-indigo-800 rounded text-sm"
                      >
                        {type}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleEmploymentType(type)
                          }}
                          className="text-indigo-600 hover:text-indigo-800"
                        >
                          ×
                        </button>
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500">Select employment types</span>
                  )}
                </div>
                <span className="text-gray-400">▼</span>
              </div>
              {showEmploymentDropdown && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg">
                  {employmentOptions.map(option => (
                    <div
                      key={option}
                      onClick={() => toggleEmploymentType(option)}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
                    >
                      <input
                        type="checkbox"
                        checked={employmentTypes.includes(option)}
                        onChange={() => {}}
                        className="w-4 h-4"
                      />
                      <span>{option}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Exclude keywords (comma-separated)
            </label>
            <textarea
              {...register('excludeKeywords')}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Preferred companies (comma-separated)
            </label>
            <textarea
              {...register('preferredCompanies')}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Avoid companies (comma-separated)
            </label>
            <textarea
              {...register('avoidCompanies')}
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Job age limit (days): {jobAgeLimit}
            </label>
            <input
              {...register('jobAgeLimit', { valueAsNumber: true })}
              type="range"
              min="0"
              max="90"
              step="1"
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>0</span>
              <span>45</span>
              <span>90</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Visa / Citizenship Status
            </label>
            <select
              {...register('visaStatus')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="unspecified">Not specified</option>
              <option value="citizen">US Citizen</option>
              <option value="green card">Green Card / Permanent Resident</option>
              <option value="opt">OPT</option>
              <option value="h1b">H1B</option>
              <option value="international student">International Student</option>
              <option value="other">Other (needs sponsorship)</option>
            </select>
            <p className="text-xs text-gray-500 mt-1">Used to filter jobs based on visa eligibility</p>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="mt-8 pt-6 border-t">
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition shadow-md"
        >
          Save Profile
        </button>
      </div>
    </form>
  )
}

