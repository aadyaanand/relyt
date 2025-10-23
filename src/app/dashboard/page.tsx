'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Navbar } from '@/components/Navbar'
import { LytMascot } from '@/components/LytMascot'
import { ImpactStats } from '@/components/ImpactStats'
import { BatteryCard } from '@/components/BatteryCard'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Battery, BatteryType, HealthStatus, BatteryStatus } from '@/types/battery'
import { 
  Plus, 
  Battery as BatteryIcon, 
  TrendingUp, 
  Calendar
} from 'lucide-react'
import { FuzzyBattery } from '@/design-system/components/FuzzyBattery'
import { ImpactMetric } from '@/design-system/components/ImpactMetric'
import { GlowCard } from '@/design-system/components/GlowCard'

// Mock data for demonstration
const mockBatteries: Battery[] = [
  {
    id: '1',
    userId: 'user1',
    type: BatteryType.AA,
    brand: 'Duracell',
    model: 'AA Procell',
    voltage: 1.45,
    capacity: 2800,
    health: HealthStatus.GOOD,
    status: BatteryStatus.ACTIVE,
    scannedAt: new Date('2024-01-15'),
    notes: 'Used in TV remote',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: '2',
    userId: 'user1',
    type: BatteryType.LITHIUM_ION,
    brand: 'Samsung',
    model: '18650',
    voltage: 3.8,
    capacity: 2600,
    health: HealthStatus.EXCELLENT,
    status: BatteryStatus.ACTIVE,
    scannedAt: new Date('2024-01-20'),
    notes: 'Power bank battery',
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20')
  },
  {
    id: '3',
    userId: 'user1',
    type: BatteryType.AAA,
    brand: 'Energizer',
    model: 'AAA Max',
    voltage: 0.8,
    capacity: 1200,
    health: HealthStatus.POOR,
    status: BatteryStatus.ACTIVE,
    scannedAt: new Date('2024-01-25'),
    notes: 'Needs recycling',
    createdAt: new Date('2024-01-25'),
    updatedAt: new Date('2024-01-25')
  }
]

const mockImpactStats = {
  batteriesTracked: 12,
  batteriesRecycled: 5,
  wasteDiverted: 2.5,
  co2Offset: 8.5,
  waterSaved: 12.5,
  ecoPoints: 150
}

export default function DashboardPage() {
  const [batteries, setBatteries] = useState<Battery[]>(mockBatteries)
  const [impactStats] = useState(mockImpactStats)
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'excellent' | 'good' | 'fair' | 'poor'>('all')

  const filteredBatteries = batteries.filter(battery => {
    if (selectedFilter === 'all') return true
    return battery.health.toLowerCase() === selectedFilter
  })

  const handleAddBattery = () => {
    // Redirect to batteries page where the add functionality is implemented
    window.location.href = '/batteries'
  }

  const handleRechargeBattery = (id: string) => {
    // Redirect to recharge page
    window.location.href = `/batteries/${id}/recharge`
  }

  const handleRecycleBattery = (id: string) => {
    // Redirect to recycle page
    window.location.href = `/batteries/${id}/recycle`
  }

  const handleDeleteBattery = (id: string) => {
    // Remove battery from state
    setBatteries(prev => prev.filter(battery => battery.id !== id))
    // Show success message (you could add a toast notification here)
    alert('Battery deleted successfully!')
  }

  return (
    <div className="min-h-screen relative">
      <Navbar 
        user={{ name: 'Demo User', email: 'demo@lyt.app' }}
        ecoPoints={impactStats.ecoPoints}
      />
      
      <div className="container-max py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Dashboard</h1>
          <p className="text-slate-600">Track your batteries and environmental impact</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Impact Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <ImpactStats
                batteriesTracked={impactStats.batteriesTracked}
                batteriesRecycled={impactStats.batteriesRecycled}
                wasteDiverted={impactStats.wasteDiverted}
                co2Offset={impactStats.co2Offset}
                waterSaved={impactStats.waterSaved}
                ecoPoints={impactStats.ecoPoints}
              />
            </motion.div>

            {/* Battery Management */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <GlowCard glow={true}>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-heading font-semibold text-ly-text flex items-center gap-2">
                    <BatteryIcon className="h-5 w-5 text-ly-green" />
                    Your Batteries
                  </h3>
                  <Button onClick={handleAddBattery} className="btn-primary">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Battery
                  </Button>
                </div>
                <CardContent>
                  {/* Filters */}
                  <div className="flex gap-2 mb-6">
                    <Button
                      variant={selectedFilter === 'all' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedFilter('all')}
                      className={selectedFilter === 'all' ? 'btn-primary' : 'btn-secondary'}
                    >
                      All ({batteries.length})
                    </Button>
                    <Button
                      variant={selectedFilter === 'excellent' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedFilter('excellent')}
                      className={selectedFilter === 'excellent' ? 'btn-primary' : 'btn-secondary'}
                    >
                      Excellent
                    </Button>
                    <Button
                      variant={selectedFilter === 'good' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedFilter('good')}
                      className={selectedFilter === 'good' ? 'btn-primary' : 'btn-secondary'}
                    >
                      Good
                    </Button>
                    <Button
                      variant={selectedFilter === 'fair' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedFilter('fair')}
                      className={selectedFilter === 'fair' ? 'btn-primary' : 'btn-secondary'}
                    >
                      Fair
                    </Button>
                    <Button
                      variant={selectedFilter === 'poor' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedFilter('poor')}
                      className={selectedFilter === 'poor' ? 'btn-primary' : 'btn-secondary'}
                    >
                      Poor
                    </Button>
                  </div>

                  {/* Battery Grid */}
                  {filteredBatteries.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {filteredBatteries.map((battery) => (
                        <BatteryCard
                          key={battery.id}
                          battery={battery}
                          onRecharge={handleRechargeBattery}
                          onRecycle={handleRecycleBattery}
                          onDelete={handleDeleteBattery}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <div className="text-6xl mb-4">🔋</div>
                      <h3 className="text-xl font-semibold text-slate-800 mb-2">No batteries found</h3>
                      <p className="text-slate-600 mb-4">
                        {selectedFilter === 'all' 
                          ? 'Start by adding your first battery to track its health and impact.'
                          : `No batteries with ${selectedFilter} health status found.`
                        }
                      </p>
                      {selectedFilter === 'all' && (
                        <Button onClick={handleAddBattery} className="bg-green-600 hover:bg-green-700">
                          <Plus className="h-4 w-4 mr-2" />
                          Add Your First Battery
                        </Button>
                      )}
                    </div>
                  )}
                </CardContent>
              </GlowCard>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* LYT Mascot */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <LytMascot
                ecoPoints={impactStats.ecoPoints}
                batteriesRecycled={impactStats.batteriesRecycled}
              />
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <GlowCard title="Quick Actions" glow={true}>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start btn-secondary">
                    <BatteryIcon className="h-4 w-4 mr-2" />
                    Add New Battery
                  </Button>
                  <Button variant="outline" className="w-full justify-start btn-secondary">
                    <TrendingUp className="h-4 w-4 mr-2" />
                    View Impact Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start btn-secondary">
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Recycling
                  </Button>
                </div>
              </GlowCard>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <GlowCard title="Recent Activity" glow={true}>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-slate-600">Added AA Duracell battery</span>
                    <Badge variant="outline" className="text-xs">2h ago</Badge>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-slate-600">Recycled 3 batteries</span>
                    <Badge variant="outline" className="text-xs">1d ago</Badge>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-slate-600">Earned Eco Warrior badge</span>
                    <Badge variant="outline" className="text-xs">3d ago</Badge>
                  </div>
                </CardContent>
              </GlowCard>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
