import { BatteryType, HealthStatus } from '@/types/battery'

export interface BatteryHealthInfo {
  status: HealthStatus
  color: string
  icon: string
  message: string
  recommendation: string
}

export function getBatteryHealth(
  batteryType: BatteryType,
  voltage?: number,
  capacity?: number,
  age?: number // in months
): BatteryHealthInfo {
  // Default health assessment based on battery type and basic parameters
  let health: HealthStatus = HealthStatus.UNKNOWN
  let color = '#94a3b8' // gray
  let icon = '🔋'
  let message = 'Unknown battery health'
  let recommendation = 'Scan battery to determine health status'

  if (voltage) {
    switch (batteryType) {
      case BatteryType.AA:
      case BatteryType.AAA:
      case BatteryType.C:
      case BatteryType.D:
        if (voltage >= 1.5) {
          health = HealthStatus.EXCELLENT
          color = '#22c55e' // green
          icon = '🔋'
          message = 'Excellent condition - fully charged'
          recommendation = 'Perfect for use!'
        } else if (voltage >= 1.2) {
          health = HealthStatus.GOOD
          color = '#84cc16' // lime
          icon = '🔋'
          message = 'Good condition - still usable'
          recommendation = 'Can be used for low-power devices'
        } else if (voltage >= 1.0) {
          health = HealthStatus.FAIR
          color = '#f59e0b' // amber
          icon = '🔋'
          message = 'Fair condition - needs charging'
          recommendation = 'Consider recharging or recycling'
        } else {
          health = HealthStatus.POOR
          color = '#ef4444' // red
          icon = '🔋'
          message = 'Poor condition - likely dead'
          recommendation = 'Recycle immediately'
        }
        break

      case BatteryType.LITHIUM_ION:
        if (voltage >= 3.7) {
          health = HealthStatus.EXCELLENT
          color = '#22c55e'
          icon = '🔋'
          message = 'Excellent Li-ion condition'
          recommendation = 'Perfect for high-drain devices'
        } else if (voltage >= 3.2) {
          health = HealthStatus.GOOD
          color = '#84cc16'
          icon = '🔋'
          message = 'Good Li-ion condition'
          recommendation = 'Suitable for most devices'
        } else if (voltage >= 2.8) {
          health = HealthStatus.FAIR
          color = '#f59e0b'
          icon = '🔋'
          message = 'Fair Li-ion condition'
          recommendation = 'Low voltage - recharge soon'
        } else {
          health = HealthStatus.DEAD
          color = '#ef4444'
          icon = '🔋'
          message = 'Li-ion battery is dead'
          recommendation = 'Recycle immediately - do not attempt to charge'
        }
        break

      case BatteryType.NINE_VOLT:
        if (voltage >= 8.5) {
          health = HealthStatus.EXCELLENT
          color = '#22c55e'
          icon = '🔋'
          message = 'Excellent 9V condition'
          recommendation = 'Perfect for smoke detectors'
        } else if (voltage >= 7.2) {
          health = HealthStatus.GOOD
          color = '#84cc16'
          icon = '🔋'
          message = 'Good 9V condition'
          recommendation = 'Still usable for most devices'
        } else if (voltage >= 6.0) {
          health = HealthStatus.FAIR
          color = '#f59e0b'
          icon = '🔋'
          message = 'Fair 9V condition'
          recommendation = 'Consider replacing soon'
        } else {
          health = HealthStatus.DEAD
          color = '#ef4444'
          icon = '🔋'
          message = '9V battery is dead'
          recommendation = 'Recycle immediately'
        }
        break

      default:
        health = HealthStatus.UNKNOWN
        color = '#94a3b8'
        icon = '🔋'
        message = 'Unknown battery type'
        recommendation = 'Consult manufacturer specifications'
    }
  }

  return {
    status: health,
    color,
    icon,
    message,
    recommendation
  }
}

export function getBatteryTypeIcon(type: BatteryType): string {
  switch (type) {
    case BatteryType.AA:
      return '🔋'
    case BatteryType.AAA:
      return '🔋'
    case BatteryType.C:
      return '🔋'
    case BatteryType.D:
      return '🔋'
    case BatteryType.NINE_VOLT:
      return '🔋'
    case BatteryType.LITHIUM_ION:
      return '🔋'
    case BatteryType.NICKEL_CADMIUM:
      return '🔋'
    case BatteryType.NICKEL_METAL_HYDRIDE:
      return '🔋'
    case BatteryType.LEAD_ACID:
      return '🔋'
    case BatteryType.BUTTON_CELL:
      return '🔋'
    default:
      return '🔋'
  }
}

export function getBatteryTypeLabel(type: BatteryType): string {
  switch (type) {
    case BatteryType.AA:
      return 'AA'
    case BatteryType.AAA:
      return 'AAA'
    case BatteryType.C:
      return 'C'
    case BatteryType.D:
      return 'D'
    case BatteryType.NINE_VOLT:
      return '9V'
    case BatteryType.LITHIUM_ION:
      return 'Li-ion'
    case BatteryType.NICKEL_CADMIUM:
      return 'NiCd'
    case BatteryType.NICKEL_METAL_HYDRIDE:
      return 'NiMH'
    case BatteryType.LEAD_ACID:
      return 'Lead Acid'
    case BatteryType.BUTTON_CELL:
      return 'Button Cell'
    default:
      return 'Other'
  }
}
