'use client'

import React from 'react'

export default function TestPage() {
  return (
    <div className="min-h-screen bg-black p-8">
      <h1 className="text-4xl text-white">Test Page - Basic Styling Works</h1>
      <p className="text-white mt-4">If you can see this, the basic setup is working.</p>
      
      <div className="mt-8">
        <div className="bg-transparent border border-white/20 p-4 rounded-lg">
          <h2 className="text-white">Card Test</h2>
          <p className="text-gray-300">This should be visible on dark background.</p>
        </div>
      </div>
      
      <div className="mt-8">
        <div className="ly-card p-4">
          <h2 className="text-white font-heading">Design System Card Test</h2>
          <p className="text-gray-300">This should use the new design system.</p>
        </div>
      </div>
    </div>
  )
}
