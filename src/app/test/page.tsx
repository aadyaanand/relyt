'use client'

import React from 'react'

export default function TestPage() {
  return (
    <div className="min-h-screen bg-red-500 p-8">
      <h1 className="text-4xl text-white">Test Page - Basic Styling Works</h1>
      <p className="text-white mt-4">If you can see this, the basic setup is working.</p>
      
      <div className="mt-8">
        <div className="bg-white p-4 rounded-lg">
          <h2 className="text-black">White Card Test</h2>
          <p className="text-gray-600">This should be visible on white background.</p>
        </div>
      </div>
      
      <div className="mt-8">
        <div className="ly-card p-4">
          <h2 className="text-ly-text font-heading">Design System Card Test</h2>
          <p className="text-ly-text/80">This should use the new design system.</p>
        </div>
      </div>
    </div>
  )
}
