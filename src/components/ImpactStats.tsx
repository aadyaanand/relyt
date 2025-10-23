'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatImpactNumber } from '@/utils/impactCalc'
import { 
  Leaf, 
  Recycle, 
  Droplets, 
  Award,
  TrendingUp,
  Zap
} from 'lucide-react'

interface ImpactStatsProps {
  batteriesTracked: number
  batteriesRecycled: number
  wasteDiverted: number // in pounds
  co2Offset: number // in kg
  waterSaved: number // in gallons
  ecoPoints: number
  className?: string
}

export function ImpactStats({
  batteriesTracked,
  batteriesRecycled,
  wasteDiverted,
  co2Offset,
  waterSaved,
  ecoPoints,
  className = ''
}: ImpactStatsProps) {
  const stats = [
    {
      icon: Zap,
      label: 'Batteries Tracked',
      value: batteriesTracked,
      unit: '',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      icon: Recycle,
      label: 'Batteries Recycled',
      value: batteriesRecycled,
      unit: '',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    },
    {
      icon: Leaf,
      label: 'Waste Diverted',
      value: wasteDiverted,
      unit: 'lbs',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200'
    },
    {
      icon: TrendingUp,
      label: 'CO₂ Offset',
      value: co2Offset,
      unit: 'kg',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200'
    },
    {
      icon: Droplets,
      label: 'Water Saved',
      value: waterSaved,
      unit: 'gal',
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50',
      borderColor: 'border-cyan-200'
    },
    {
      icon: Award,
      label: 'Eco Points',
      value: ecoPoints,
      unit: '',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200'
    }
  ]

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Your Impact</h2>
        <p className="text-slate-600">Making a difference, one battery at a time</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <Card className={`border-2 ${stat.borderColor} ${stat.bgColor} hover:shadow-md transition-all duration-300`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${stat.bgColor} ${stat.color}`}>
                      <stat.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-600">{stat.label}</p>
                      <motion.p 
                        className={`text-2xl font-bold ${stat.color}`}
                        key={stat.value}
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        {stat.unit ? formatImpactNumber(stat.value, stat.unit) : stat.value.toLocaleString()}
                      </motion.p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Impact Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <Card className="border-0 bg-gradient-to-r from-green-50 to-blue-50">
          <CardContent className="p-6">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <h3 className="text-lg font-semibold text-slate-800">Impact Summary</h3>
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
              </div>
              
              <div className="space-y-2 text-sm text-slate-600">
                {batteriesRecycled > 0 && (
                  <p>
                    🎉 You&apos;ve recycled <span className="font-semibold text-green-600">{batteriesRecycled}</span> batteries!
                  </p>
                )}
                {wasteDiverted > 0 && (
                  <p>
                    ♻️ Diverted <span className="font-semibold text-emerald-600">{formatImpactNumber(wasteDiverted, 'lbs')}</span> of e-waste from landfills
                  </p>
                )}
                {co2Offset > 0 && (
                  <p>
                    🌍 Offset <span className="font-semibold text-orange-600">{formatImpactNumber(co2Offset, 'kg CO₂')}</span> emissions
                  </p>
                )}
                {waterSaved > 0 && (
                  <p>
                    💧 Saved <span className="font-semibold text-cyan-600">{formatImpactNumber(waterSaved, 'gallons')}</span> of water
                  </p>
                )}
              </div>

              {/* Achievement Badge */}
              {ecoPoints >= 100 && (
                <motion.div
                  className="mt-4"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.8, type: 'spring', stiffness: 200 }}
                >
                  <Badge variant="default" className="bg-gradient-to-r from-green-500 to-blue-500 text-white px-4 py-2 text-sm">
                    🌟 Eco Champion
                  </Badge>
                </motion.div>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
