'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface AnimatedBackgroundProps {
  children: React.ReactNode
  className?: string
}

export function AnimatedBackground({ children, className = '' }: AnimatedBackgroundProps) {
  return (
    <div className={`min-h-screen relative overflow-hidden ${className}`} style={{ background: '#0D0D0D' }}>
      {/* Animated gradient background */}
      <div className="animated-bg absolute inset-0" />
      
      {/* Noise overlay */}
      <div className="noise-overlay" />
      
      {/* Floating orbs - subtle forest night glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute w-40 h-40 rounded-full opacity-3 blur-3xl"
          style={{
            background: 'linear-gradient(135deg, #9EE493, #6ED483)',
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
          className="absolute w-36 h-36 rounded-full opacity-3 blur-3xl"
          style={{
            background: 'linear-gradient(135deg, #89CFF0, #6AB2D3)',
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
          className="absolute w-32 h-32 rounded-full opacity-3 blur-3xl"
          style={{
            background: 'linear-gradient(135deg, #FFD580, #FFC766)',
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
