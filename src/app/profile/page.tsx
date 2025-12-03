'use client'

import ProfileForm from '@/components/ProfileForm'

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Profile & Preferences</h1>
          <p className="text-gray-600">Tell us about yourself and your job preferences</p>
        </div>
        <ProfileForm />
      </div>
    </div>
  )
}

