'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/Navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { BatteryType, HealthStatus, BatteryStatus } from '@/types/battery'
import { ArrowLeft, Save, Battery } from 'lucide-react'
import { addBattery } from '@/lib/batteries'
import { getUser } from '@/lib/auth'
import { brandNames, getModelsForBrand } from '@/data/battery-brands'

export default function AddBatteryPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    type: BatteryType.AA,
    health: HealthStatus.EXCELLENT,
    status: BatteryStatus.ACTIVE,
    voltage: '',
    capacity: '',
    notes: ''
  })
  
  const availableModels = formData.brand ? getModelsForBrand(formData.brand) : []

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const user = getUser()
    if (!user) {
      alert('Please sign in to add batteries')
      router.push('/auth/signin')
      return
    }

    const now = new Date()
    const newBattery = {
      id: `battery_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId: user.id,
      type: formData.type,
      brand: formData.brand || null,
      model: formData.model || null,
      voltage: formData.voltage ? parseFloat(formData.voltage) : null,
      capacity: formData.capacity ? parseFloat(formData.capacity) : null,
      health: formData.health,
      status: formData.status,
      scannedAt: now,
      notes: formData.notes || null,
      createdAt: now,
      updatedAt: now
    }

    addBattery(newBattery)
    alert('Battery added successfully!')
    router.push('/batteries')
  }

  const handleInputChange = (field: string, value: string) => {
    if (field === 'brand') {
      // Reset model when brand changes
      setFormData(prev => ({ ...prev, brand: value, model: '' }))
    } else {
      setFormData(prev => ({ ...prev, [field]: value }))
    }
  }

  return (
    <div className="min-h-screen min-h-screen relative">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center gap-4 mb-6">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.back()}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl">
                <Battery className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-3xl font-bold text-text-primary">Add New Battery</h1>
            </div>
          </div>
          <p className="text-lg text-slate-600">
            Track a new battery to start monitoring its health and environmental impact.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Card className="ly-card border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl font-semibold text-text-primary">Battery Information</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="brand">Brand</Label>
                    <Select 
                      value={formData.brand} 
                      onValueChange={(value) => handleInputChange('brand', value)}
                      required
                    >
                      <SelectTrigger id="brand">
                        <SelectValue placeholder="Select brand" />
                      </SelectTrigger>
                      <SelectContent>
                        {brandNames.map((brand) => (
                          <SelectItem key={brand} value={brand}>
                            {brand}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="model">Model</Label>
                    {availableModels.length > 0 ? (
                      <Select 
                        value={formData.model} 
                        onValueChange={(value) => handleInputChange('model', value)}
                      >
                        <SelectTrigger id="model">
                          <SelectValue placeholder="Select model" />
                        </SelectTrigger>
                        <SelectContent>
                          {availableModels.map((model) => (
                            <SelectItem key={model} value={model}>
                              {model}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <Input
                        id="model"
                        placeholder={formData.brand ? "Enter model (optional)" : "Select brand first"}
                        value={formData.model}
                        onChange={(e) => handleInputChange('model', e.target.value)}
                        disabled={!formData.brand}
                      />
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="type">Battery Type</Label>
                    <Select value={formData.type} onValueChange={(value) => handleInputChange('type', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.values(BatteryType).map((type) => (
                          <SelectItem key={type} value={type}>
                            {type.replace('_', ' ')}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="health">Health Status</Label>
                    <Select value={formData.health} onValueChange={(value) => handleInputChange('health', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.values(HealthStatus).map((health) => (
                          <SelectItem key={health} value={health}>
                            {health.charAt(0).toUpperCase() + health.slice(1).toLowerCase()}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="voltage">Voltage (V)</Label>
                    <Input
                      id="voltage"
                      type="number"
                      step="0.1"
                      placeholder="e.g., 1.5"
                      value={formData.voltage}
                      onChange={(e) => handleInputChange('voltage', e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="capacity">Capacity (mAh)</Label>
                    <Input
                      id="capacity"
                      type="number"
                      step="100"
                      placeholder="e.g., 2800"
                      value={formData.capacity}
                      onChange={(e) => handleInputChange('capacity', e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Additional information about this battery..."
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    rows={3}
                  />
                </div>

                <div className="flex gap-4 pt-6">
                  <Button
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    <Save className="h-5 w-5 mr-2" />
                    Add Battery
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => router.back()}
                    className="px-8 py-3 rounded-xl"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
