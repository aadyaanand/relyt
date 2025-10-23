// Local type definitions for the application
// These will be replaced with Prisma-generated types once database is set up

export enum BatteryType {
  AA = 'AA',
  AAA = 'AAA',
  C = 'C',
  D = 'D',
  NINE_VOLT = 'NINE_VOLT',
  LITHIUM_ION = 'LITHIUM_ION',
  NICKEL_CADMIUM = 'NICKEL_CADMIUM',
  NICKEL_METAL_HYDRIDE = 'NICKEL_METAL_HYDRIDE',
  LEAD_ACID = 'LEAD_ACID',
  BUTTON_CELL = 'BUTTON_CELL',
  OTHER = 'OTHER'
}

export enum HealthStatus {
  EXCELLENT = 'EXCELLENT',
  GOOD = 'GOOD',
  FAIR = 'FAIR',
  POOR = 'POOR',
  DEAD = 'DEAD',
  UNKNOWN = 'UNKNOWN'
}

export enum BatteryStatus {
  ACTIVE = 'ACTIVE',
  RECHARGED = 'RECHARGED',
  RECYCLED = 'RECYCLED',
  DISPOSED = 'DISPOSED'
}

export interface Battery {
  id: string
  userId: string
  type: BatteryType
  brand?: string | null
  model?: string | null
  voltage?: number | null
  capacity?: number | null
  health: HealthStatus
  status: BatteryStatus
  scannedAt: Date
  recycledAt?: Date | null
  notes?: string | null
  imageUrl?: string | null
  createdAt: Date
  updatedAt: Date
}

export interface DropOffLocation {
  id: string
  name: string
  address: string
  city: string
  state: string
  zipCode: string
  latitude: number
  longitude: number
  phone?: string | null
  website?: string | null
  acceptsTypes: BatteryType[]
  verified: boolean
  ecoBadges: string[]
  hours?: Record<string, string> | null
  description?: string | null
  distance?: number
  createdAt: Date
  updatedAt: Date
}
