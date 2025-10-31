import { NextRequest, NextResponse } from 'next/server'
import { getPlaceDetails } from '@/lib/places'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const placeId = searchParams.get('place_id')

    if (!placeId) {
      return NextResponse.json(
        { error: 'place_id parameter is required' }, 
        { status: 400 }
      )
    }

    const details = await getPlaceDetails(placeId)

    if (!details) {
      return NextResponse.json(
        { error: 'Place not found' }, 
        { status: 404 }
      )
    }

    return NextResponse.json(details)

  } catch (error) {
    console.error('Place details API error:', error)
    return NextResponse.json(
      { error: 'Failed to get place details' }, 
      { status: 500 }
    )
  }
}
