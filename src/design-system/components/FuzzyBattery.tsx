'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { float } from '../motionPresets'

interface FuzzyBatteryProps {
  level?: number
  emotion?: 'happy' | 'sleepy' | 'sad' | 'charged'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function FuzzyBattery({ 
  level = 0.6, 
  emotion = 'happy', 
  size = 'md',
  className = '' 
}: FuzzyBatteryProps) {
  const fillPercent = Math.max(0, Math.min(1, level))
  
  const sizeClasses = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24',
    lg: 'w-32 h-32'
  }
  
  const iconSizes = {
    sm: 'text-xl',
    md: 'text-3xl',
    lg: 'text-4xl'
  }
  
  const emotions = {
    happy: '😊',
    sleepy: '😴',
    sad: '😢',
    charged: '⚡'
  }

  return (
    <motion.div 
      animate={{ 
        y: [0, -10, 0],
        transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' }
      }}
      className={`relative ${sizeClasses[size]} rounded-full overflow-hidden battery-glow ${className}`}
      style={{ 
        background: `linear-gradient(135deg, rgba(174,184,255,0.95), rgba(255,182,163,0.95))` 
      }}
    >
      <div className="absolute inset-0 rounded-full opacity-30 blur-sm"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className={`${iconSizes[size]}`}>{emotions[emotion]}</div>
      </div>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs bg-white/30 rounded-full px-2 py-1">
        {Math.round(fillPercent * 100)}%
      </div>
    </motion.div>
  )
}
