'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Battery, BatteryType, HealthStatus, BatteryStatus } from '@/types/battery';
import { Recycle, ArrowLeft, MapPin, Loader2 } from 'lucide-react';
import { dallasCall2RecycleLocations } from '@/data/call2recycle-dallas'
import { getBatteryById, markBatteryAsRecycled } from '@/lib/batteries'
import { Navbar } from '@/components/Navbar'

interface AutocompleteSuggestion {
  place_id: string
  description: string
  structured_formatting?: {
    main_text: string
    secondary_text: string
  }
}

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(t)
  }, [value, delay])
  return debounced
}

export default function RecycleBatteryPage() {
  const params = useParams();
  const router = useRouter();
  const batteryId = params.id as string;

  const [recycleLocation, setRecycleLocation] = useState('');
  const [recycleDate, setRecycleDate] = useState(new Date().toISOString().split('T')[0]);
  const [notes, setNotes] = useState('');
  const [confirmRecycle, setConfirmRecycle] = useState(false);
  const [isRecycling, setIsRecycling] = useState(false);
  const [suggestions, setSuggestions] = useState<AutocompleteSuggestion[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [loadingSuggestions, setLoadingSuggestions] = useState(false)
  const [battery, setBattery] = useState<Battery | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const debouncedQuery = useDebounce(recycleLocation, 250)

  // Load battery from localStorage
  useEffect(() => {
    const loadedBattery = getBatteryById(batteryId)
    if (loadedBattery) {
      setBattery(loadedBattery)
    } else {
      // Battery not found, redirect to batteries page
      router.push('/batteries')
    }
  }, [batteryId, router])

  useEffect(() => {
    const q = debouncedQuery.trim()
    if (q.length < 2) {
      setSuggestions([])
      setShowSuggestions(false)
      return
    }
    const fetchAutocomplete = async () => {
      try {
        setLoadingSuggestions(true)
        const res = await fetch(`/api/places/autocomplete?input=${encodeURIComponent(q)}`)
        const data = await res.json()
        const apiSuggestions: AutocompleteSuggestion[] = data.predictions || []
        if (apiSuggestions.length > 0) {
          setSuggestions(apiSuggestions)
          setShowSuggestions(true)
        } else {
          // Fallback to local Dallas dataset
          const local = dallasCall2RecycleLocations
            .filter(loc =>
              `${loc.name} ${loc.address} ${loc.city} ${loc.state} ${loc.zipCode}`
                .toLowerCase()
                .includes(q.toLowerCase())
            )
            .slice(0, 8)
            .map(loc => ({
              place_id: loc.id,
              description: `${loc.name}, ${loc.address}, ${loc.city}, ${loc.state} ${loc.zipCode}`,
              structured_formatting: {
                main_text: loc.name,
                secondary_text: `${loc.address}, ${loc.city}, ${loc.state} ${loc.zipCode}`
              }
            }))
          setSuggestions(local)
          setShowSuggestions(local.length > 0)
        }
      } catch (_) {
        // Network/API failure fallback - local dataset
        const local = dallasCall2RecycleLocations
          .filter(loc =>
            `${loc.name} ${loc.address} ${loc.city} ${loc.state} ${loc.zipCode}`
              .toLowerCase()
              .includes(q.toLowerCase())
          )
          .slice(0, 8)
          .map(loc => ({
            place_id: loc.id,
            description: `${loc.name}, ${loc.address}, ${loc.city}, ${loc.state} ${loc.zipCode}`,
            structured_formatting: {
              main_text: loc.name,
              secondary_text: `${loc.address}, ${loc.city}, ${loc.state} ${loc.zipCode}`
            }
          }))
        setSuggestions(local)
        setShowSuggestions(local.length > 0)
      } finally {
        setLoadingSuggestions(false)
      }
    }
    fetchAutocomplete()
  }, [debouncedQuery])

  const handleSelectSuggestion = async (s: AutocompleteSuggestion) => {
    setRecycleLocation(s.description)
    setShowSuggestions(false)
  }

  const handleRecycle = async () => {
    if (!confirmRecycle || !battery) return;
    
    setIsRecycling(true);
    
    // Mark battery as recycled in localStorage
    markBatteryAsRecycled(batteryId);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Redirect back to batteries page
    router.push('/batteries');
  };

  const handleCancel = () => {
    router.back();
  };

  if (!battery) {
    return (
      <div className="min-h-screen relative">
        <Navbar />
        <div className="container-max py-8 text-center">
          <p className="text-text-primary">Loading battery...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative">
      <Navbar />
      <div className="container-max py-8">
        <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4 mb-6">
            <Button
              variant="ghost"
              onClick={handleCancel}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
              <h1 className="text-3xl font-bold text-text-primary flex items-center gap-3">
              <Recycle className="h-8 w-8 text-accent-recycle" />
              Recycle Battery
            </h1>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="space-y-6"
        >
          {/* Battery Info */}
          <Card className="lyt-card">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-text-primary flex items-center gap-2">
                <span className="text-2xl">🔋</span>
                Battery to Recycle
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-text-secondary">Type</Label>
                  <p className="text-lg font-semibold text-text-primary">{battery.type}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-text-secondary">Brand</Label>
                  <p className="text-lg font-semibold text-text-primary">{battery.brand || 'N/A'}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-text-secondary">Model</Label>
                  <p className="text-lg font-semibold text-text-primary">{battery.model || 'N/A'}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-text-secondary">Health Status</Label>
                  <Badge variant="destructive" className="mt-1">
                    {battery.health}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recycle Details */}
          <Card className="lyt-card">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-text-primary flex items-center gap-2">
                <MapPin className="h-6 w-6 text-accent-interaction" />
                Recycle Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Label htmlFor="location" className="text-sm font-medium text-text-secondary">
                  Drop-off Location
                </Label>
                <Input
                  id="location"
                  ref={inputRef}
                  value={recycleLocation}
                  onChange={(e) => setRecycleLocation(e.target.value)}
                  placeholder="e.g., Best Buy, Home Depot, Local Recycling Center"
                  className="mt-1"
                  onFocus={() => recycleLocation.length >= 2 && setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                />
                {showSuggestions && suggestions.length > 0 && (
                  <div
                    className="absolute z-50 mt-2 w-full rounded-xl border border-border-dark shadow-md max-h-64 overflow-auto"
                    style={{ backgroundColor: '#161616' }}
                  >
                    {suggestions.map((s) => (
                      <button
                        key={s.place_id}
                        type="button"
                        onClick={() => handleSelectSuggestion(s)}
                        className="w-full text-left px-3 py-2 hover:bg-accent-healthy/10 text-text-primary"
                      >
                        <div className="font-medium text-text-primary">{s.structured_formatting?.main_text || s.description}</div>
                        {s.structured_formatting?.secondary_text && (
                          <div className="text-xs text-text-secondary">{s.structured_formatting.secondary_text}</div>
                        )}
                      </button>
                    ))}
                    {loadingSuggestions && (
                      <div className="flex items-center gap-2 px-3 py-2 text-text-secondary text-sm">
                        <Loader2 className="h-4 w-4 animate-spin" /> Searching...
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="date" className="text-sm font-medium text-text-secondary">
                  Recycle Date
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={recycleDate}
                  onChange={(e) => setRecycleDate(e.target.value)}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="notes" className="text-sm font-medium text-text-secondary">
                  Notes (Optional)
                </Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any additional notes about the recycling process..."
                  className="mt-1"
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Confirmation */}
          <Card className="ly-card border-accent-recycle/30 bg-accent-recycle/10">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <Checkbox
                  id="confirm"
                  checked={confirmRecycle}
                  onCheckedChange={(checked) => setConfirmRecycle(checked as boolean)}
                />
                <div className="flex-1">
                  <Label htmlFor="confirm" className="text-sm font-medium text-text-primary cursor-pointer">
                    I confirm that I have responsibly recycled this battery at the specified location
                  </Label>
                  <p className="text-xs text-text-secondary mt-1">
                    By checking this box, you confirm that the battery has been properly disposed of at a certified recycling facility.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button
              variant="outline"
              onClick={handleCancel}
              className="flex-1"
              disabled={isRecycling}
            >
              Cancel
            </Button>
            <Button
              onClick={handleRecycle}
              disabled={!confirmRecycle || isRecycling}
              className="flex-1 bg-accent-recycle hover:bg-accent-recycle/80 text-white"
            >
              {isRecycling ? (
                <div className="flex items-center gap-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Recycling...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Recycle className="h-4 w-4" />
                  Mark as Recycled
                </div>
              )}
            </Button>
          </div>
        </motion.div>
        </div>
      </div>
    </div>
  );
}
