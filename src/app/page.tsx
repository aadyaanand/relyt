'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/Navbar'
import { Battery, Zap, MapPin, BarChart3, ArrowRight, Star } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen relative">
      <Navbar />
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20">
        <div className="container-max py-20">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0 }}
              className="mb-8"
            >
              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="text-6xl">🔋</div>
                <h1 className="text-5xl md:text-6xl font-heading font-bold text-text-primary">
                  LYT
                </h1>
              </div>
              <p className="text-xl md:text-2xl text-text-primary/80 max-w-3xl mx-auto leading-relaxed">
                Track. Reuse. Recycle. Serving the Dallas-Fort Worth area.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0 }}
              className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
            >
              <Button asChild size="lg" className="btn-primary text-lg px-8 py-6">
                <Link href="/auth/signup">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="btn-secondary text-lg px-8 py-6">
                <Link href="/dashboard">
                  View Dashboard
                </Link>
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
            >
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-text-primary mb-2">10K+</div>
                <div className="text-sm md:text-base text-text-secondary">Batteries Tracked</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-text-primary mb-2">5.2K</div>
                <div className="text-sm md:text-base text-text-secondary">Pounds Diverted</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-text-primary mb-2">850</div>
                <div className="text-sm md:text-base text-text-secondary">CO₂ Offset (kg)</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-text-primary mb-2">1.2K</div>
                <div className="text-sm md:text-base text-text-secondary">Gallons Saved</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-text-primary mb-4">
              Everything You Need for Battery Management
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              From tracking to recycling, LYT provides comprehensive tools for responsible battery lifecycle management in the Dallas-Fort Worth metroplex.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0 }}
            >
              <div className="ly-card shadow-fuzzy h-full">
                <div className="w-12 h-12 rounded-fuzzy-md bg-gradient-to-r from-accent-healthy to-accent-interaction flex items-center justify-center mb-4">
                  <Battery className="h-6 w-6 text-dark-bg-primary" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-text-primary mb-2">
                  Smart Battery Tracking
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  Scan and monitor your batteries with health insights and lifecycle tracking.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0 }}
            >
              <div className="ly-card shadow-fuzzy h-full">
                <div className="w-12 h-12 rounded-fuzzy-md bg-gradient-to-r from-accent-interaction to-accent-recycle flex items-center justify-center mb-4">
                  <MapPin className="h-6 w-6 text-dark-bg-primary" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-text-primary mb-2">
                  Drop-Off Locator
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  Find recycling centers and drop-off points across Dallas-Fort Worth for responsible disposal.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0 }}
            >
              <div className="ly-card shadow-fuzzy h-full">
                <div className="w-12 h-12 rounded-fuzzy-md bg-gradient-to-r from-accent-warning to-accent-healthy flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-dark-bg-primary" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-text-primary mb-2">
                  Impact Analytics
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  Track your environmental impact with detailed metrics and progress reports.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0 }}
            >
              <div className="ly-card shadow-fuzzy h-full">
                <div className="w-12 h-12 rounded-fuzzy-md bg-gradient-to-r from-accent-warning to-accent-recycle flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-dark-bg-primary" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-text-primary mb-2">
                  Eco Rewards
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  Earn points and badges for sustainable practices and community engagement.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-dark-bg-secondary backdrop-blur-sm border-t border-border-dark">
        <div className="container-max">
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="text-2xl">🔋</div>
              <span className="text-2xl font-heading font-bold text-text-primary">LYT</span>
            </div>
            <p className="text-text-secondary mb-6">
              Making battery management sustainable and rewarding for the Dallas-Fort Worth community.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-text-secondary">
              <span>Built with</span>
              <Star className="h-4 w-4 text-accent-warning fill-current" />
              <span>for the environment</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}