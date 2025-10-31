'use client'

import { motion } from 'framer-motion'
import { useMemo } from 'react'

interface LytMascotProps {
  ecoPoints: number
  batteriesRecycled: number
  batteriesTracked?: number
  className?: string
}

export function LytMascot({ ecoPoints, batteriesRecycled, batteriesTracked = 0, className = '' }: LytMascotProps) {
  // Calculate realistic progress percentage
  // Based on: 40% batteries tracked (goal: 50), 40% batteries recycled (goal: 25), 20% eco points (goal: 500)
  const progressPercentage = useMemo(() => {
    const trackedProgress = Math.min(100, (batteriesTracked / 50) * 100) * 0.4
    const recycledProgress = Math.min(100, (batteriesRecycled / 25) * 100) * 0.4
    const pointsProgress = Math.min(100, (ecoPoints / 500) * 100) * 0.2
    return Math.round(trackedProgress + recycledProgress + pointsProgress)
  }, [batteriesTracked, batteriesRecycled, ecoPoints])

  // Use useMemo to compute mood and message based on props
  const { mood, message } = useMemo(() => {
    if (ecoPoints >= 1000) {
      return { mood: 'proud' as const, message: 'I\'m so proud of your sustainability journey! 🌍' }
    } else if (ecoPoints >= 500) {
      return { mood: 'excited' as const, message: 'You\'re becoming an eco warrior! ♻️' }
    } else if (ecoPoints >= 100) {
      return { mood: 'happy' as const, message: 'Great job helping the planet! 🌱' }
    } else if (batteriesRecycled > 0) {
      return { mood: 'happy' as const, message: 'Every battery recycled makes a difference! 🔋' }
    } else {
      return { mood: 'neutral' as const, message: 'Ready to help you track batteries! ⚡' }
    }
  }, [ecoPoints, batteriesRecycled])

  const getMascotEmoji = () => {
    switch (mood) {
      case 'happy':
        return '😊'
      case 'excited':
        return '🤩'
      case 'proud':
        return '🥳'
      default:
        return '😌'
    }
  }

  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5, type: 'spring', stiffness: 200 }}
    >
      {/* Mascot Container */}
      <div className="relative p-6 rounded-2xl bg-transparent backdrop-blur-sm">
        {/* Battery Mascot */}
        <motion.div
          className="text-center"
          animate={{
            rotate: mood === 'excited' ? [0, -5, 5, 0] : 0,
            scale: mood === 'proud' ? [1, 1.05, 1] : 1
          }}
          transition={{
            duration: mood === 'excited' ? 0.5 : 2,
            repeat: mood === 'excited' ? 3 : mood === 'proud' ? Infinity : 0,
            repeatType: 'reverse'
          }}
        >
          <div className="text-6xl mb-2">
            {getMascotEmoji()}
          </div>
          <div className="text-4xl mb-2">🔋</div>
          <h3 className="text-lg font-semibold text-white mb-1">Your Progress</h3>
        </motion.div>

        {/* Status Indicator */}
        <motion.div
          className="absolute -top-2 -right-2 bg-transparent rounded-full px-3 py-1"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.3 }}
        >
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
            <span className="text-xs text-gray-300">Active</span>
          </div>
        </motion.div>

        {/* Stats Display */}
        <div className="mt-4 space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-300">Eco Points:</span>
            <motion.span 
              className="font-semibold text-white"
              key={ecoPoints}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.2 }}
            >
              {ecoPoints.toLocaleString()}
            </motion.span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-300">Batteries Recycled:</span>
            <motion.span 
              className="font-semibold text-white"
              key={batteriesRecycled}
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.2 }}
            >
              {batteriesRecycled}
            </motion.span>
          </div>
        </div>

        {/* Progress Ring */}
        <div className="mt-4 relative">
          <svg className="w-16 h-16 mx-auto transform -rotate-90" viewBox="0 0 36 36">
            <path
              className="text-gray-700"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <motion.path
              className="text-accent-healthy"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
              d="M18 2.0845
                a 15.9155 15.9155 0 0 1 0 31.831
                a 15.9155 15.9155 0 0 1 0 -31.831"
              strokeDasharray={`${progressPercentage}, 100`}
              initial={{ strokeDasharray: '0, 100' }}
              animate={{ strokeDasharray: `${progressPercentage}, 100` }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-semibold text-white">
              {progressPercentage}%
            </span>
          </div>
        </div>
      </div>

      {/* Message Display */}
      <motion.div
        className="mt-4 text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <p className="text-sm text-gray-300 font-medium">{message}</p>
      </motion.div>

      {/* Floating Particles */}
      {mood === 'excited' && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${20 + (i * 10)}%`,
                top: `${30 + (i % 3) * 20}%`
              }}
              animate={{
                y: [-20, -40],
                opacity: [0, 1, 0],
                scale: [0, 1, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.2,
                ease: 'easeOut'
              }}
            />
          ))}
        </div>
      )}
    </motion.div>
  )
}
