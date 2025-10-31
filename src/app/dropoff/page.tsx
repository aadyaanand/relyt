'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/Navbar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { MapPin, Search, Navigation, Phone, Globe, Loader2, Map } from 'lucide-react'
import { DropOffMap } from '@/components/DropOffMap'
import { GlowCard } from '@/design-system/components/GlowCard'
import { MapPin as MapPinComponent } from '@/design-system/components/MapPin'

import { DropOffLocation } from '@/types/battery'

export default function DropOffPage() {
  const [zipCode, setZipCode] = useState('')
  const [locations, setLocations] = useState<DropOffLocation[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [error, setError] = useState('')
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)

  const handleSearch = async () => {
    if (!zipCode.trim()) {
      setError('Please enter a ZIP code')
      return
    }

    setIsLoading(true)
    setError('')
    setHasSearched(true)

    try {
      const response = await fetch(`/api/dropoff?zip=${encodeURIComponent(zipCode)}`)
      const data = await response.json()
      
      if (response.ok) {
        setLocations(data)
      } else {
        setError(data.error || 'Failed to fetch locations')
      }
    } catch (err) {
      setError('Failed to fetch locations. Please try again.')
      console.error('Search error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser.')
      return
    }

    setIsLoading(true)
    setError('')

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords
        setUserLocation({ lat: latitude, lng: longitude })
        setHasSearched(true)

        try {
          const response = await fetch(`/api/dropoff?lat=${latitude}&lng=${longitude}`)
          const data = await response.json()
          
          if (response.ok) {
            setLocations(data)
          } else {
            setError(data.error || 'Failed to fetch locations')
          }
        } catch (err) {
          setError('Failed to fetch locations. Please try again.')
          console.error('Location search error:', err)
        } finally {
          setIsLoading(false)
        }
      },
      (error) => {
        setIsLoading(false)
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setError('Location access denied. Please enter a ZIP code instead.')
            break
          case error.POSITION_UNAVAILABLE:
            setError('Location information unavailable.')
            break
          case error.TIMEOUT:
            setError('Location request timed out.')
            break
          default:
            setError('An unknown error occurred.')
            break
        }
      }
    )
  }

  const handleReset = () => {
    setZipCode('')
    setLocations([])
    setHasSearched(false)
    setError('')
    setUserLocation(null)
  }

  return (
    <div className="min-h-screen relative">
      <Navbar />
      
      <div className="container-max py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-text-primary mb-2 flex items-center justify-center gap-2">
            <MapPin className="h-8 w-8 text-accent-healthy" />
            Find Battery Drop-Offs Near You
          </h1>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Discover battery recycling centers across Dallas-Fort Worth and help keep our community clean
          </p>
        </motion.div>

        {/* Search Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8"
        >
          <GlowCard 
            title="Search for Recycling Centers"
            glow={true}
            className="max-w-2xl mx-auto"
          >
            <div className="space-y-4">
              <div className="flex gap-3">
                <Input
                  placeholder="Enter ZIP code (e.g., 75219, 75063, 75035)"
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  className="flex-1"
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
                <Button
                  onClick={handleSearch}
                  disabled={isLoading || !zipCode.trim()}
                  className="btn-primary"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Search className="h-4 w-4" />
                  )}
                </Button>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex-1 border-t border-slate-200"></div>
                <span className="text-sm text-text-secondary">or</span>
                <div className="flex-1 border-t border-slate-200"></div>
              </div>
              
              <Button
                onClick={handleUseLocation}
                disabled={isLoading}
                variant="outline"
                className="w-full btn-secondary"
              >
                <Map className="h-4 w-4 mr-2" />
                Use My Location
              </Button>
              
              {error && (
                <div className="text-accent-recycle text-sm bg-accent-recycle/10 p-3 rounded-lg border border-accent-recycle/30">
                  {error}
                </div>
              )}
            </div>
          </GlowCard>
        </motion.div>

        {/* Results Section */}
        {hasSearched && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Results Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-text-primary">
                  {locations.length > 0 ? `${locations.length} Recycling Centers Found` : 'No Results'}
                </h2>
                <p className="text-text-secondary">
                  {userLocation 
                    ? `Near your location (${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)})`
                    : `Near ZIP code ${zipCode}`
                  }
                </p>
              </div>
              <Button
                variant="outline"
                onClick={handleReset}
                className="flex items-center gap-2"
              >
                <Search className="h-4 w-4" />
                New Search
              </Button>
            </div>

            {isLoading ? (
              <div className="flex items-center justify-center py-12">
                <div className="flex items-center gap-3">
                  <Loader2 className="h-6 w-6 animate-spin text-emerald-600" />
                  <span className="text-slate-600">Finding recycling centers...</span>
                </div>
              </div>
            ) : locations.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* List View */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-text-primary">List View</h3>
                  {locations.map((location, index) => (
                    <DropOffCard key={location.id} location={location} index={index} />
                  ))}
                </div>

                {/* Map View */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-text-primary">Map View</h3>
                  <DropOffMap locations={locations} />
                </div>
              </div>
            ) : (
              <Card className="text-center py-12 bg-dark-bg-secondary border border-border-dark">
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-4xl">💡</div>
                    <h3 className="text-xl font-semibold text-text-primary">No drop-offs found nearby</h3>
                    <p className="text-text-secondary max-w-md mx-auto">
                      Try another ZIP code in the Dallas-Fort Worth area. We cover locations within 100 miles of Dallas.
                    </p>
                    <Button
                      onClick={handleReset}
                      className="mt-4 btn-primary"
                    >
                      Try Different Location
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </motion.div>
        )}
      </div>
    </div>
  )
}

// DropOffCard Component
const DropOffCard = ({ location, index }: { location: DropOffLocation; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay: index * 0.1 }}
    className="bg-dark-bg-secondary rounded-2xl p-4 shadow-sm border border-border-dark hover:border-accent-interaction/30 hover:shadow-md transition-all duration-300"
  >
    <div className="flex items-start gap-3">
      <div className="flex-shrink-0 w-8 h-8 bg-accent-healthy/20 border border-accent-healthy/30 rounded-full flex items-center justify-center">
        <span className="text-sm">🔋</span>
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-lg text-text-primary mb-1">{location.name}</h3>
        <p className="text-sm text-text-secondary mb-2">{location.address}</p>
        
        <div className="flex items-center gap-4 text-xs text-text-secondary mb-3">
          {location.distance && (
            <span className="flex items-center gap-1">
              <Navigation className="h-3 w-3" />
              {location.distance} miles away
            </span>
          )}
          {location.phone && (
            <span className="flex items-center gap-1">
              <Phone className="h-3 w-3" />
              {location.phone}
            </span>
          )}
        </div>

        <div className="flex gap-2">
          {location.website && (
            <Button
              variant="outline"
              size="sm"
              className="text-xs btn-secondary border-accent-healthy/30 hover:bg-accent-healthy/10 text-accent-healthy"
              onClick={() => window.open(location.website!, '_blank')}
            >
              <Globe className="h-3 w-3 mr-1" />
              Website
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
              className="text-xs btn-secondary border-accent-interaction/30 hover:bg-accent-interaction/10 text-accent-interaction"
            onClick={() => {
              const query = encodeURIComponent(location.address)
              window.open(`https://maps.google.com/maps?q=${query}`, '_blank')
            }}
          >
            <Navigation className="h-3 w-3 mr-1" />
            Directions
          </Button>
        </div>
      </div>
    </div>
  </motion.div>
)
