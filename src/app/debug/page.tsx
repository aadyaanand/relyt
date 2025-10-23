'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Battery, Zap, MapPin, BarChart3, ArrowRight, Star } from 'lucide-react'
import Link from 'next/link'

export default function DebugPage() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(120deg, #FAFAFA, #F7F3FF)',
      padding: '2rem',
      color: '#1A1A1A'
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Hero Section */}
        <section style={{ textAlign: 'center', padding: '5rem 0' }}>
          <div style={{ marginBottom: '2rem' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              gap: '1rem', 
              marginBottom: '2rem' 
            }}>
              <div style={{ fontSize: '3rem' }}>🔋</div>
              <h1 style={{ 
                fontSize: '3rem', 
                fontWeight: 'bold', 
                color: '#1A1A1A',
                margin: 0
              }}>
                LYT
              </h1>
            </div>
            <p style={{ 
              fontSize: '1.25rem', 
              color: '#1A1A1A',
              opacity: 0.8,
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              Track, manage, and responsibly dispose of batteries while making a positive environmental impact.
            </p>
          </div>

          <div style={{ 
            display: 'flex', 
            gap: '1rem', 
            justifyContent: 'center', 
            marginBottom: '3rem',
            flexWrap: 'wrap'
          }}>
            <Button asChild size="lg" style={{
              background: 'linear-gradient(135deg, #AEB8FF, #FFB6A3)',
              color: 'white',
              border: 'none',
              borderRadius: '14px',
              padding: '0.65rem 1.15rem',
              fontSize: '1.125rem',
              textDecoration: 'none'
            }}>
              <Link href="/auth/signup">
                Get Started Free
                <ArrowRight style={{ marginLeft: '0.5rem' }} />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" style={{
              background: 'linear-gradient(135deg, #BFFFA5, #FFF6A5)',
              color: '#1A1A1A',
              border: 'none',
              borderRadius: '14px',
              padding: '0.65rem 1.15rem',
              fontSize: '1.125rem',
              textDecoration: 'none'
            }}>
              <Link href="/dashboard">
                View Dashboard
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '2rem',
            maxWidth: '800px',
            margin: '0 auto'
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1A1A1A', marginBottom: '0.5rem' }}>10K+</div>
              <div style={{ fontSize: '0.875rem', color: '#1A1A1A', opacity: 0.6 }}>Batteries Tracked</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1A1A1A', marginBottom: '0.5rem' }}>5.2K</div>
              <div style={{ fontSize: '0.875rem', color: '#1A1A1A', opacity: 0.6 }}>Pounds Diverted</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1A1A1A', marginBottom: '0.5rem' }}>850</div>
              <div style={{ fontSize: '0.875rem', color: '#1A1A1A', opacity: 0.6 }}>CO₂ Offset (kg)</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1A1A1A', marginBottom: '0.5rem' }}>1.2K</div>
              <div style={{ fontSize: '0.875rem', color: '#1A1A1A', opacity: 0.6 }}>Gallons Saved</div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section style={{ padding: '5rem 0' }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ 
              fontSize: '2.25rem', 
              fontWeight: 'bold', 
              color: '#1A1A1A', 
              marginBottom: '1rem' 
            }}>
              Everything You Need for Battery Management
            </h2>
            <p style={{ 
              fontSize: '1.125rem', 
              color: '#1A1A1A', 
              opacity: 0.7,
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              From tracking to recycling, LYT provides comprehensive tools for responsible battery lifecycle management.
            </p>
          </div>

          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '2rem' 
          }}>
            <div style={{
              background: 'linear-gradient(180deg, rgba(255,255,255,0.9), rgba(255,255,255,0.66))',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '24px',
              padding: '1.25rem',
              boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
              backdropFilter: 'blur(8px)',
              height: '100%'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #BFFFA5, #AEB8FF)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem'
              }}>
                <Battery style={{ width: '24px', height: '24px', color: 'white' }} />
              </div>
              <h3 style={{ 
                fontSize: '1.25rem', 
                fontWeight: '600', 
                color: '#1A1A1A', 
                marginBottom: '0.5rem' 
              }}>
                Smart Battery Tracking
              </h3>
              <p style={{ 
                color: '#1A1A1A', 
                opacity: 0.7,
                lineHeight: '1.5'
              }}>
                Scan and monitor your batteries with health insights and lifecycle tracking.
              </p>
            </div>

            <div style={{
              background: 'linear-gradient(180deg, rgba(255,255,255,0.9), rgba(255,255,255,0.66))',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '24px',
              padding: '1.25rem',
              boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
              backdropFilter: 'blur(8px)',
              height: '100%'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #AEB8FF, #FFB6A3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem'
              }}>
                <MapPin style={{ width: '24px', height: '24px', color: 'white' }} />
              </div>
              <h3 style={{ 
                fontSize: '1.25rem', 
                fontWeight: '600', 
                color: '#1A1A1A', 
                marginBottom: '0.5rem' 
              }}>
                Drop-Off Locator
              </h3>
              <p style={{ 
                color: '#1A1A1A', 
                opacity: 0.7,
                lineHeight: '1.5'
              }}>
                Find nearby recycling centers and drop-off points for responsible disposal.
              </p>
            </div>

            <div style={{
              background: 'linear-gradient(180deg, rgba(255,255,255,0.9), rgba(255,255,255,0.66))',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '24px',
              padding: '1.25rem',
              boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
              backdropFilter: 'blur(8px)',
              height: '100%'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #C7A6FF, #BFFFA5)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem'
              }}>
                <BarChart3 style={{ width: '24px', height: '24px', color: 'white' }} />
              </div>
              <h3 style={{ 
                fontSize: '1.25rem', 
                fontWeight: '600', 
                color: '#1A1A1A', 
                marginBottom: '0.5rem' 
              }}>
                Impact Analytics
              </h3>
              <p style={{ 
                color: '#1A1A1A', 
                opacity: 0.7,
                lineHeight: '1.5'
              }}>
                Track your environmental impact with detailed metrics and progress reports.
              </p>
            </div>

            <div style={{
              background: 'linear-gradient(180deg, rgba(255,255,255,0.9), rgba(255,255,255,0.66))',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: '24px',
              padding: '1.25rem',
              boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
              backdropFilter: 'blur(8px)',
              height: '100%'
            }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: '20px',
                background: 'linear-gradient(135deg, #FFF6A5, #FFB6A3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1rem'
              }}>
                <Zap style={{ width: '24px', height: '24px', color: 'white' }} />
              </div>
              <h3 style={{ 
                fontSize: '1.25rem', 
                fontWeight: '600', 
                color: '#1A1A1A', 
                marginBottom: '0.5rem' 
              }}>
                Eco Rewards
              </h3>
              <p style={{ 
                color: '#1A1A1A', 
                opacity: 0.7,
                lineHeight: '1.5'
              }}>
                Earn points and badges for sustainable practices and community engagement.
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer style={{ 
          padding: '3rem 0', 
          background: 'rgba(26, 26, 26, 0.05)', 
          borderRadius: '24px',
          textAlign: 'center'
        }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: '0.5rem', 
            marginBottom: '1rem' 
          }}>
            <div style={{ fontSize: '1.5rem' }}>🔋</div>
            <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1A1A1A' }}>LYT</span>
          </div>
          <p style={{ color: '#1A1A1A', opacity: 0.6, marginBottom: '1.5rem' }}>
            Making battery management sustainable and rewarding.
          </p>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            gap: '0.5rem', 
            fontSize: '0.875rem', 
            color: '#1A1A1A', 
            opacity: 0.5 
          }}>
            <span>Built with</span>
            <Star style={{ width: '16px', height: '16px', color: '#FFF6A5' }} />
            <span>for the environment</span>
          </div>
        </footer>
      </div>
    </div>
  )
}
