'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { scaleIn } from '../motionPresets'

interface ImpactMetricProps {
  value: string | number
  label: string
  icon?: string
  className?: string
}

export function ImpactMetric({ value, label, icon, className = '' }: ImpactMetricProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`flex flex-col items-center gap-1 ${className}`}
    >
      {icon && (
        <div className="text-2xl mb-2">{icon}</div>
      )}
      <div className="font-numbers text-3xl text-ly-text metric-glow">
        {value}
      </div>
      <div className="text-sm text-ly-text/60 text-center">
        {label}
      </div>
    </motion.div>
  )
}
