'use client'

import { motion } from 'framer-motion'
import { Navbar } from '@/components/Navbar'
import { DropOffMap } from '@/components/DropOffMap'
import { DropOffLocation, BatteryType } from '@/types/battery'

// Mock data for demonstration
const mockDropOffLocations: DropOffLocation[] = [
  {
    id: '1',
    name: 'GreenTech Recycling Center',
    address: '123 Eco Street',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94102',
    latitude: 37.7749,
    longitude: -122.4194,
    phone: '(555) 123-4567',
    website: 'https://greentech-recycling.com',
    acceptsTypes: [BatteryType.AA, BatteryType.AAA, BatteryType.C, BatteryType.D, BatteryType.NINE_VOLT, BatteryType.LITHIUM_ION],
    verified: true,
    ecoBadges: ['EPA Certified', 'Green Business'],
    hours: {
      monday: '9:00 AM - 6:00 PM',
      tuesday: '9:00 AM - 6:00 PM',
      wednesday: '9:00 AM - 6:00 PM',
      thursday: '9:00 AM - 6:00 PM',
      friday: '9:00 AM - 6:00 PM',
      saturday: '10:00 AM - 4:00 PM',
      sunday: 'Closed'
    },
    description: 'Full-service electronics recycling center with certified battery disposal.',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '2',
    name: 'Best Buy - Battery Drop-Off',
    address: '456 Tech Avenue',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94103',
    latitude: 37.7849,
    longitude: -122.4094,
    phone: '(555) 987-6543',
    website: 'https://bestbuy.com',
    acceptsTypes: [BatteryType.AA, BatteryType.AAA, BatteryType.C, BatteryType.D, BatteryType.NINE_VOLT, BatteryType.LITHIUM_ION, BatteryType.BUTTON_CELL],
    verified: true,
    ecoBadges: ['Responsible Recycling'],
    hours: {
      monday: '10:00 AM - 9:00 PM',
      tuesday: '10:00 AM - 9:00 PM',
      wednesday: '10:00 AM - 9:00 PM',
      thursday: '10:00 AM - 9:00 PM',
      friday: '10:00 AM - 9:00 PM',
      saturday: '10:00 AM - 9:00 PM',
      sunday: '11:00 AM - 7:00 PM'
    },
    description: 'Convenient battery drop-off at electronics retailer.',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '3',
    name: 'Home Depot - Recycling Station',
    address: '789 Hardware Lane',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94104',
    latitude: 37.7649,
    longitude: -122.4294,
    phone: '(555) 456-7890',
    website: 'https://homedepot.com',
    acceptsTypes: [BatteryType.AA, BatteryType.AAA, BatteryType.C, BatteryType.D, BatteryType.NINE_VOLT, BatteryType.LEAD_ACID],
    verified: true,
    ecoBadges: ['Sustainable Business'],
    hours: {
      monday: '6:00 AM - 10:00 PM',
      tuesday: '6:00 AM - 10:00 PM',
      wednesday: '6:00 AM - 10:00 PM',
      thursday: '6:00 AM - 10:00 PM',
      friday: '6:00 AM - 10:00 PM',
      saturday: '6:00 AM - 10:00 PM',
      sunday: '7:00 AM - 9:00 PM'
    },
    description: 'Hardware store with battery recycling services.',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '4',
    name: 'EcoDrop Community Center',
    address: '321 Community Drive',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94105',
    latitude: 37.7549,
    longitude: -122.4394,
    phone: '(555) 321-0987',
    website: 'https://ecodrop-community.org',
    acceptsTypes: [BatteryType.AA, BatteryType.AAA, BatteryType.C, BatteryType.D, BatteryType.NINE_VOLT, BatteryType.LITHIUM_ION, BatteryType.NICKEL_CADMIUM, BatteryType.NICKEL_METAL_HYDRIDE],
    verified: true,
    ecoBadges: ['Community Verified', 'Non-Profit'],
    hours: {
      monday: '8:00 AM - 5:00 PM',
      tuesday: '8:00 AM - 5:00 PM',
      wednesday: '8:00 AM - 5:00 PM',
      thursday: '8:00 AM - 5:00 PM',
      friday: '8:00 AM - 5:00 PM',
      saturday: '9:00 AM - 3:00 PM',
      sunday: 'Closed'
    },
    description: 'Community-run recycling center focused on environmental education.',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: '5',
    name: 'Target - Electronics Recycling',
    address: '654 Shopping Plaza',
    city: 'San Francisco',
    state: 'CA',
    zipCode: '94106',
    latitude: 37.7449,
    longitude: -122.4494,
    phone: '(555) 654-3210',
    website: 'https://target.com',
    acceptsTypes: [BatteryType.AA, BatteryType.AAA, BatteryType.C, BatteryType.D, BatteryType.NINE_VOLT, BatteryType.LITHIUM_ION],
    verified: false,
    ecoBadges: [],
    hours: {
      monday: '8:00 AM - 10:00 PM',
      tuesday: '8:00 AM - 10:00 PM',
      wednesday: '8:00 AM - 10:00 PM',
      thursday: '8:00 AM - 10:00 PM',
      friday: '8:00 AM - 11:00 PM',
      saturday: '8:00 AM - 11:00 PM',
      sunday: '8:00 AM - 10:00 PM'
    },
    description: 'Retail store with electronics recycling services.',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  }
]

export default function MapPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar 
        user={{ name: 'Demo User', email: 'demo@lyt.app' }}
        ecoPoints={150}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DropOffMap locations={mockDropOffLocations} />
      </div>
    </div>
  )
}
