/**
 * Google Places API utilities for battery recycling locations
 */

export interface PlaceResult {
  place_id: string
  name: string
  formatted_address: string
  geometry: {
    location: {
      lat: number
      lng: number
    }
  }
  rating?: number
  user_ratings_total?: number
  price_level?: number
  types?: string[]
  business_status?: string
  vicinity?: string
}

export interface PlaceDetails {
  place_id: string
  name: string
  formatted_address: string
  formatted_phone_number?: string
  website?: string
  opening_hours?: {
    open_now?: boolean
    weekday_text?: string[]
  }
  geometry: {
    location: {
      lat: number
      lng: number
    }
  }
  rating?: number
  user_ratings_total?: number
  price_level?: number
  types?: string[]
  business_status?: string
}

export interface AutocompletePrediction {
  place_id: string
  description: string
  structured_formatting: {
    main_text: string
    secondary_text: string
  }
  types: string[]
}

export interface PlacesSearchResult {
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

/**
 * Convert miles to meters
 */
export function milesToMeters(miles: number): number {
  return Math.round(miles * 1609.344)
}

/**
 * Google Places Nearby Search
 */
export async function nearbySearch(
  lat: number, 
  lng: number, 
  radiusMeters: number, 
  keyword: string = 'battery recycling'
): Promise<PlaceResult[]> {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY
  if (!apiKey) {
    throw new Error('Google Maps API key is required to find real battery recycling locations. Please add GOOGLE_MAPS_API_KEY to your environment variables.')
  }

  const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=${radiusMeters}&keyword=${encodeURIComponent(keyword)}&type=point_of_interest&key=${apiKey}`
  
  const response = await fetch(url)
  const data = await response.json()

  if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
    throw new Error(`Google Places API error: ${data.status} - ${data.error_message || 'Unknown error'}`)
  }

  return data.results || []
}

/**
 * Google Places Text Search
 */
export async function textSearch(
  query: string,
  lat?: number,
  lng?: number,
  radiusMeters?: number
): Promise<PlaceResult[]> {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY
  if (!apiKey) {
    throw new Error('Google Maps API key is required to find real battery recycling locations. Please add GOOGLE_MAPS_API_KEY to your environment variables.')
  }

  let url = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(query)}&key=${apiKey}`
  
  if (lat && lng) {
    url += `&location=${lat},${lng}`
  }
  
  if (radiusMeters) {
    url += `&radius=${radiusMeters}`
  }
  
  const response = await fetch(url)
  const data = await response.json()

  if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
    throw new Error(`Google Places API error: ${data.status} - ${data.error_message || 'Unknown error'}`)
  }

  return data.results || []
}

/**
 * Get detailed information about a place
 */
export async function getPlaceDetails(placeId: string): Promise<PlaceDetails | null> {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY
  if (!apiKey) {
    throw new Error('Google Maps API key is required to get real place details. Please add GOOGLE_MAPS_API_KEY to your environment variables.')
  }

  try {
    const fields = 'name,formatted_address,formatted_phone_number,opening_hours,website,geometry,rating,user_ratings_total,price_level,types,business_status'
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=${fields}&key=${apiKey}`
    
    const response = await fetch(url)
    const data = await response.json()

    if (data.status !== 'OK') {
      console.warn(`Place details failed for ${placeId}: ${data.status} - ${data.error_message || 'Unknown error'}`)
      return null
    }

    return data.result
  } catch (error) {
    console.warn('Google Place Details failed:', error)
    return null
  }
}


/**
 * Places Autocomplete for search suggestions
 */
export async function getAutocompleteSuggestions(
  input: string,
  types: string = 'establishment',
  components: string = 'country:us'
): Promise<AutocompletePrediction[]> {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY
  if (!apiKey) {
    throw new Error('Google Maps API key is required for autocomplete suggestions. Please add GOOGLE_MAPS_API_KEY to your environment variables.')
  }

  const url = `https://maps.googleapis.com/maps/api/place/autocomplete/json?input=${encodeURIComponent(input)}&types=${types}&components=${components}&key=${apiKey}`
  
  const response = await fetch(url)
  const data = await response.json()

  if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
    throw new Error(`Google Places Autocomplete error: ${data.status} - ${data.error_message || 'Unknown error'}`)
  }

  return data.predictions || []
}

/**
 * Normalize place name for deduplication
 */
export function normalizePlaceName(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^\w\s]/g, '') // Remove punctuation
    .replace(/\s+/g, ' ')    // Collapse whitespace
    .trim()
}

/**
 * Check if a place likely accepts batteries based on name and types
 */
export function acceptsBatteries(place: PlaceResult | PlaceDetails): boolean {
  const name = normalizePlaceName(place.name)
  const types = place.types || []
  
  // Keywords that suggest battery acceptance
  const batteryKeywords = [
    'battery', 'electronics', 'recycling', 'drop-off', 'disposal',
    'best buy', 'home depot', 'lowes', 'target', 'walmart',
    'staples', 'office depot', 'radio shack', 'micro center'
  ]
  
  // Types that suggest battery acceptance
  const batteryTypes = [
    'electronics_store', 'hardware_store', 'department_store',
    'shopping_mall', 'store', 'establishment'
  ]
  
  const hasBatteryKeyword = batteryKeywords.some(keyword => name.includes(keyword))
  const hasBatteryType = types.some(type => batteryTypes.includes(type))
  
  return hasBatteryKeyword || hasBatteryType
}

/**
 * Deduplicate places by normalized name and address
 */
export function deduplicatePlaces(places: PlaceResult[]): PlaceResult[] {
  const seen = new Set<string>()
  const deduped: PlaceResult[] = []
  
  for (const place of places) {
    const key = `${normalizePlaceName(place.name)}|${normalizePlaceName(place.formatted_address)}`
    if (!seen.has(key)) {
      seen.add(key)
      deduped.push(place)
    }
  }
  
  return deduped
}

/**
 * Simple in-memory cache for Places API results
 */
class PlacesCache {
  private cache = new Map<string, { data: any; timestamp: number }>()
  private ttl = 15 * 60 * 1000 // 15 minutes

  get(key: string): any | null {
    const entry = this.cache.get(key)
    if (!entry) return null
    
    if (Date.now() - entry.timestamp > this.ttl) {
      this.cache.delete(key)
      return null
    }
    
    return entry.data
  }

  set(key: string, data: any): void {
    this.cache.set(key, { data, timestamp: Date.now() })
  }
}

const placesCache = new PlacesCache()

/**
 * Cached nearby search
 */
export async function nearbySearchCached(
  lat: number, 
  lng: number, 
  radiusMeters: number, 
  keyword: string = 'battery recycling'
): Promise<PlaceResult[]> {
  const cacheKey = `nearby:${lat.toFixed(4)}:${lng.toFixed(4)}:${radiusMeters}:${keyword}`
  const cached = placesCache.get(cacheKey)
  
  if (cached) {
    return cached
  }

  const results = await nearbySearch(lat, lng, radiusMeters, keyword)
  placesCache.set(cacheKey, results)
  
  return results
}

/**
 * Cached text search
 */
export async function textSearchCached(
  query: string,
  lat?: number,
  lng?: number,
  radiusMeters?: number
): Promise<PlaceResult[]> {
  const cacheKey = `text:${query}:${lat?.toFixed(4) || 'null'}:${lng?.toFixed(4) || 'null'}:${radiusMeters || 'null'}`
  const cached = placesCache.get(cacheKey)
  
  if (cached) {
    return cached
  }

  const results = await textSearch(query, lat, lng, radiusMeters)
  placesCache.set(cacheKey, results)
  
  return results
}
