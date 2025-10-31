'use client'

import { Battery, BatteryStatus } from '@/types/battery'

const BATTERIES_STORAGE_KEY = 'lyt_batteries_collection'

export function saveBatteries(batteries: Battery[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(BATTERIES_STORAGE_KEY, JSON.stringify(batteries))
}

export function getBatteries(): Battery[] {
  if (typeof window === 'undefined') return []
  const batteriesJson = localStorage.getItem(BATTERIES_STORAGE_KEY)
  if (!batteriesJson) return []
  try {
    const batteries = JSON.parse(batteriesJson)
    // Convert date strings back to Date objects
    return batteries.map((battery: any) => ({
      ...battery,
      scannedAt: new Date(battery.scannedAt),
      recycledAt: battery.recycledAt ? new Date(battery.recycledAt) : null,
      createdAt: new Date(battery.createdAt),
      updatedAt: new Date(battery.updatedAt)
    }))
  } catch (error) {
    console.error('Error parsing batteries from localStorage:', error)
    return []
  }
}

export function addBattery(battery: Battery) {
  const batteries = getBatteries()
  const updatedBatteries = [...batteries, battery]
  saveBatteries(updatedBatteries)
  return updatedBatteries
}

export function updateBattery(id: string, updates: Partial<Battery>) {
  const batteries = getBatteries()
  const updatedBatteries = batteries.map(battery => 
    battery.id === id 
      ? { ...battery, ...updates, updatedAt: new Date() }
      : battery
  )
  saveBatteries(updatedBatteries)
  return updatedBatteries
}

export function deleteBattery(id: string) {
  const batteries = getBatteries()
  const updatedBatteries = batteries.filter(battery => battery.id !== id)
  saveBatteries(updatedBatteries)
  return updatedBatteries
}

export function getBatteryById(id: string): Battery | null {
  const batteries = getBatteries()
  return batteries.find(battery => battery.id === id) || null
}

export function markBatteryAsRecycled(id: string) {
  return updateBattery(id, {
    status: BatteryStatus.RECYCLED,
    recycledAt: new Date()
  })
}

export function markBatteryAsRecharged(id: string) {
  return updateBattery(id, {
    status: BatteryStatus.RECHARGED
  })
}

