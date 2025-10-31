'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Battery, BatteryType, HealthStatus, BatteryStatus } from '@/types/battery'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { 
  getBatteryHealth, 
  getBatteryTypeIcon, 
  getBatteryTypeLabel 
} from '@/utils/batteryHealth'
import { 
  Recycle, 
  Zap, 
  Calendar, 
  MapPin,
  RefreshCw,
  Trash2
} from 'lucide-react'
import { FuzzyBattery } from '@/design-system/components/FuzzyBattery'

// Helper function to convert health status to number (0-1)
function getHealthLevel(health: HealthStatus): number {
  switch (health) {
    case HealthStatus.EXCELLENT:
      return 0.9
    case HealthStatus.GOOD:
      return 0.7
    case HealthStatus.FAIR:
      return 0.5
    case HealthStatus.POOR:
      return 0.3
    case HealthStatus.DEAD:
      return 0.1
    default:
      return 0.5
  }
}

interface BatteryCardProps {
  battery: Battery
  onRecharge?: (id: string) => void
  onRecycle?: (id: string) => void
  onDelete?: (id: string) => void
}

export function BatteryCard({ 
  battery, 
  onRecharge, 
  onRecycle, 
  onDelete 
}: BatteryCardProps) {
  const healthInfo = getBatteryHealth(battery.type, battery.voltage ?? undefined, battery.capacity ?? undefined)
  const healthPercentage = getHealthPercentage(battery.health)
  
  const getHealthBadgeVariant = (status: HealthStatus) => {
    switch (status) {
      case HealthStatus.EXCELLENT:
        return 'default'
      case HealthStatus.GOOD:
        return 'secondary'
      case HealthStatus.FAIR:
        return 'outline'
      case HealthStatus.POOR:
        return 'destructive'
      case HealthStatus.DEAD:
        return 'destructive'
      default:
        return 'outline'
    }
  }

  const getHealthBadgeText = (status: HealthStatus) => {
    switch (status) {
      case HealthStatus.EXCELLENT:
        return 'Excellent'
      case HealthStatus.GOOD:
        return 'Good'
      case HealthStatus.FAIR:
        return 'Fair'
      case HealthStatus.POOR:
        return 'Poor'
      case HealthStatus.DEAD:
        return 'Dead'
      default:
        return 'Unknown'
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.02 }}
      className="w-full"
    >
      <Card className="bg-transparent border border-white/20 hover:bg-white/5 transition-all duration-300">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-heading font-semibold text-white flex items-center gap-2">
              <FuzzyBattery level={getHealthLevel(battery.health)} size="sm" />
              {getBatteryTypeLabel(battery.type)} Battery
            </CardTitle>
            <Badge variant={getHealthBadgeVariant(battery.health)}>
              {getHealthBadgeText(battery.health)}
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Battery Health Visualization */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-gray-300">
              <span>Battery Health</span>
              <span className="font-medium">{healthPercentage}%</span>
            </div>
            <Progress 
              value={healthPercentage} 
              className="h-2 bg-gray-800"
            />
            <p className="text-xs text-gray-400">{healthInfo.message}</p>
          </div>

          {/* Battery Details */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            {battery.brand && (
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-gray-400" />
                <span className="text-gray-300">{battery.brand}</span>
              </div>
            )}
            {battery.model && (
              <div className="flex items-center gap-2">
                <span className="text-gray-300">{battery.model}</span>
              </div>
            )}
            {battery.voltage && (
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-gray-400" />
                <span className="text-gray-300">{battery.voltage}V</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <span className="text-gray-300">
                {new Date(battery.scannedAt).toLocaleDateString()}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          {battery.status !== BatteryStatus.RECYCLED && (
            <div className="flex gap-2 pt-2">
              {battery.health !== HealthStatus.DEAD && (
                battery.type === BatteryType.LITHIUM_ION ||
                battery.type === BatteryType.NICKEL_CADMIUM ||
                battery.type === BatteryType.NICKEL_METAL_HYDRIDE ||
                battery.type === BatteryType.LEAD_ACID
              ) && (
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="flex-1 text-xs bg-transparent border border-white/20 text-white hover:bg-white/10"
                >
                  <Link href={`/batteries/${battery.id}/recharge`}>
                    <RefreshCw className="h-3 w-3 mr-1" />
                    Recharge
                  </Link>
                </Button>
              )}
              <Button
                variant="outline"
                size="sm"
                asChild
                className="flex-1 text-xs bg-transparent border border-white/20 text-white hover:bg-white/10"
              >
                <Link href={`/batteries/${battery.id}/recycle`}>
                  <Recycle className="h-3 w-3 mr-1" />
                  Recycle
                </Link>
              </Button>
              {onDelete && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onDelete(battery.id)}
                  className="text-xs bg-transparent border border-white/20 text-white hover:bg-white/10"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              )}
            </div>
          )}
          
          {/* Recycled Status Badge */}
          {battery.status === BatteryStatus.RECYCLED && (
            <div className="pt-2 flex items-center gap-2">
              <Badge className="bg-accent-recycle/20 text-accent-recycle border border-accent-recycle/30">
                <Recycle className="h-3 w-3 mr-1" />
                Recycled
              </Badge>
              {battery.recycledAt && (
                <span className="text-xs text-text-secondary">
                  {new Date(battery.recycledAt).toLocaleDateString()}
                </span>
              )}
              {onDelete && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onDelete(battery.id)}
                  className="ml-auto text-xs bg-transparent border border-white/20 text-white hover:bg-white/10"
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              )}
            </div>
          )}

          {/* Status Indicator */}
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <div 
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: healthInfo.color }}
            />
            <span>{healthInfo.recommendation}</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function getHealthPercentage(health: HealthStatus): number {
  switch (health) {
    case HealthStatus.EXCELLENT:
      return 100
    case HealthStatus.GOOD:
      return 75
    case HealthStatus.FAIR:
      return 50
    case HealthStatus.POOR:
      return 25
    case HealthStatus.DEAD:
      return 0
    default:
      return 50
  }
}
