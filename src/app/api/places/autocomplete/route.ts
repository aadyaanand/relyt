import { NextRequest, NextResponse } from 'next/server'
import { getAutocompleteSuggestions } from '@/lib/places'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const input = searchParams.get('input')
    const types = searchParams.get('types') || 'establishment'
    const components = searchParams.get('components') || 'country:us'

    if (!input || input.length < 2) {
      return NextResponse.json(
        { error: 'Input must be at least 2 characters' }, 
        { status: 400 }
      )
    }

    const suggestions = await getAutocompleteSuggestions(input, types, components)

    return NextResponse.json({
      predictions: suggestions,
      status: 'OK'
    })

  } catch (error) {
    console.error('Autocomplete API error:', error)
    return NextResponse.json(
      { error: 'Failed to get suggestions' }, 
      { status: 500 }
    )
  }
}

