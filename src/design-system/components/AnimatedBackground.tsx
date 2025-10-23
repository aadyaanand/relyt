'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface AnimatedBackgroundProps {
  children: React.ReactNode
  className?: string
}

export function AnimatedBackground({ children, className = '' }: AnimatedBackgroundProps) {
  return (
    <div className={`min-h-screen relative overflow-hidden ${className}`} style={{ background: 'linear-gradient(120deg, #FAFAFA, #F7F3FF)' }}>
      {/* Animated gradient background */}
      <div className="animated-bg absolute inset-0" />
      
      {/* Noise overlay */}
      <div className="noise-overlay" />
      
      {/* Floating orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-32 h-32 rounded-full opacity-20 blur-xl"
          style={{
            background: 'linear-gradient(135deg, #AEB8FF, #FFB6A3)',
            top: '10%',
            left: '10%'
          }}
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="absolute w-24 h-24 rounded-full opacity-15 blur-xl"
          style={{
            background: 'linear-gradient(135deg, #BFFFA5, #C7A6FF)',
            top: '60%',
            right: '20%'
          }}
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 0.8, 1]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
        <motion.div
          className="absolute w-20 h-20 rounded-full opacity-25 blur-lg"
          style={{
            background: 'linear-gradient(135deg, #FFF6A5, #FFB6A3)',
            bottom: '20%',
            left: '30%'
          }}
          animate={{
            x: [0, 60, 0],
            y: [0, -40, 0],
            scale: [1, 1.3, 1]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}
