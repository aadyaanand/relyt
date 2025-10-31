'use client'

import React, { useEffect, useRef, useState } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Navigation } from 'lucide-react'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'

import { DropOffLocation } from '@/types/battery'

interface DropOffMapProps {
  locations: DropOffLocation[]
  className?: string
}

export function DropOffMap({ locations, className = '' }: DropOffMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<L.Map | null>(null)
  const markersRef = useRef<L.Marker[]>([])
  const [mapLoaded, setMapLoaded] = useState(false)

  useEffect(() => {
    if (!mapRef.current || locations.length === 0) return

    // Initialize Leaflet map
    const initializeMap = async () => {
      try {
        // Calculate center point from locations
        const centerLat = locations.reduce((sum, loc) => sum + loc.latitude, 0) / locations.length
        const centerLng = locations.reduce((sum, loc) => sum + loc.longitude, 0) / locations.length

        // Create map instance
        const map = L.map(mapRef.current!, {
          center: [centerLat, centerLng],
          zoom: 12,
          zoomControl: false
        })

        // Add dark tile layer (CartoDB Dark Matter)
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
          subdomains: 'abcd',
          maxZoom: 19
        }).addTo(map)

        mapInstanceRef.current = map

        // Add zoom control
        L.control.zoom({
          position: 'topright'
        }).addTo(map)

        // Clear existing markers
        markersRef.current.forEach(marker => marker.removeFrom(map))
        markersRef.current = []

        // Add markers for each location
        locations.forEach((location, index) => {
          const customIcon = L.divIcon({
            className: 'custom-marker',
            html: `
              <div style="
                background: linear-gradient(135deg, #6ED483, #9EE493);
                width: 30px;
                height: 30px;
                border-radius: 50% 50% 50% 0;
                transform: rotate(-45deg);
                border: 3px solid white;
                box-shadow: 0 3px 14px rgba(0,0,0,0.4);
              "></div>
            `,
            iconSize: [30, 30],
            iconAnchor: [0, 30],
            popupAnchor: [15, -30]
          })

          const marker = L.marker([location.latitude, location.longitude], {
            icon: customIcon
          })
            .addTo(map)
            .bindPopup(`
              <div style="
                min-width: 250px;
                background: #161616;
                color: #F5F5F5;
                font-family: 'Manrope', sans-serif;
                padding: 0.75rem;
                border-radius: 0.5rem;
                border: 1px solid #2C2C2C;
              ">
                <h3 style="font-weight: bold; font-size: 1.125rem; color: #F5F5F5; margin-bottom: 0.5rem;">
                  ${location.name}
                </h3>
                <div style="color: #A1A1AA; font-size: 0.875rem; margin-bottom: 0.5rem;">
                  <p style="margin: 0.25rem 0; color: #F5F5F5;">${location.address}</p>
                  <p style="margin: 0.25rem 0; color: #A1A1AA;">${location.city}, ${location.state} ${location.zipCode}</p>
                  ${location.phone ? `<p style="color: #22c55e; font-weight: 500; margin: 0.25rem 0;">${location.phone}</p>` : ''}
                </div>
                <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.75rem;">
                  ${location.verified ? '<span style="display: inline-flex; align-items: center; padding: 0.25rem 0.5rem; background: rgba(34, 197, 94, 0.2); color: #22c55e; font-size: 0.75rem; font-weight: 500; border-radius: 9999px; border: 1px solid rgba(34, 197, 94, 0.3);">✓ Verified</span>' : ''}
                  ${location.ecoBadges.map(badge => `<span style="display: inline-flex; align-items: center; padding: 0.25rem 0.5rem; background: rgba(54, 162, 235, 0.2); color: #36a2eb; font-size: 0.75rem; font-weight: 500; border-radius: 9999px; border: 1px solid rgba(54, 162, 235, 0.3);">${badge}</span>`).join('')}
                </div>
                ${location.distance ? `<div style="font-size: 0.75rem; color: #A1A1AA; margin-top: 0.5rem;">📍 ${location.distance} miles away</div>` : ''}
              </div>
            `)

          markersRef.current.push(marker)

          // Animate marker appearance
          setTimeout(() => {
            const el = marker.getElement()
            if (el) {
              el.style.opacity = '1'
              el.style.transition = 'opacity 0.3s ease'
            }
          }, index * 100)
        })

        map.whenReady(() => {
          setMapLoaded(true)
        })

        return () => {
          map.remove()
        }
      } catch (error) {
        console.error('Error initializing map:', error)
        setMapLoaded(false)
      }
    }

    initializeMap()

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove()
        markersRef.current = []
      }
    }
  }, [locations])

  if (locations.length === 0) {
    return (
      <Card className={`bg-transparent backdrop-blur-sm border border-white/20 shadow-none ${className}`}>
        <CardContent className="p-12">
          <div className="text-center space-y-6">
            <div className="w-20 h-20 mx-auto border border-white/20 rounded-2xl flex items-center justify-center">
              <div className="text-3xl">🗺️</div>
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-white">No locations to display</h3>
              <p className="text-gray-300">Search for recycling centers to see them on the map</p>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={`bg-transparent backdrop-blur-sm border border-white/20 shadow-none ${className}`}>
      <CardContent className="p-0">
        {/* Map Container */}
        <div 
          ref={mapRef}
          className="h-[500px] w-full rounded-t-2xl relative overflow-hidden"
        >
          {/* Loading overlay */}
          {!mapLoaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-black">
              <div className="text-center space-y-6">
                <div className="w-20 h-20 mx-auto border border-white/20 rounded-2xl flex items-center justify-center">
                  <div className="text-3xl">🗺️</div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-white">Loading Interactive Map</h3>
                  <p className="text-gray-300 text-sm">
                    Initializing map with {locations.length} recycling centers
                  </p>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Map Controls */}
        <div className="p-6 bg-transparent border-t border-white/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border border-white/20 rounded-full"></div>
                <span className="text-sm font-medium text-gray-200">{locations.length} recycling centers</span>
              </div>
              <div className="text-sm text-gray-400">
                Click markers for details
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="text-sm font-medium border border-white/20 text-white hover:bg-white/10 hover:border-white/40 rounded-xl px-4 py-2 transition-all duration-200"
              onClick={() => {
                if (mapInstanceRef.current && locations.length > 0) {
                  const centerLat = locations.reduce((sum, loc) => sum + loc.latitude, 0) / locations.length
                  const centerLng = locations.reduce((sum, loc) => sum + loc.longitude, 0) / locations.length
                  mapInstanceRef.current.setView([centerLat, centerLng], 13)
                }
              }}
            >
              <Navigation className="h-4 w-4 mr-2" />
              Center Map
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
