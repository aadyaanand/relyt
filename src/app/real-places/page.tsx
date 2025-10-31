'use client'

import React from 'react'
import { Navbar } from '@/components/Navbar'
import LocationSearch from '@/components/LocationSearch'

export default function RealPlacesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-green-50">
      <Navbar />
      
      <LocationSearch />
    </div>
  )
}
