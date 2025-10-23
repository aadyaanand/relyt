import { BatteryType } from '@/types/battery'

export interface ImpactMetrics {
  wasteDiverted: number // in pounds
  co2Offset: number // in kg CO2
  ecoPoints: number
  waterSaved: number // in gallons
}

export function calculateBatteryImpact(
  batteryType: BatteryType,
  quantity: number = 1
): ImpactMetrics {
  // Environmental impact data per battery (approximate)
  const impactData = {
    [BatteryType.AA]: {
      weight: 0.025, // pounds
      co2PerBattery: 0.15, // kg CO2
      ecoPoints: 10,
      waterSaved: 0.5 // gallons
    },
    [BatteryType.AAA]: {
      weight: 0.015,
      co2PerBattery: 0.12,
      ecoPoints: 8,
      waterSaved: 0.3
    },
    [BatteryType.C]: {
      weight: 0.08,
      co2PerBattery: 0.25,
      ecoPoints: 15,
      waterSaved: 0.8
    },
    [BatteryType.D]: {
      weight: 0.15,
      co2PerBattery: 0.35,
      ecoPoints: 20,
      waterSaved: 1.2
    },
    [BatteryType.NINE_VOLT]: {
      weight: 0.045,
      co2PerBattery: 0.18,
      ecoPoints: 12,
      waterSaved: 0.6
    },
    [BatteryType.LITHIUM_ION]: {
      weight: 0.12,
      co2PerBattery: 0.45,
      ecoPoints: 25,
      waterSaved: 1.5
    },
    [BatteryType.NICKEL_CADMIUM]: {
      weight: 0.08,
      co2PerBattery: 0.22,
      ecoPoints: 15,
      waterSaved: 0.7
    },
    [BatteryType.NICKEL_METAL_HYDRIDE]: {
      weight: 0.09,
      co2PerBattery: 0.28,
      ecoPoints: 18,
      waterSaved: 0.9
    },
    [BatteryType.LEAD_ACID]: {
      weight: 2.5,
      co2PerBattery: 1.2,
      ecoPoints: 50,
      waterSaved: 5.0
    },
    [BatteryType.BUTTON_CELL]: {
      weight: 0.005,
      co2PerBattery: 0.08,
      ecoPoints: 5,
      waterSaved: 0.2
    },
    [BatteryType.OTHER]: {
      weight: 0.05,
      co2PerBattery: 0.20,
      ecoPoints: 12,
      waterSaved: 0.6
    }
  }

  const data = impactData[batteryType]

  return {
    wasteDiverted: data.weight * quantity,
    co2Offset: data.co2PerBattery * quantity,
    ecoPoints: data.ecoPoints * quantity,
    waterSaved: data.waterSaved * quantity
  }
}

export function calculateTotalImpact(metrics: ImpactMetrics[]): ImpactMetrics {
  return metrics.reduce(
    (total, metric) => ({
      wasteDiverted: total.wasteDiverted + metric.wasteDiverted,
      co2Offset: total.co2Offset + metric.co2Offset,
      ecoPoints: total.ecoPoints + metric.ecoPoints,
      waterSaved: total.waterSaved + metric.waterSaved
    }),
    {
      wasteDiverted: 0,
      co2Offset: 0,
      ecoPoints: 0,
      waterSaved: 0
    }
  )
}

export function formatImpactNumber(value: number, unit: string): string {
  if (value < 0.01) {
    return `< 0.01 ${unit}`
  }
  if (value < 1) {
    return `${value.toFixed(2)} ${unit}`
  }
  return `${value.toFixed(1)} ${unit}`
}

export function getImpactMessage(impact: ImpactMetrics): string {
  const messages = []
  
  if (impact.wasteDiverted > 0) {
    messages.push(`Diverted ${formatImpactNumber(impact.wasteDiverted, 'lbs')} of e-waste`)
  }
  
  if (impact.co2Offset > 0) {
    messages.push(`Offset ${formatImpactNumber(impact.co2Offset, 'kg CO₂')}`)
  }
  
  if (impact.waterSaved > 0) {
    messages.push(`Saved ${formatImpactNumber(impact.waterSaved, 'gallons')} of water`)
  }
  
  if (impact.ecoPoints > 0) {
    messages.push(`Earned ${impact.ecoPoints} eco points`)
  }
  
  return messages.join(' • ')
}

export function getBadgeForEcoPoints(points: number): string {
  if (points >= 1000) return '🌍 Sustainability Champion'
  if (points >= 500) return '♻️ Eco Warrior'
  if (points >= 200) return '🔋 Battery Hero'
  if (points >= 100) return '🔄 Recycler'
  if (points >= 50) return '⚡ Power Saver'
  return '🌱 Eco Starter'
}
