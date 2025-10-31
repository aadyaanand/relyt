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
      className={`relative ${sizeClasses[size]} ${className}`}
    >
      {/* Simple Battery Icon */}
      <div className="relative w-full h-full border-2 border-accent-healthy rounded-lg overflow-hidden bg-dark-bg-secondary">
        {/* Battery Fill */}
        <div 
          className="absolute bottom-0 left-0 right-0 transition-all duration-300"
          style={{ 
            height: `${fillPercent * 100}%`,
            background: `linear-gradient(to top, ${fillPercent > 0.7 ? '#9EE493' : fillPercent > 0.3 ? '#FFD580' : '#FF8B94'}, ${fillPercent > 0.7 ? '#7ED47D' : fillPercent > 0.3 ? '#FFC766' : '#FF6B7A'})`
          }}
        />
        {/* Battery Terminal */}
        <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-1 h-6 bg-accent-healthy rounded-sm" />
        {/* Percentage Text */}
        <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">
          {Math.round(fillPercent * 100)}%
        </div>
      </div>
    </motion.div>
  )
}
