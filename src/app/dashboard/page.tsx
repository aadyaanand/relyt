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
  Calendar,
  LogIn,
  UserPlus
} from 'lucide-react'
import Link from 'next/link'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { FuzzyBattery } from '@/design-system/components/FuzzyBattery'
import { ImpactMetric } from '@/design-system/components/ImpactMetric'
import { GlowCard } from '@/design-system/components/GlowCard'
import { getUser, User } from '@/lib/auth'
import { getBatteries, deleteBattery as removeBattery } from '@/lib/batteries'
import { calculateImpactStats } from '@/utils/calculateImpact'

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [batteries, setBatteries] = useState<Battery[]>([])
  const [impactStats, setImpactStats] = useState({
    batteriesTracked: 0,
    batteriesRecycled: 0,
    wasteDiverted: 0,
    co2Offset: 0,
    waterSaved: 0,
    ecoPoints: 0
  })
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'excellent' | 'good' | 'fair' | 'poor'>('all')

  // Load user and batteries from localStorage on mount
  useEffect(() => {
    const savedUser = getUser()
    if (savedUser) {
      setUser(savedUser)
      loadBatteries(savedUser.id)
    }
  }, [])

  const loadBatteries = (userId: string) => {
    const allBatteries = getBatteries()
    const userBatteries = allBatteries.filter(b => b.userId === userId)
    setBatteries(userBatteries)
    
    // Calculate impact stats from batteries
    const stats = calculateImpactStats(userBatteries)
    setImpactStats(stats)
  }

  // Filter active batteries only (exclude recycled)
  const activeBatteries = batteries.filter(b => b.status !== BatteryStatus.RECYCLED)
  
  const filteredBatteries = activeBatteries.filter(battery => {
    if (selectedFilter === 'all') return true
    return battery.health === selectedFilter.toUpperCase()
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
    if (!user) return
    
    removeBattery(id)
    loadBatteries(user.id)
    alert('Battery deleted successfully!')
  }

  // Show sign-up prompt if user is not logged in
  if (!user) {
  return (
    <div className="min-h-screen relative">
      <Navbar user={user} />
        
        <div className="container-max py-8">
          <div className="max-w-2xl mx-auto mt-20">
            <motion.div
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0 }}
              className="text-center mb-12"
            >
              <div className="text-6xl mb-6">🔋</div>
              <h1 className="text-4xl font-bold text-white mb-4">Welcome to LYT</h1>
              <p className="text-xl text-gray-300 mb-8">
                Track your batteries and environmental impact in the Dallas-Fort Worth area
              </p>
            </motion.div>

            <GlowCard glow={true} className="mb-8">
              <CardContent className="p-8 text-center">
                <h2 className="text-2xl font-semibold text-text-primary mb-4">
                  Get Started
                </h2>
                <p className="text-text-secondary mb-8">
                  Sign up for a free account to start tracking your batteries, find recycling centers, and make a positive environmental impact.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild size="lg" className="btn-primary text-lg px-8 py-6">
                    <Link href="/auth/signup">
                      <UserPlus className="h-5 w-5 mr-2" />
                      Sign Up Free
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="btn-secondary text-lg px-8 py-6">
                    <Link href="/auth/signin">
                      <LogIn className="h-5 w-5 mr-2" />
                      Sign In
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </GlowCard>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="ly-card text-center p-6">
                <div className="text-3xl mb-3">📊</div>
                <h3 className="font-semibold text-text-primary mb-2">Track Batteries</h3>
                <p className="text-sm text-text-secondary">
                  Monitor battery health and lifecycle
                </p>
              </div>
              <div className="ly-card text-center p-6">
                <div className="text-3xl mb-3">♻️</div>
                <h3 className="font-semibold text-text-primary mb-2">Find Recycling</h3>
                <p className="text-sm text-text-secondary">
                  Discover drop-off locations in DFW
                </p>
              </div>
              <div className="ly-card text-center p-6">
                <div className="text-3xl mb-3">🌱</div>
                <h3 className="font-semibold text-text-primary mb-2">Earn Points</h3>
                <p className="text-sm text-text-secondary">
                  Build your eco impact profile
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative">
      <Navbar 
        user={user}
        ecoPoints={impactStats.ecoPoints}
      />
      
      <div className="container-max py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
          <p className="text-gray-300">Track your batteries and environmental impact in the Dallas-Fort Worth area</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Impact Stats */}
            <motion.div
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0 }}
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
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0 }}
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
                      All ({activeBatteries.length})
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
              initial={{ opacity: 1, x: 0 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0 }}
            >
              <LytMascot
                ecoPoints={impactStats.ecoPoints}
                batteriesRecycled={impactStats.batteriesRecycled}
                batteriesTracked={impactStats.batteriesTracked}
              />
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 1, x: 0 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0 }}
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
              initial={{ opacity: 1, x: 0 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0 }}
            >
              <GlowCard title="Recent Activity" glow={true}>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-300">Added AA Duracell battery</span>
                    <Badge variant="outline" className="text-xs">2h ago</Badge>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-300">Recycled 3 batteries</span>
                    <Badge variant="outline" className="text-xs">1d ago</Badge>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                    <span className="text-gray-300">Earned Eco Warrior badge</span>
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
