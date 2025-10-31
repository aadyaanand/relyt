/**
 * Geocoding utilities using FREE OpenStreetMap Nominatim API
 * No API keys or payments required!
 */

export interface GeocodeResult {
  lat: number
  lng: number
  formatted_address?: string
  place_id?: string
  source: 'google' | 'nominatim'
}

export interface GeocodeError {
  error: string
  source: 'google' | 'nominatim'
}

/**
 * Convert degrees to radians
 */
function toRad(deg: number): number {
  return deg * Math.PI / 180
}

/**
 * Calculate distance between two points using Haversine formula
 */
export function haversineMiles(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 3958.8 // Earth's radius in miles
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon/2)**2
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  return R * c
}

/**
 * Geocode using Google Maps Geocoding API
 */
async function geocodeGoogle(address: string): Promise<GeocodeResult> {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY
  if (!apiKey) {
    throw new Error('Google Maps API key not configured')
  }

  const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${apiKey}`
  
  const response = await fetch(url)
  const data = await response.json()

  if (data.status !== 'OK' || !data.results || data.results.length === 0) {
    throw new Error(`Google geocoding failed: ${data.status}`)
  }

  const result = data.results[0]
  const location = result.geometry.location

  return {
    lat: location.lat,
    lng: location.lng,
    formatted_address: result.formatted_address,
    place_id: result.place_id,
    source: 'google'
  }
}

/**
 * Geocode using OpenStreetMap Nominatim (fallback)
 */
async function geocodeNominatim(address: string): Promise<GeocodeResult> {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1&countrycodes=us`
  
  const response = await fetch(url, {
    headers: {
      'User-Agent': 'LYT-Battery-App/1.0'
    }
  })
  
  const data = await response.json()

  if (!data || data.length === 0) {
    throw new Error('Nominatim geocoding failed: No results')
  }

  const result = data[0]

  return {
    lat: parseFloat(result.lat),
    lng: parseFloat(result.lon),
    formatted_address: result.display_name,
    source: 'nominatim'
  }
}

/**
 * Main geocoding function using FREE Nominatim API
 */
export async function geocode(address: string): Promise<GeocodeResult> {
  // Use Nominatim as primary (completely free!)
  try {
    return await geocodeNominatim(address)
  } catch (error) {
    console.warn('Geocoding failed for:', address, error)
    throw new Error(`Geocoding failed for "${address}". Please try a more specific address.`)
  }
}

/**
 * Normalize address for caching
 */
export function normalizeAddress(address: string): string {
  return address
    .toLowerCase()
    .replace(/[^\w\s]/g, '') // Remove punctuation
    .replace(/\s+/g, ' ')    // Collapse whitespace
    .trim()
}

/**
 * Simple in-memory cache for geocoding results
 */
class GeocodeCache {
  private cache = new Map<string, { result: GeocodeResult; timestamp: number }>()
  private ttl = 24 * 60 * 60 * 1000 // 24 hours

  get(key: string): GeocodeResult | null {
    const entry = this.cache.get(key)
    if (!entry) return null
    
    if (Date.now() - entry.timestamp > this.ttl) {
      this.cache.delete(key)
      return null
    }
    
    return entry.result
  }

  set(key: string, result: GeocodeResult): void {
    this.cache.set(key, { result, timestamp: Date.now() })
  }
}

const geocodeCache = new GeocodeCache()

/**
 * Cached geocoding function
 */
export async function geocodeCached(address: string): Promise<GeocodeResult> {
  const normalized = normalizeAddress(address)
  const cached = geocodeCache.get(normalized)
  
  if (cached) {
    return cached
  }

  const result = await geocode(address)
  geocodeCache.set(normalized, result)
  
  return result
}

