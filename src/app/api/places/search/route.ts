import { NextRequest, NextResponse } from 'next/server'
import { geocodeCached, haversineMiles } from '@/lib/geocode'
import { 
  nearbySearchCached, 
  textSearchCached, 
  getPlaceDetails, 
  milesToMeters, 
  deduplicatePlaces, 
  acceptsBatteries,
  PlacesSearchResult 
} from '@/lib/places'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('query')
    const latParam = searchParams.get('lat')
    const lngParam = searchParams.get('lng')
    const radiusMiles = Number(searchParams.get('radius') || '10')
    const page = Number(searchParams.get('page') || '1')
    const perPage = Number(searchParams.get('perPage') || '10')

    // Validate parameters
    if (!query && (!latParam || !lngParam)) {
      return NextResponse.json(
        { error: 'Either query or lat/lng parameters are required' }, 
        { status: 400 }
      )
    }

    if (radiusMiles < 1 || radiusMiles > 50) {
      return NextResponse.json(
        { error: 'Radius must be between 1 and 50 miles' }, 
        { status: 400 }
      )
    }

    let lat: number, lng: number

    // Get coordinates
    if (latParam && lngParam) {
      lat = Number(latParam)
      lng = Number(lngParam)
    } else if (query) {
      const geocodeResult = await geocodeCached(query)
      lat = geocodeResult.lat
      lng = geocodeResult.lng
    } else {
      return NextResponse.json(
        { error: 'Unable to determine location' }, 
        { status: 400 }
      )
    }

    const radiusMeters = milesToMeters(radiusMiles)
    let places: any[] = []

    // Define keywords array
    const keywords = [
      'battery recycling',
      'battery drop-off', 
      'electronics recycling',
      'battery disposal'
    ]

    try {
      // Primary search: Nearby Search with battery recycling keywords
      for (const keyword of keywords) {
        try {
          const results = await nearbySearchCached(lat, lng, radiusMeters, keyword)
          places.push(...results)
        } catch (error) {
          console.warn(`Nearby search failed for keyword "${keyword}":`, error)
        }
      }

      // If no results from nearby search, try text search
      if (places.length === 0 && query) {
        try {
          const textResults = await textSearchCached(`${query} battery recycling`, lat, lng, radiusMeters)
          places.push(...textResults)
        } catch (error) {
          console.warn('Text search failed:', error)
        }
      }

      // If still no results, try broader text search
      if (places.length === 0) {
        try {
          const broadResults = await textSearchCached('electronics recycling center', lat, lng, radiusMeters)
          places.push(...broadResults)
        } catch (error) {
          console.warn('Broad text search failed:', error)
        }
      }

    } catch (error) {
      console.error('Places search error:', error)
      return NextResponse.json(
        { error: 'Failed to search for battery recycling locations.' }, 
        { status: 500 }
      )
    }

    // If no results found, return empty results (no mock data)
    if (places.length === 0) {
      console.log('No battery recycling locations found in the specified area')
      return NextResponse.json({
        query: { lat, lng, radiusMiles, page, perPage },
        total: 0,
        results: [],
        search_info: {
          keywords_used: keywords,
          search_method: 'nearby_search',
          cache_hit: false
        }
      })
    }

    // Deduplicate and normalize results
    const dedupedPlaces = deduplicatePlaces(places)

    // Convert to our format and compute distances
    const results: PlacesSearchResult[] = dedupedPlaces.map(place => ({
      place_id: place.place_id,
      name: place.name,
      formatted_address: place.formatted_address,
      lat: place.geometry.location.lat,
      lng: place.geometry.location.lng,
      distance_miles: haversineMiles(lat, lng, place.geometry.location.lat, place.geometry.location.lng),
      rating: place.rating,
      user_ratings_total: place.user_ratings_total,
      business_status: place.business_status,
      accepts_batteries: acceptsBatteries(place),
      verified: place.business_status === 'OPERATIONAL'
    }))

    // Sort by distance
    results.sort((a, b) => (a.distance_miles || 0) - (b.distance_miles || 0))

    // Enrich top results with detailed information
    const topResults = results.slice(0, Math.min(10, perPage * 2))
    const enrichedResults = await Promise.all(
      topResults.map(async (result) => {
        try {
          const details = await getPlaceDetails(result.place_id)
          if (details) {
            return {
              ...result,
              phone: details.formatted_phone_number,
              website: details.website,
              opening_hours: details.opening_hours
            }
          }
        } catch (error) {
          console.warn(`Failed to get details for ${result.place_id}:`, error)
        }
        return result
      })
    )

    // Paginate results
    const startIndex = (page - 1) * perPage
    const endIndex = startIndex + perPage
    const paginatedResults = enrichedResults.slice(startIndex, endIndex)

    const response = {
      query: {
        lat,
        lng,
        radius_miles: radiusMiles,
        page,
        per_page: perPage
      },
      total: enrichedResults.length,
      results: paginatedResults,
      search_info: {
        keywords_used: keywords,
        search_method: places.length > 0 ? 'nearby_search' : 'text_search',
        cache_hit: false // We could track this if needed
      }
    }

    return NextResponse.json(response)

  } catch (error) {
    console.error('Places search API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    )
  }
}

