'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface MapPinProps {
  type?: 'recycle' | 'recharge' | 'reuse' | 'general'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function MapPin({ type = 'recycle', size = 'md', className = '' }: MapPinProps) {
  const colors = {
    recycle: 'linear-gradient(135deg,#BFFFA5,#AEB8FF)',
    recharge: 'linear-gradient(135deg,#C7A6FF,#FFB6A3)',
    reuse: 'linear-gradient(135deg,#FFF6A5,#BFFFA5)',
    general: 'linear-gradient(135deg,#AEB8FF,#FFB6A3)'
  }
  
  const icons = {
    recycle: '♻️',
    recharge: '⚡',
    reuse: '🔄',
    general: '📍'
  }
  
  const sizeClasses = {
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg'
  }

  return (
    <motion.div 
      className={`map-pin ${sizeClasses[size]} ${className}`} 
      style={{ 
        background: colors[type], 
        borderRadius: '999px' 
      }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <span>{icons[type]}</span>
    </motion.div>
  )
}
