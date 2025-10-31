'use client'

import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { 
  MapPin, 
  Search, 
  Navigation, 
  Loader2, 
  Map,
  Phone,
  Globe,
  Clock,
  Star,
  ChevronDown,
  X
} from 'lucide-react'
import { DropOffMap } from '@/components/DropOffMap'
import { DropOffLocation } from '@/types/battery'

interface AutocompleteSuggestion {
  place_id: string
  description: string
  structured_formatting: {
    main_text: string
    secondary_text: string
  }
}

interface PlacesSearchResult {
  place_id: string
  name: string
  formatted_address: string
  lat: number
  lng: number
  distance_miles?: number
  phone?: string
  website?: string
  opening_hours?: {
    open_now?: boolean
    weekday_text?: string[]
  }
  rating?: number
  user_ratings_total?: number
  business_status?: string
  accepts_batteries?: boolean
  verified?: boolean
}

// Debounce hook
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}

export default function LocationSearch() {
  const [input, setInput] = useState('')
  const [radius, setRadius] = useState(10)
  const [suggestions, setSuggestions] = useState<AutocompleteSuggestion[]>([])
  const [results, setResults] = useState<PlacesSearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [coords, setCoords] = useState<{lat: number, lng: number} | null>(null)
  const [error, setError] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [selectedPlace, setSelectedPlace] = useState<AutocompleteSuggestion | null>(null)
  
  const inputRef = useRef<HTMLInputElement>(null)
  const debouncedInput = useDebounce(input, 300)

  // Fetch autocomplete suggestions
  useEffect(() => {
    if (debouncedInput.length >= 2) {
      fetchAutocompleteSuggestions(debouncedInput)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }, [debouncedInput])

  const fetchAutocompleteSuggestions = async (text: string) => {
    try {
      const response = await fetch(`/api/places/autocomplete?input=${encodeURIComponent(text)}`)
      const data = await response.json()
      
      if (response.ok) {
        setSuggestions(data.predictions || [])
        setShowSuggestions(true)
      }
    } catch (error) {
      console.warn('Autocomplete failed:', error)
    }
  }

  const handleSuggestionSelect = async (suggestion: AutocompleteSuggestion) => {
    setSelectedPlace(suggestion)
    setInput(suggestion.description)
    setShowSuggestions(false)
    
    // Get place details to get coordinates
    try {
      const response = await fetch(`/api/places/details?place_id=${suggestion.place_id}`)
      const details = await response.json()
      
      if (response.ok && details.geometry) {
        const lat = details.geometry.location.lat
        const lng = details.geometry.location.lng
        await searchPlaces(lat, lng)
      }
    } catch (error) {
      console.error('Failed to get place details:', error)
      setError('Failed to get location details')
    }
  }

  const searchPlaces = async (lat: number, lng: number) => {
    setLoading(true)
    setError('')
    
    try {
      const response = await fetch(`/api/places/search?lat=${lat}&lng=${lng}&radius=${radius}`)
      const data = await response.json()
      
      if (response.ok) {
        setResults(data.results || [])
        setCoords({ lat, lng })
      } else {
        setError(data.error || 'Failed to search for locations')
      }
    } catch (error) {
      setError('Failed to search for locations. Please try again.')
      console.error('Search error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async () => {
    if (!input.trim()) {
      setError('Please enter a location')
      return
    }

    setLoading(true)
    setError('')
    setSelectedPlace(null)
    
    try {
      const response = await fetch(`/api/places/search?query=${encodeURIComponent(input)}&radius=${radius}`)
      const data = await response.json()
      
      if (response.ok) {
        setResults(data.results || [])
        if (data.query) {
          setCoords({ lat: data.query.lat, lng: data.query.lng })
        }
      } else {
        setError(data.error || 'Failed to search for locations')
      }
    } catch (error) {
      setError('Failed to search for locations. Please try again.')
      console.error('Search error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser.')
      return
    }

    setLoading(true)
    setError('')

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords
        await searchPlaces(latitude, longitude)
      },
      (error) => {
        setLoading(false)
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setError('Location access denied. Please enter a location instead.')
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

  const handleRadiusChange = (newRadius: number) => {
    setRadius(newRadius)
    if (coords) {
      searchPlaces(coords.lat, coords.lng)
    }
  }

  const clearSearch = () => {
    setInput('')
    setResults([])
    setCoords(null)
    setError('')
    setSelectedPlace(null)
    setSuggestions([])
    setShowSuggestions(false)
  }

  // Convert PlacesSearchResult to DropOffLocation for the map component
  const mapLocations: DropOffLocation[] = results.map(result => ({
    id: result.place_id,
    name: result.name,
    address: result.formatted_address.split(',')[0] || result.formatted_address,
    city: result.formatted_address.split(',')[1]?.trim() || '',
    state: result.formatted_address.split(',')[2]?.trim().split(' ')[0] || '',
    zipCode: result.formatted_address.split(',')[2]?.trim().split(' ')[1] || '',
    latitude: result.lat,
    longitude: result.lng,
    phone: result.phone || null,
    website: result.website || null,
    acceptsTypes: result.accepts_batteries ? ['AA', 'AAA', 'C', 'D', 'NINE_VOLT', 'LITHIUM_ION'] : [],
    verified: result.verified || false,
    ecoBadges: result.accepts_batteries ? ['Google Places Verified'] : [],
    hours: result.opening_hours ? {
      monday: result.opening_hours.weekday_text?.[0] || 'Hours not available',
      tuesday: result.opening_hours.weekday_text?.[1] || 'Hours not available',
      wednesday: result.opening_hours.weekday_text?.[2] || 'Hours not available',
      thursday: result.opening_hours.weekday_text?.[3] || 'Hours not available',
      friday: result.opening_hours.weekday_text?.[4] || 'Hours not available',
      saturday: result.opening_hours.weekday_text?.[5] || 'Hours not available',
      sunday: result.opening_hours.weekday_text?.[6] || 'Hours not available'
    } : undefined,
    description: result.accepts_batteries ? 'Battery recycling location found via Google Places' : 'Potential battery recycling location',
    distance: result.distance_miles,
    createdAt: new Date(),
    updatedAt: new Date()
  }))

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-slate-800 mb-4 flex items-center justify-center gap-3">
            <div className="p-3 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl shadow-lg">
              <MapPin className="h-8 w-8 text-white" />
            </div>
            Find Real Battery Drop-Offs
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Search for actual battery recycling centers using Google Places data. 
            Find verified locations with real-time information.
          </p>
        </motion.div>

        {/* Search Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12"
        >
          <Card className="max-w-4xl mx-auto bg-white/80 backdrop-blur-sm border-0 shadow-xl">
            <CardContent className="p-8">
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <h2 className="text-xl font-semibold text-slate-800 mb-2">Search for Recycling Centers</h2>
                  <p className="text-slate-600">Enter a ZIP code, city, or address</p>
                </div>
                
                {/* Search Input with Autocomplete */}
                <div className="relative">
                  <div className="flex gap-4">
                    <div className="flex-1 relative">
                      <label className="block text-sm font-medium text-slate-700 mb-2">
                        Location
                      </label>
                      <Input
                        ref={inputRef}
                        placeholder="Enter ZIP code, city, or address (e.g., 75035 or Frisco, TX)"
                        value={input}
                        onChange={(e) => {
                          setInput(e.target.value)
                          setShowSuggestions(true)
                        }}
                        onFocus={() => setShowSuggestions(true)}
                        onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                        className="h-12 text-lg border-2 border-slate-200 focus:border-emerald-500 focus:ring-emerald-500/20 rounded-xl"
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                      />
                      
                      {/* Autocomplete Dropdown */}
                      <AnimatePresence>
                        {showSuggestions && suggestions.length > 0 && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="absolute top-full left-0 right-0 z-50 mt-1 bg-white border border-slate-200 rounded-xl shadow-xl max-h-60 overflow-y-auto"
                          >
                            {suggestions.map((suggestion) => (
                              <button
                                key={suggestion.place_id}
                                onClick={() => handleSuggestionSelect(suggestion)}
                                className="w-full text-left p-4 hover:bg-slate-50 border-b border-slate-100 last:border-b-0 transition-colors"
                              >
                                <div className="font-medium text-slate-800">
                                  {suggestion.structured_formatting.main_text}
                                </div>
                                <div className="text-sm text-slate-600">
                                  {suggestion.structured_formatting.secondary_text}
                                </div>
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    <div className="flex items-end">
                      <Button
                        onClick={handleSearch}
                        disabled={loading || !input.trim()}
                        className="h-12 px-8 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {loading ? (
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
                </div>

                {/* Radius Slider */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-slate-700">Search Radius</label>
                    <span className="text-lg font-semibold text-emerald-600">{radius} miles</span>
                  </div>
                  <div className="flex gap-2">
                    {[1, 3, 5, 10, 25].map((value) => (
                      <Button
                        key={value}
                        onClick={() => handleRadiusChange(value)}
                        variant={radius === value ? "default" : "outline"}
                        className={`px-4 py-2 rounded-lg transition-all ${
                          radius === value 
                            ? 'bg-emerald-600 text-white' 
                            : 'border-slate-300 text-slate-600 hover:border-emerald-300 hover:text-emerald-600'
                        }`}
                      >
                        {value} mi
                      </Button>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center gap-6">
                  <div className="flex-1 border-t border-slate-200"></div>
                  <span className="text-sm font-medium text-slate-500 bg-white px-4 py-2 rounded-full border border-slate-200">or</span>
                  <div className="flex-1 border-t border-slate-200"></div>
                </div>
                
                <Button
                  onClick={handleUseLocation}
                  disabled={loading}
                  variant="outline"
                  className="w-full h-12 border-2 border-blue-200 text-blue-700 hover:bg-blue-50 hover:border-blue-300 font-semibold rounded-xl transition-all duration-200 disabled:opacity-50"
                >
                  <Navigation className="h-5 w-5 mr-3" />
                  Use My Current Location
                </Button>
                
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-red-50 border-2 border-red-200 text-red-700 p-4 rounded-xl"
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

        {/* Results */}
        {results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-8"
          >
            {/* Results Header */}
            <div className="text-center bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
              <h2 className="text-3xl font-bold text-slate-800 mb-2">
                {results.length} Recycling Centers Found
              </h2>
              <p className="text-lg text-slate-600">
                {coords ? `Within ${radius} miles of your location` : `Near your search location`}
              </p>
              <Button
                onClick={clearSearch}
                variant="outline"
                className="mt-4"
              >
                <X className="h-4 w-4 mr-2" />
                New Search
              </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Results List */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800">Results</h3>
                {results.map((result, index) => (
                  <motion.div
                    key={result.place_id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <h4 className="font-bold text-lg text-slate-800">{result.name}</h4>
                        <div className="flex gap-2">
                          {result.accepts_batteries && (
                            <Badge className="bg-green-100 text-green-800">Accepts Batteries</Badge>
                          )}
                          {result.verified && (
                            <Badge className="bg-blue-100 text-blue-800">Verified</Badge>
                          )}
                        </div>
                      </div>
                      
                      <p className="text-slate-600">{result.formatted_address}</p>
                      
                      {result.distance_miles && (
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                          <Navigation className="h-4 w-4" />
                          {result.distance_miles.toFixed(1)} miles away
                        </div>
                      )}
                      
                      {result.rating && (
                        <div className="flex items-center gap-2 text-sm">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-medium">{result.rating}</span>
                            <span className="text-slate-500">({result.user_ratings_total} reviews)</span>
                          </div>
                        </div>
                      )}
                      
                      <div className="flex gap-2">
                        {result.phone && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-xs"
                            onClick={() => window.open(`tel:${result.phone}`)}
                          >
                            <Phone className="h-3 w-3 mr-1" />
                            Call
                          </Button>
                        )}
                        {result.website && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="text-xs"
                            onClick={() => window.open(result.website, '_blank')}
                          >
                            <Globe className="h-3 w-3 mr-1" />
                            Website
                          </Button>
                        )}
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-xs"
                          onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${result.lat},${result.lng}`, '_blank')}
                        >
                          <Navigation className="h-3 w-3 mr-1" />
                          Directions
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Map */}
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800">Map View</h3>
                <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20">
                  <DropOffMap locations={mapLocations} />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="flex items-center justify-center py-16">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-white" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-slate-800">Searching for recycling centers...</h3>
                <p className="text-slate-600">Please wait while we find nearby locations</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
