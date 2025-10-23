'use client'

import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MapPin, Navigation } from 'lucide-react'

import { DropOffLocation } from '@/types/battery'

interface DropOffMapProps {
  locations: DropOffLocation[]
  className?: string
}

export function DropOffMap({ locations, className = '' }: DropOffMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // In a real implementation, you would initialize Mapbox GL JS here
    // For now, we'll show a placeholder with the locations data
    if (mapRef.current && locations.length > 0) {
      // This is where you would initialize the map
      console.log('Initializing map with locations:', locations)
    }
  }, [locations])

  if (locations.length === 0) {
    return (
      <Card className={`bg-gradient-to-br from-slate-50 to-blue-50 border-slate-200 ${className}`}>
        <CardContent className="p-8">
          <div className="text-center space-y-4">
            <div className="text-4xl">🗺️</div>
            <h3 className="text-lg font-semibold text-slate-800">Map View</h3>
            <p className="text-slate-600">No locations to display on map</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  // Calculate center point from locations
  const centerLat = locations.reduce((sum, loc) => sum + loc.latitude, 0) / locations.length
  const centerLng = locations.reduce((sum, loc) => sum + loc.longitude, 0) / locations.length

  return (
    <Card className={`bg-gradient-to-br from-blue-50 to-green-50 border-blue-200 ${className}`}>
      <CardContent className="p-0">
        {/* Map Container */}
        <div 
          ref={mapRef}
          className="h-96 w-full bg-gradient-to-br from-blue-100 to-green-100 rounded-lg relative overflow-hidden"
        >
          {/* Mapbox placeholder - in production, this would be the actual map */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-4">
              <div className="text-4xl">🗺️</div>
              <h3 className="text-lg font-semibold text-slate-800">Interactive Map</h3>
              <p className="text-slate-600 text-sm">
                Mapbox GL JS integration would show {locations.length} locations here
              </p>
              <div className="text-xs text-slate-500">
                Center: {centerLat.toFixed(4)}, {centerLng.toFixed(4)}
              </div>
            </div>
          </div>

          {/* Map pins overlay (simulated) */}
          <div className="absolute inset-0 pointer-events-none">
            {locations.map((location, index) => (
              <motion.div
                key={location.id}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="absolute transform -translate-x-1/2 -translate-y-1/2"
                style={{
                  left: `${50 + (index - locations.length / 2) * 15}%`,
                  top: `${50 + Math.sin(index) * 20}%`
                }}
              >
                <div className="bg-emerald-600 text-white p-2 rounded-full shadow-lg border-2 border-white">
                  <MapPin className="h-4 w-4" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Map Controls */}
        <div className="p-4 bg-white border-t border-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-emerald-600 rounded-full"></div>
              <span className="text-sm text-slate-600">{locations.length} locations</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="text-xs"
              onClick={() => {
                // In production, this would center the map on user location
                alert('Map would center on your location')
              }}
            >
              <Navigation className="h-3 w-3 mr-1" />
              My Location
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}