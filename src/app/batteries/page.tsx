'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Navbar } from '@/components/Navbar'
import { BatteryCard } from '@/components/BatteryCard'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Battery, BatteryType, HealthStatus, BatteryStatus } from '@/types/battery'
import { 
  Plus, 
  Search, 
  Battery as BatteryIcon
} from 'lucide-react'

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
  },
  {
    id: '4',
    userId: 'user1',
    type: BatteryType.NINE_VOLT,
    brand: 'Rayovac',
    model: '9V Alkaline',
    voltage: 8.2,
    capacity: null,
    health: HealthStatus.EXCELLENT,
    status: BatteryStatus.ACTIVE,
    scannedAt: new Date('2024-01-30'),
    notes: 'Smoke detector battery',
    createdAt: new Date('2024-01-30'),
    updatedAt: new Date('2024-01-30')
  },
  {
    id: '5',
    userId: 'user1',
    type: BatteryType.C,
    brand: 'Panasonic',
    model: 'C Alkaline',
    voltage: 1.2,
    capacity: 8000,
    health: HealthStatus.FAIR,
    status: BatteryStatus.ACTIVE,
    scannedAt: new Date('2024-02-01'),
    notes: 'Flashlight battery',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-01')
  },
  {
    id: '6',
    userId: 'user1',
    type: BatteryType.LITHIUM_ION,
    brand: 'Apple',
    model: 'iPhone Battery',
    voltage: 3.9,
    capacity: 2942,
    health: HealthStatus.GOOD,
    status: BatteryStatus.RECYCLED,
    scannedAt: new Date('2024-01-10'),
    recycledAt: new Date('2024-02-05'),
    notes: 'Replaced iPhone battery',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-02-05')
  }
]

export default function BatteriesPage() {
  const [batteries] = useState<Battery[]>(mockBatteries)
  const [searchQuery, setSearchQuery] = useState('')
  const [typeFilter, setTypeFilter] = useState<BatteryType | 'all'>('all')
  const [healthFilter, setHealthFilter] = useState<HealthStatus | 'all'>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'ACTIVE' | 'RECHARGED' | 'RECYCLED' | 'DISPOSED'>('all')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const filteredBatteries = batteries.filter(battery => {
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

    // Status filter
    if (statusFilter !== 'all' && battery.status !== statusFilter) {
      return false
    }

    return true
  })

  const handleAddBattery = () => {
    // TODO: Implement add battery functionality
    console.log('Add battery')
    setIsAddDialogOpen(false)
  }

  const handleRechargeBattery = (id: string) => {
    // TODO: Implement recharge functionality
    console.log('Recharge battery:', id)
  }

  const handleRecycleBattery = (id: string) => {
    // TODO: Implement recycle functionality
    console.log('Recycle battery:', id)
  }

  const handleDeleteBattery = (id: string) => {
    // TODO: Implement delete functionality
    console.log('Delete battery:', id)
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
    <div className="min-h-screen bg-slate-50">
      <Navbar 
        user={{ name: 'Demo User', email: 'demo@lyt.app' }}
        ecoPoints={150}
      />
      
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
              <h1 className="text-3xl font-bold text-slate-800 mb-2 flex items-center gap-2">
                <BatteryIcon className="h-8 w-8 text-green-600" />
                Battery Collection
              </h1>
              <p className="text-slate-600">Manage and track all your batteries</p>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-green-600 hover:bg-green-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Battery
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Add New Battery</DialogTitle>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="type" className="text-right">
                      Type
                    </Label>
                    <Select>
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="Select battery type" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.values(BatteryType).map((type) => (
                          <SelectItem key={type} value={type}>
                            {getBatteryTypeLabel(type)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="brand" className="text-right">
                      Brand
                    </Label>
                    <Input id="brand" placeholder="e.g., Duracell" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="model" className="text-right">
                      Model
                    </Label>
                    <Input id="model" placeholder="e.g., AA Procell" className="col-span-3" />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="voltage" className="text-right">
                      Voltage
                    </Label>
                    <Input id="voltage" type="number" step="0.1" placeholder="1.5" className="col-span-3" />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleAddBattery} className="bg-green-600 hover:bg-green-700">
                    Add Battery
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-6"
        >
          <Card className="border-0 bg-white shadow-sm">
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
                <Select value={statusFilter} onValueChange={(value) => setStatusFilter(value as BatteryStatus)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="ACTIVE">Active</SelectItem>
                    <SelectItem value="RECHARGED">Recharged</SelectItem>
                    <SelectItem value="RECYCLED">Recycled</SelectItem>
                    <SelectItem value="DISPOSED">Disposed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Battery Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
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
            <Card className="border-0 bg-white shadow-sm">
              <CardContent className="p-12 text-center">
                <div className="text-6xl mb-4">🔋</div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">No batteries found</h3>
                <p className="text-slate-600 mb-6">
                  {searchQuery || typeFilter !== 'all' || healthFilter !== 'all' || statusFilter !== 'all'
                    ? 'Try adjusting your filters to find batteries.'
                    : 'Start by adding your first battery to track its health and impact.'
                  }
                </p>
                <Button onClick={() => setIsAddDialogOpen(true)} className="bg-green-600 hover:bg-green-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Your First Battery
                </Button>
              </CardContent>
            </Card>
          )}
        </motion.div>
      </div>
    </div>
  )
}
