import { NextRequest, NextResponse } from 'next/server'

interface DropOffLocation {
  id: string
  name: string
  address: string
  latitude: number
  longitude: number
  phone?: string
  url?: string
  distance?: number
}

// Mock API key - in production, this should be in environment variables
const EARTH911_API_KEY = process.env.EARTH911_API_KEY || 'demo_key'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const zip = searchParams.get('zip')
  const lat = searchParams.get('lat')
  const lng = searchParams.get('lng')

  try {
    let locations: DropOffLocation[] = []

    if (zip) {
      // Fetch from Earth911 API using ZIP code
      locations = await fetchLocationsByZip(zip)
    } else if (lat && lng) {
      // Fetch from Earth911 API using coordinates
      locations = await fetchLocationsByCoordinates(parseFloat(lat), parseFloat(lng))
    } else {
      return NextResponse.json({ error: 'Either zip or lat/lng parameters are required' }, { status: 400 })
    }

    return NextResponse.json(locations)
  } catch (error) {
    console.error('Error fetching drop-off locations:', error)
    
    // Fallback to mock data if API fails
    const mockLocations = getMockLocations(zip || 'default')
    return NextResponse.json(mockLocations)
  }
}

async function fetchLocationsByZip(zip: string): Promise<DropOffLocation[]> {
  try {
    // Earth911 API call for postal data
    const postalResponse = await fetch(
      `https://api.earth911.com/earth911.getPostalData?api_key=${EARTH911_API_KEY}&postal_code=${zip}&country=US`
    )
    
    if (!postalResponse.ok) {
      throw new Error('Failed to fetch postal data')
    }
    
    const postalData = await postalResponse.json()
    
    // Search for battery recycling locations
    const searchResponse = await fetch(
      `https://api.earth911.com/earth911.searchLocations?api_key=${EARTH911_API_KEY}&latitude=${postalData.result.latitude}&longitude=${postalData.result.longitude}&material_id=4&max_results=10`
    )
    
    if (!searchResponse.ok) {
      throw new Error('Failed to search locations')
    }
    
    const searchData = await searchResponse.json()
    
    // Transform Earth911 data to our format
    const locations: DropOffLocation[] = searchData.result.map((location: any, index: number) => ({
      id: `earth911_${location.location_id}`,
      name: location.description || `Recycling Center ${index + 1}`,
      address: `${location.address}, ${location.city}, ${location.state} ${location.postal_code}`,
      latitude: location.latitude,
      longitude: location.longitude,
      phone: location.phone,
      url: location.url
    }))
    
    return locations
  } catch (error) {
    console.error('Earth911 API error:', error)
    throw error
  }
}

async function fetchLocationsByCoordinates(lat: number, lng: number): Promise<DropOffLocation[]> {
  try {
    // Search for battery recycling locations using coordinates
    const searchResponse = await fetch(
      `https://api.earth911.com/earth911.searchLocations?api_key=${EARTH911_API_KEY}&latitude=${lat}&longitude=${lng}&material_id=4&max_results=10`
    )
    
    if (!searchResponse.ok) {
      throw new Error('Failed to search locations')
    }
    
    const searchData = await searchResponse.json()
    
    // Transform Earth911 data to our format
    const locations: DropOffLocation[] = searchData.result.map((location: any, index: number) => ({
      id: `earth911_${location.location_id}`,
      name: location.description || `Recycling Center ${index + 1}`,
      address: `${location.address}, ${location.city}, ${location.state} ${location.postal_code}`,
      latitude: location.latitude,
      longitude: location.longitude,
      phone: location.phone,
      url: location.url
    }))
    
    return locations
  } catch (error) {
    console.error('Earth911 API error:', error)
    throw error
  }
}

// Fallback mock data when API fails
function getMockLocations(zip: string): DropOffLocation[] {
  const mockData = [
    {
      id: 'mock_1',
      name: 'Green Earth Recycling Center',
      address: '1420 Main St, Dallas, TX 75201',
      latitude: 32.7767,
      longitude: -96.7970,
      phone: '(214) 555-0123',
      url: 'https://maps.google.com'
    },
    {
      id: 'mock_2',
      name: 'EcoDrop Battery Recycling',
      address: '850 Commerce St, Dallas, TX 75202',
      latitude: 32.7767,
      longitude: -96.7970,
      phone: '(214) 555-0456',
      url: 'https://maps.google.com'
    },
    {
      id: 'mock_3',
      name: 'Best Buy - Electronics Recycling',
      address: '1234 Retail Ave, Dallas, TX 75203',
      latitude: 32.7767,
      longitude: -96.7970,
      phone: '(214) 555-0789',
      url: 'https://maps.google.com'
    },
    {
      id: 'mock_4',
      name: 'Home Depot - Battery Drop-Off',
      address: '5678 Hardware Blvd, Dallas, TX 75204',
      latitude: 32.7767,
      longitude: -96.7970,
      phone: '(214) 555-0321',
      url: 'https://maps.google.com'
    },
    {
      id: 'mock_5',
      name: 'Target - Electronics Recycling',
      address: '9012 Shopping Plaza, Dallas, TX 75205',
      latitude: 32.7767,
      longitude: -96.7970,
      phone: '(214) 555-0654',
      url: 'https://maps.google.com'
    }
  ]

  return mockData.map(location => ({
    ...location,
    distance: Math.floor(Math.random() * 10) + 1 // Random distance for demo
  }))
}
