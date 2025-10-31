import { Battery, BatteryStatus } from '@/types/battery'
import { calculateBatteryImpact, calculateTotalImpact } from './impactCalc'

export interface ImpactStats {
  batteriesTracked: number
  batteriesRecycled: number
  wasteDiverted: number
  co2Offset: number
  waterSaved: number
  ecoPoints: number
}

export function calculateImpactStats(batteries: Battery[]): ImpactStats {
  const batteriesTracked = batteries.length
  const batteriesRecycled = batteries.filter(b => b.status === BatteryStatus.RECYCLED).length
  
  // Calculate impact only for recycled batteries
  const recycledBatteries = batteries.filter(b => b.status === BatteryStatus.RECYCLED)
  const impactMetrics = recycledBatteries.map(battery => 
    calculateBatteryImpact(battery.type, 1)
  )
  
  const totalImpact = calculateTotalImpact(impactMetrics)
  
  // Calculate eco points for tracked batteries too (smaller amount)
  const trackedPoints = batteries.length * 2 // 2 points per tracked battery
  const recycledPoints = totalImpact.ecoPoints // Full points for recycled batteries
  
  return {
    batteriesTracked,
    batteriesRecycled,
    wasteDiverted: totalImpact.wasteDiverted,
    co2Offset: totalImpact.co2Offset,
    waterSaved: totalImpact.waterSaved,
    ecoPoints: trackedPoints + recycledPoints
  }
}

