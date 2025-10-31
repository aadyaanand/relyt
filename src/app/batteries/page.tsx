'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Navbar } from '@/components/Navbar'
import { BatteryCard } from '@/components/BatteryCard'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Battery, BatteryType, HealthStatus, BatteryStatus } from '@/types/battery'
import { 
  Plus, 
  Search, 
  Battery as BatteryIcon,
  Recycle,
  ChevronDown,
  ChevronUp as ChevronUpIcon
} from 'lucide-react'
import { getBatteries, deleteBattery as removeBattery } from '@/lib/batteries'
import { getUser } from '@/lib/auth'
import Link from 'next/link'

export default function BatteriesPage() {
  const [batteries, setBatteries] = useState<Battery[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<BatteryType | 'all'>('all')
  const [healthFilter, setHealthFilter] = useState<HealthStatus | 'all'>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'ACTIVE' | 'RECHARGED' | 'DISPOSED'>('all')
  const [showRecycled, setShowRecycled] = useState(false)

  // Load batteries from localStorage on mount
  useEffect(() => {
    const user = getUser()
    if (user) {
      const allBatteries = getBatteries()
      const userBatteries = allBatteries.filter(b => b.userId === user.id)
      setBatteries(userBatteries)
    }
  }, [])

  // Reload batteries when page becomes visible or focuses (after returning from recycle page)
  useEffect(() => {
    const reloadBatteries = () => {
      const user = getUser()
      if (user) {
        const allBatteries = getBatteries()
        const userBatteries = allBatteries.filter(b => b.userId === user.id)
        setBatteries(userBatteries)
      }
    }

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        reloadBatteries()
      }
    }

    const handleFocus = () => {
      reloadBatteries()
    }

    window.addEventListener('focus', handleFocus)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    
    return () => {
      window.removeEventListener('focus', handleFocus)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [])

  // Separate active and recycled batteries
  const activeBatteries = batteries.filter(b => b.status !== BatteryStatus.RECYCLED)
  const recycledBatteries = batteries.filter(b => b.status === BatteryStatus.RECYCLED)

  // Filter active batteries (exclude recycled from main list)
  const filteredBatteries = activeBatteries.filter(battery => {
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      if (!battery.brand?.toLowerCase().includes(query) &&
          !battery.model?.toLowerCase().includes(query) &&
          !battery.notes?.toLowerCase().includes(query)) {
        return false
      }
    }

    // Type filter
    if (typeFilter !== 'all' && battery.type !== typeFilter) {
      return false
    }

    // Health filter
    if (healthFilter !== 'all' && battery.health !== healthFilter) {
      return false
    }

    // Status filter (only show non-recycled statuses in main list)
    // If RECYCLED is selected, show nothing in main list (they're in the separate section)
    if (statusFilter === 'RECYCLED') {
      return false
    }
    if (statusFilter !== 'all' && battery.status !== statusFilter) {
      return false
    }

    return true
  })
  
  // Auto-expand recycled section if RECYCLED filter is selected
  useEffect(() => {
    if (statusFilter === 'RECYCLED') {
      setShowRecycled(true)
    }
  }, [statusFilter])

  // Filter recycled batteries separately
  const filteredRecycledBatteries = recycledBatteries.filter(battery => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      if (!battery.brand?.toLowerCase().includes(query) &&
          !battery.model?.toLowerCase().includes(query) &&
          !battery.notes?.toLowerCase().includes(query)) {
        return false
      }
    }
    return true
  })

  const handleRechargeBattery = (id: string) => {
    window.location.href = `/batteries/${id}/recharge`
  }

  const handleRecycleBattery = (id: string) => {
    // Don't allow recycling already recycled batteries
    const battery = batteries.find(b => b.id === id)
    if (battery?.status === BatteryStatus.RECYCLED) {
      return
    }
    window.location.href = `/batteries/${id}/recycle`
  }

  const handleDeleteBattery = (id: string) => {
    const user = getUser()
    if (!user) return
    
    removeBattery(id)
    const allBatteries = getBatteries()
    const userBatteries = allBatteries.filter(b => b.userId === user.id)
    setBatteries(userBatteries)
    alert('Battery deleted successfully!')
  }

  const getBatteryTypeLabel = (type: BatteryType) => {
    switch (type) {
      case BatteryType.AA: return 'AA'
      case BatteryType.AAA: return 'AAA'
      case BatteryType.C: return 'C'
      case BatteryType.D: return 'D'
      case BatteryType.NINE_VOLT: return '9V'
      case BatteryType.LITHIUM_ION: return 'Li-ion'
      case BatteryType.NICKEL_CADMIUM: return 'NiCd'
      case BatteryType.NICKEL_METAL_HYDRIDE: return 'NiMH'
      case BatteryType.LEAD_ACID: return 'Lead Acid'
      case BatteryType.BUTTON_CELL: return 'Button Cell'
      default: return 'Other'
    }
  }

  const getHealthLabel = (health: HealthStatus) => {
    switch (health) {
      case HealthStatus.EXCELLENT: return 'Excellent'
      case HealthStatus.GOOD: return 'Good'
      case HealthStatus.FAIR: return 'Fair'
      case HealthStatus.POOR: return 'Poor'
      case HealthStatus.DEAD: return 'Dead'
      default: return 'Unknown'
    }
  }

  return (
    <div className="min-h-screen relative">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-text-primary mb-2 flex items-center gap-2">
                <BatteryIcon className="h-8 w-8 text-accent-healthy" />
                Battery Collection
              </h1>
              <p className="text-text-secondary">Manage and track all your batteries</p>
            </div>
            <Button asChild className="btn-primary">
              <Link href="/batteries/add">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Battery
              </Link>
                  </Button>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-6"
        >
          <Card className="border-0 ly-card shadow-sm">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <Input
                    placeholder="Search batteries..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* Type Filter */}
                <Select value={typeFilter} onValueChange={(value) => setTypeFilter(value as BatteryType | 'all')}>
                  <SelectTrigger>
                    <SelectValue placeholder="Battery Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    {Object.values(BatteryType).map((type) => (
                      <SelectItem key={type} value={type}>
                        {getBatteryTypeLabel(type)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Health Filter */}
                <Select value={healthFilter} onValueChange={(value) => setHealthFilter(value as HealthStatus | 'all')}>
                  <SelectTrigger>
                    <SelectValue placeholder="Health Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Health</SelectItem>
                    {Object.values(HealthStatus).map((health) => (
                      <SelectItem key={health} value={health}>
                        {getHealthLabel(health)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Status Filter */}
                <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as BatteryStatus | 'all')}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="ACTIVE">Active</SelectItem>
                    <SelectItem value="RECHARGED">Recharged</SelectItem>
                    <SelectItem value="DISPOSED">Disposed</SelectItem>
                    <SelectItem value="RECYCLED">Recycled (See Recycled Section Below)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Active Batteries Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8"
        >
          {filteredBatteries.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredBatteries.map((battery, index) => (
                <motion.div
                  key={battery.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <BatteryCard
                    battery={battery}
                    onRecharge={handleRechargeBattery}
                    onRecycle={handleRecycleBattery}
                    onDelete={handleDeleteBattery}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <Card className="border-0 ly-card shadow-sm">
              <CardContent className="p-12 text-center">
                <div className="text-6xl mb-4">🔋</div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">No batteries found</h3>
                <p className="text-slate-600 mb-6">
                  {searchQuery || typeFilter !== 'all' || healthFilter !== 'all' || statusFilter !== 'all'
                    ? 'Try adjusting your filters to find batteries.'
                    : 'Start by adding your first battery to track its health and impact.'
                  }
                </p>
                <Button asChild className="bg-green-600 hover:bg-green-700">
                  <Link href="/batteries/add">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Battery
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </motion.div>

        {/* Recycled Batteries Section */}
        {recycledBatteries.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card className="border-0 ly-card shadow-sm border-accent-recycle/20">
              <CardContent className="p-6">
                <button
                  onClick={() => setShowRecycled(!showRecycled)}
                  className="w-full flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-3">
                    <Recycle className="h-5 w-5 text-accent-recycle" />
                    <h3 className="text-lg font-semibold text-text-primary">
                      Recycled Batteries
                    </h3>
                    <Badge className="bg-accent-recycle/20 text-accent-recycle border border-accent-recycle/30">
                      {filteredRecycledBatteries.length}
                    </Badge>
                  </div>
                  {showRecycled ? (
                    <ChevronUpIcon className="h-5 w-5 text-text-secondary" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-text-secondary" />
                  )}
                </button>

                {showRecycled && (
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredRecycledBatteries.map((battery, index) => (
                      <motion.div
                        key={battery.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                      >
                        <BatteryCard
                          battery={battery}
                          onRecharge={() => {}} // Disabled for recycled
                          onRecycle={() => {}} // Disabled for recycled
                          onDelete={handleDeleteBattery}
                        />
                      </motion.div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  )
}
