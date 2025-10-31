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
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0 }}
        className="text-center"
      >
        <h2 className="text-2xl font-bold text-white mb-2">Your Impact</h2>
        <p className="text-gray-300">Making a difference, one battery at a time</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0 }}
            whileHover={{ scale: 1.02 }}
          >
            <Card className={`border border-white/20 bg-transparent hover:bg-white/5 transition-all duration-300`}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg border border-white/20 bg-transparent`}>
                      <stat.icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-300">{stat.label}</p>
                      <motion.p 
                        className={`text-2xl font-bold text-white`}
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
        initial={{ opacity: 1, y: 0 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0 }}
      >
        <Card className="border border-white/20 bg-transparent">
          <CardContent className="p-6">
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-3">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                <h3 className="text-lg font-semibold text-white">Impact Summary</h3>
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              </div>
              
              <div className="space-y-2 text-sm text-gray-300">
                {batteriesRecycled > 0 && (
                  <p>
                    🎉 You&apos;ve recycled <span className="font-semibold text-white">{batteriesRecycled}</span> batteries!
                  </p>
                )}
                {wasteDiverted > 0 && (
                  <p>
                    ♻️ Diverted <span className="font-semibold text-white">{formatImpactNumber(wasteDiverted, 'lbs')}</span> of e-waste from landfills
                  </p>
                )}
                {co2Offset > 0 && (
                  <p>
                    🌍 Offset <span className="font-semibold text-white">{formatImpactNumber(co2Offset, 'kg CO₂')}</span> emissions
                  </p>
                )}
                {waterSaved > 0 && (
                  <p>
                    💧 Saved <span className="font-semibold text-white">{formatImpactNumber(waterSaved, 'gallons')}</span> of water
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
                  <Badge variant="default" className="bg-transparent border border-white/20 text-white px-4 py-2 text-sm">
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
