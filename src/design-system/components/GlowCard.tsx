'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { fadeIn } from '../motionPresets'

interface GlowCardProps {
  title?: string
  children: React.ReactNode
  className?: string
  glow?: boolean
}

export function GlowCard({ title, children, className = '', glow = false }: GlowCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`bg-transparent ${glow ? 'glow' : ''} ${className}`}
    >
      {title && (
        <h3 className="font-heading text-lg text-white mb-2">{title}</h3>
      )}
      <div className="text-gray-300">{children}</div>
    </motion.div>
  )
}
