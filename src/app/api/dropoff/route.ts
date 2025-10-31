import { NextRequest, NextResponse } from 'next/server'
import { DropOffLocation, BatteryType } from '@/types/battery'
import { findLocationsNear, Call2RecycleLocation } from '@/data/call2recycle-dallas'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const zip = searchParams.get('zip')
  const lat = searchParams.get('lat')
  const lng = searchParams.get('lng')

  try {
    // Use Call2Recycle database - REAL Dallas area battery recycling locations
    const c2rLocations = findLocationsNear(zip || undefined, lat ? parseFloat(lat) : undefined, lng ? parseFloat(lng) : undefined)
    
    // Convert Call2Recycle locations to DropOffLocation format
    const locations: DropOffLocation[] = c2rLocations.map(loc => convertToDropOffLocation(loc))
    
    return NextResponse.json(locations)
  } catch (error) {
    console.error('Error fetching drop-off locations:', error)
    return NextResponse.json([])
  }
}

function convertToDropOffLocation(loc: Call2RecycleLocation): DropOffLocation {
  // Map Call2Recycle accepted types to our BatteryType enum
  const acceptsTypes: BatteryType[] = []
  
  loc.acceptsTypes.forEach(type => {
    if (type.toLowerCase().includes('aa')) acceptsTypes.push(BatteryType.AA)
    if (type.toLowerCase().includes('aaa')) acceptsTypes.push(BatteryType.AAA)
    if (type.toLowerCase().includes('lithium')) acceptsTypes.push(BatteryType.LITHIUM_ION)
    if (type.toLowerCase().includes('lead') || type.toLowerCase().includes('acid')) acceptsTypes.push(BatteryType.LEAD_ACID)
    if (type.toLowerCase().includes('rechargeable')) {
      acceptsTypes.push(BatteryType.LITHIUM_ION)
      acceptsTypes.push(BatteryType.NINE_VOLT)
    }
  })
  
  // Default types if none matched
  if (acceptsTypes.length === 0) {
    acceptsTypes.push(BatteryType.AA, BatteryType.AAA, BatteryType.C, BatteryType.D, BatteryType.NINE_VOLT, BatteryType.LITHIUM_ION)
  }
  
  return {
    id: loc.id,
    name: loc.name,
    address: loc.address,
    city: loc.city,
    state: loc.state,
    zipCode: loc.zipCode,
    latitude: loc.latitude,
    longitude: loc.longitude,
    phone: loc.phone,
    website: loc.website,
    acceptsTypes: [...new Set(acceptsTypes)], // Remove duplicates
    verified: loc.verified,
    ecoBadges: loc.verified ? ['Call2Recycle Verified', 'EPA Certified'] : ['Recycling Location'],
    hours: loc.hours || {},
    description: loc.description,
    createdAt: new Date(),
    updatedAt: new Date()
  }
}
