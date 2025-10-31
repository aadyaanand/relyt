'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/Navbar'
import { DropOffMap } from '@/components/DropOffMap'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { MapPin, Search, Navigation, Loader2 } from 'lucide-react'
import { DropOffLocation } from '@/types/battery'

export default function MapPage() {
  const [zipCode, setZipCode] = useState('')
  const [locations, setLocations] = useState<DropOffLocation[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [error, setError] = useState('')
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)

  // Auto-search on page load with a default location
  useEffect(() => {
    handleUseLocation()
  }, [])

  const handleSearch = async () => {
    if (!zipCode.trim()) {
      setError('Please enter a ZIP code')
      return
    }

    setIsLoading(true)
    setError('')
    setHasSearched(true)
    setUserLocation(null)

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
        // Fallback to a default location if geolocation fails
        handleDefaultLocation()
      }
    )
  }

  const handleDefaultLocation = async () => {
    setIsLoading(true)
    setError('')
    setHasSearched(true)
    setUserLocation({ lat: 37.7749, lng: -122.4194 }) // San Francisco default

    try {
      const response = await fetch(`/api/dropoff?lat=37.7749&lng=-122.4194`)
      const data = await response.json()
      
      if (response.ok) {
        setLocations(data)
      } else {
        setError(data.error || 'Failed to fetch locations')
      }
    } catch (err) {
      setError('Failed to fetch locations. Please try again.')
      console.error('Default location search error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black">
      <Navbar 
        ecoPoints={150}
      />
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
              <h1 className="text-4xl font-bold text-white mb-4 flex items-center justify-center gap-3">
                <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                Find Battery Drop-Offs Near You
              </h1>
              <p className="text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
                Discover battery recycling centers across Dallas-Fort Worth and help keep our community clean.
                Search by ZIP code or use your current location.
              </p>
        </motion.div>

        {/* Search Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12"
        >
              <Card className="max-w-3xl mx-auto bg-transparent backdrop-blur-sm border border-white/20 shadow-none">
                <CardContent className="p-8">
                  <div className="space-y-6">
                    <div className="text-center mb-6">
                      <h2 className="text-xl font-semibold text-white mb-2">Search for Recycling Centers</h2>
                      <p className="text-gray-300">Enter your ZIP code or use your current location</p>
                    </div>
                
                <div className="flex gap-4">
                  <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-200 mb-2">
                      ZIP Code
                    </label>
                    <Input
                      placeholder="Enter ZIP code (e.g., 94102)"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      className="h-12 text-lg border border-white/20 focus:border-white/40 focus:ring-white/20 rounded-xl bg-transparent text-white placeholder-gray-400"
                      onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    />
                  </div>
                  <div className="flex items-end">
                    <Button
                      onClick={handleSearch}
                      disabled={isLoading || !zipCode.trim()}
                          className="h-12 px-8 bg-transparent border border-white/20 hover:bg-white/10 text-white font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <Loader2 className="h-5 w-5 animate-spin" />
                      ) : (
                        <>
                          <Search className="h-5 w-5 mr-2" />
                          Search
                        </>
                      )}
                    </Button>
                  </div>
                </div>
                
                    <div className="flex items-center gap-6">
                      <div className="flex-1 border-t border-white/20"></div>
                      <span className="text-sm font-medium text-gray-400 bg-transparent px-4 py-2 rounded-full border border-white/20">or</span>
                      <div className="flex-1 border-t border-white/20"></div>
                    </div>
                
                <Button
                  onClick={handleUseLocation}
                  disabled={isLoading}
                  variant="outline"
                  className="w-full h-12 border border-white/20 text-white hover:bg-white/10 hover:border-white/40 font-semibold rounded-xl transition-all duration-200 disabled:opacity-50"
                >
                  <Navigation className="h-5 w-5 mr-3" />
                  Use My Current Location
                </Button>
                
                {error && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-transparent border border-red-500/50 text-red-400 p-4 rounded-xl"
                      >
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      <span className="font-medium">{error}</span>
                    </div>
                  </motion.div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Map Display */}
        {hasSearched && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Results Header */}
                <div className="text-center bg-transparent backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                  <h2 className="text-3xl font-bold text-white mb-2">
                    {locations.length > 0 ? `${locations.length} Recycling Centers Found` : 'No Results'}
                  </h2>
                  <p className="text-lg text-gray-300">
                    {userLocation
                      ? `Near your location (${userLocation.lat.toFixed(4)}, ${userLocation.lng.toFixed(4)})`
                      : `Near ZIP code ${zipCode}`
                    }
                  </p>
                </div>

            {isLoading ? (
              <div className="flex items-center justify-center py-16">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 mx-auto border border-white/20 rounded-2xl flex items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-white">Finding recycling centers...</h3>
                    <p className="text-gray-300">Please wait while we search for nearby locations</p>
                  </div>
                </div>
              </div>
            ) : locations.length > 0 ? (
              <div className="bg-transparent backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <DropOffMap locations={locations} />
              </div>
            ) : (
              <Card className="text-center py-16 bg-transparent backdrop-blur-sm border border-white/20 shadow-none">
                <CardContent>
                  <div className="space-y-6">
                    <div className="w-20 h-20 mx-auto border border-white/20 rounded-2xl flex items-center justify-center text-4xl">
                      💡
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-white">No drop-offs found nearby</h3>
                      <p className="text-lg text-gray-300 max-w-md mx-auto">
                        Try another ZIP code or use your current location to find recycling centers.
                      </p>
                    </div>
                    <Button
                      onClick={handleUseLocation}
                      className="mt-6 bg-transparent border border-white/20 hover:bg-white/10 text-white font-semibold px-8 py-3 rounded-xl transition-all duration-200"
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
