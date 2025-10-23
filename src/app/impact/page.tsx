'use client'

import { motion } from 'framer-motion'
import { Navbar } from '@/components/Navbar'
import { ImpactStats } from '@/components/ImpactStats'
import { LytMascot } from '@/components/LytMascot'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  TrendingUp, 
  Calendar, 
  Award, 
  Target,
  Share,
  Download,
  Leaf,
  Zap,
  Droplets
} from 'lucide-react'

export default function ImpactPage() {
  const mockImpactStats = {
    batteriesTracked: 12,
    batteriesRecycled: 5,
    wasteDiverted: 2.5,
    co2Offset: 8.5,
    waterSaved: 12.5,
    ecoPoints: 150
  }

  const achievements = [
    {
      id: '1',
      title: 'Battery Hero',
      description: 'Tracked your first 10 batteries',
      icon: '🔋',
      earned: true,
      earnedAt: new Date('2024-01-20')
    },
    {
      id: '2',
      title: 'Recycler',
      description: 'Recycled 5 batteries',
      icon: '♻️',
      earned: true,
      earnedAt: new Date('2024-02-01')
    },
    {
      id: '3',
      title: 'Eco Warrior',
      description: 'Reach 100 eco points',
      icon: '🌍',
      earned: true,
      earnedAt: new Date('2024-02-05')
    },
    {
      id: '4',
      title: 'Sustainability Champion',
      description: 'Reach 1000 eco points',
      icon: '🏆',
      earned: false,
      progress: 150 / 1000
    },
    {
      id: '5',
      title: 'Power Saver',
      description: 'Divert 10 lbs of waste',
      icon: '⚡',
      earned: false,
      progress: 2.5 / 10
    }
  ]

  const monthlyData = [
    { month: 'Jan', batteries: 8, recycled: 2, points: 80 },
    { month: 'Feb', batteries: 12, recycled: 5, points: 150 },
    { month: 'Mar', batteries: 15, recycled: 7, points: 210 },
    { month: 'Apr', batteries: 18, recycled: 9, points: 280 },
    { month: 'May', batteries: 22, recycled: 12, points: 350 },
    { month: 'Jun', batteries: 25, recycled: 15, points: 420 }
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar 
        user={{ name: 'Demo User', email: 'demo@lyt.app' }}
        ecoPoints={mockImpactStats.ecoPoints}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-800 mb-2 flex items-center gap-2">
                <TrendingUp className="h-8 w-8 text-green-600" />
                Impact Dashboard
              </h1>
              <p className="text-slate-600">Track your environmental impact and achievements</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex items-center gap-2">
                <Share className="h-4 w-4" />
                Share
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Download className="h-4 w-4" />
                Export
              </Button>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Impact Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <ImpactStats
                batteriesTracked={mockImpactStats.batteriesTracked}
                batteriesRecycled={mockImpactStats.batteriesRecycled}
                wasteDiverted={mockImpactStats.wasteDiverted}
                co2Offset={mockImpactStats.co2Offset}
                waterSaved={mockImpactStats.waterSaved}
                ecoPoints={mockImpactStats.ecoPoints}
              />
            </motion.div>

            {/* Monthly Progress */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="border-0 bg-white shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-green-600" />
                    Monthly Progress
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {monthlyData.map((data, index) => (
                      <motion.div
                        key={data.month}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 rounded-lg bg-slate-50"
                      >
                        <div className="flex items-center gap-4">
                          <div className="text-lg font-semibold text-slate-800 w-8">{data.month}</div>
                          <div className="flex gap-6 text-sm text-slate-600">
                            <div className="flex items-center gap-1">
                              <Zap className="h-4 w-4 text-blue-600" />
                              {data.batteries} batteries
                            </div>
                            <div className="flex items-center gap-1">
                              <Leaf className="h-4 w-4 text-green-600" />
                              {data.recycled} recycled
                            </div>
                            <div className="flex items-center gap-1">
                              <Award className="h-4 w-4 text-purple-600" />
                              {data.points} points
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium text-slate-800">
                            +{data.points - (index > 0 ? monthlyData[index - 1].points : 0)} points
                          </div>
                          <div className="text-xs text-slate-500">this month</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card className="border-0 bg-white shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                    <Award className="h-5 w-5 text-green-600" />
                    Achievements
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {achievements.map((achievement, index) => (
                      <motion.div
                        key={achievement.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                          achievement.earned
                            ? 'border-green-200 bg-green-50'
                            : 'border-slate-200 bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className="text-2xl">{achievement.icon}</div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-slate-800">{achievement.title}</h3>
                            <p className="text-sm text-slate-600">{achievement.description}</p>
                            {achievement.earned ? (
                              <div className="mt-2">
                                <Badge variant="default" className="bg-green-100 text-green-700 text-xs">
                                  ✓ Earned
                                </Badge>
                                <div className="text-xs text-slate-500 mt-1">
                                  {achievement.earnedAt?.toLocaleDateString()}
                                </div>
                              </div>
                            ) : (
                              <div className="mt-2">
                                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                                  <span>Progress</span>
                                  <span>{Math.round(achievement.progress! * 100)}%</span>
                                </div>
                                <div className="w-full bg-slate-200 rounded-full h-2">
                                  <div
                                    className="bg-green-500 h-2 rounded-full transition-all duration-300"
                                    style={{ width: `${achievement.progress! * 100}%` }}
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* LYT Mascot */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <LytMascot
                ecoPoints={mockImpactStats.ecoPoints}
                batteriesRecycled={mockImpactStats.batteriesRecycled}
              />
            </motion.div>

            {/* Impact Goals */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Card className="border-0 bg-white shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                    <Target className="h-5 w-5 text-green-600" />
                    Your Goals
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Recycle 10 batteries</span>
                      <span className="font-medium text-slate-800">5/10</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '50%' }} />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Reach 500 eco points</span>
                      <span className="font-medium text-slate-800">150/500</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '30%' }} />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600">Divert 5 lbs waste</span>
                      <span className="font-medium text-slate-800">2.5/5</span>
                    </div>
                    <div className="w-full bg-slate-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '50%' }} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Environmental Impact */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              <Card className="border-0 bg-gradient-to-br from-green-50 to-blue-50">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">🌍</div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">Environmental Impact</h3>
                  <p className="text-sm text-slate-600 mb-4">
                    Your battery tracking is making a real difference for the planet!
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center justify-center gap-2">
                      <Leaf className="h-4 w-4 text-green-600" />
                      <span>Equivalent to planting {Math.round(mockImpactStats.co2Offset * 0.5)} trees</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <Droplets className="h-4 w-4 text-blue-600" />
                      <span>Saved {mockImpactStats.waterSaved} gallons of water</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
