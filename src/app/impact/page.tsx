'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Navbar } from '@/components/Navbar'
import { ImpactStats } from '@/components/ImpactStats'
import AchievementCard from '@/components/AchievementCard'
import LeaderboardCard from '@/components/LeaderboardCard'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { TrendingUp, Award, Trophy, Search } from 'lucide-react'
import { Achievement, LeaderboardEntry, UserStats } from '@/types/user'

export default function ImpactCombinedPage() {
  const [selectedTab, setSelectedTab] = useState<'impact' | 'achievements' | 'leaderboard'>('impact')
  const [searchQuery, setSearchQuery] = useState('')

  const mockImpactStats = {
    batteriesTracked: 12,
    batteriesRecycled: 5,
    wasteDiverted: 2.5,
    co2Offset: 8.5,
    waterSaved: 12.5,
    ecoPoints: 150
  }

  const mockUserStats: UserStats = {
    totalBatteriesTracked: 125,
    totalBatteriesRecycled: 45,
    totalEcoPoints: 1500,
    currentStreak: 7,
    longestStreak: 21,
    achievementsUnlocked: 8,
    totalAchievements: 15,
    level: 5,
    levelProgress: 75,
  }

  const mockAchievements: Achievement[] = [
    { id: '1', name: 'First Battery', description: 'Track your first battery', badgeIcon: '🔋', ecoPointsReward: 10, category: 'tracking', requirement: 1, requirementType: 'batteries_tracked' },
    { id: '2', name: 'Battery Tracker', description: 'Track 10 batteries', badgeIcon: '📱', ecoPointsReward: 50, category: 'tracking', requirement: 10, requirementType: 'batteries_tracked' },
    { id: '3', name: 'Power Saver', description: 'Track 50 batteries', badgeIcon: '⚡', ecoPointsReward: 200, category: 'tracking', requirement: 50, requirementType: 'batteries_tracked' },
    { id: '5', name: 'First Recycler', description: 'Recycle your first battery', badgeIcon: '♻️', ecoPointsReward: 25, category: 'recycling', requirement: 1, requirementType: 'batteries_recycled' },
    { id: '6', name: 'Eco Warrior', description: 'Recycle 10 batteries', badgeIcon: '🌱', ecoPointsReward: 100, category: 'recycling', requirement: 10, requirementType: 'batteries_recycled' },
  ]

  const unlockedAchievements = mockAchievements.slice(0, 3)

  const mockDFWLeaderboard: LeaderboardEntry[] = [
    { rank: 1, user: { id: 'u1', name: 'Sarah Chen', image: null, city: 'Dallas', school: 'Highland Park High School', grade: '11th' }, ecoPoints: 2500, batteriesTracked: 200, batteriesRecycled: 75 },
    { rank: 2, user: { id: 'u2', name: 'Michael Rodriguez', image: null, city: 'Plano', school: 'Plano West Senior High', grade: '12th' }, ecoPoints: 2200, batteriesTracked: 180, batteriesRecycled: 65 },
    { rank: 3, user: { id: 'u3', name: 'Emma Thompson', image: null, city: 'Frisco', school: 'Frisco High School', grade: '10th' }, ecoPoints: 1950, batteriesTracked: 160, batteriesRecycled: 55 },
    { rank: 4, user: { id: 'u4', name: 'David Kim', image: null, city: 'Allen', school: 'Allen High School', grade: '9th' }, ecoPoints: 1800, batteriesTracked: 150, batteriesRecycled: 50 },
    { rank: 5, user: { id: 'u5', name: 'Olivia Martinez', image: null, city: 'McKinney', school: 'McKinney High School', grade: '11th' }, ecoPoints: 1750, batteriesTracked: 145, batteriesRecycled: 48 },
    { rank: 6, user: { id: 'u6', name: 'James Wilson', image: null, city: 'Richardson', school: 'Richardson High School', grade: '12th' }, ecoPoints: 1650, batteriesTracked: 135, batteriesRecycled: 46 },
    { rank: 7, user: { id: 'u7', name: 'Sophia Anderson', image: null, city: 'Carrollton', school: 'Hebron High School', grade: '10th' }, ecoPoints: 1600, batteriesTracked: 130, batteriesRecycled: 45 },
    { rank: 8, user: { id: 'current_user', name: 'You', image: null, city: 'Dallas', school: 'Dallas ISD', grade: '11th' }, ecoPoints: 1500, batteriesTracked: 125, batteriesRecycled: 45 },
    { rank: 9, user: { id: 'u8', name: 'Alex Johnson', image: null, city: 'Garland', school: 'Garland High School', grade: '9th' }, ecoPoints: 1450, batteriesTracked: 120, batteriesRecycled: 42 },
    { rank: 10, user: { id: 'u9', name: 'Mia Davis', image: null, city: 'Irving', school: 'Irving High School', grade: '12th' }, ecoPoints: 1400, batteriesTracked: 115, batteriesRecycled: 40 },
  ]

  const filteredLeaderboard = mockDFWLeaderboard.filter(entry =>
    entry.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.user.city?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.user.school?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.user.grade?.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="min-h-screen">
      <Navbar ecoPoints={mockImpactStats.ecoPoints} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} className="mb-6 flex items-center gap-2">
          <TrendingUp className="h-7 w-7 text-accent-healthy" />
          <h1 className="text-3xl font-bold text-text-primary">Dallas-Fort Worth Community Impact</h1>
        </motion.div>

        <Tabs value={selectedTab} onValueChange={(v)=>setSelectedTab(v as any)}>
          <TabsList className="bg-dark-bg-secondary border border-border-dark p-1 rounded-xl">
            <TabsTrigger value="impact" className="data-[state=active]:bg-accent-healthy/20 data-[state=active]:text-accent-healthy rounded-lg">Impact</TabsTrigger>
            <TabsTrigger value="achievements" className="data-[state=active]:bg-accent-healthy/20 data-[state=active]:text-accent-healthy rounded-lg">Achievements</TabsTrigger>
            <TabsTrigger value="leaderboard" className="data-[state=active]:bg-accent-healthy/20 data-[state=active]:text-accent-healthy rounded-lg">Leaderboard</TabsTrigger>
          </TabsList>

          {/* Impact Tab */}
          <TabsContent value="impact" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card className="ly-card">
                  <CardContent className="p-6">
                    <ImpactStats
                      batteriesTracked={mockImpactStats.batteriesTracked}
                      batteriesRecycled={mockImpactStats.batteriesRecycled}
                      wasteDiverted={mockImpactStats.wasteDiverted}
                      co2Offset={mockImpactStats.co2Offset}
                      waterSaved={mockImpactStats.waterSaved}
                      ecoPoints={mockImpactStats.ecoPoints}
                    />
                  </CardContent>
                </Card>
              </div>
              <div className="space-y-4">
                <Card className="ly-card">
                  <CardHeader>
                    <CardTitle className="text-text-primary">Quick Stats</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3 text-sm text-text-secondary">
                      <div>Tracked</div><div className="text-right text-text-primary font-semibold">{mockImpactStats.batteriesTracked}</div>
                      <div>Recycled</div><div className="text-right text-text-primary font-semibold">{mockImpactStats.batteriesRecycled}</div>
                      <div>Eco Points</div><div className="text-right text-text-primary font-semibold">{mockImpactStats.ecoPoints}</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="ly-card lg:col-span-1">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-text-primary"><Award className="h-5 w-5 text-accent-warning"/>Progress</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex items-center justify-between text-text-secondary">
                    <span>Achievements</span>
                    <span className="text-text-primary font-semibold">{mockUserStats.achievementsUnlocked}/{mockUserStats.totalAchievements}</span>
                  </div>
                  <div className="w-full h-2 bg-border-dark rounded-full">
                    <div className="h-2 bg-accent-healthy rounded-full" style={{ width: `${(mockUserStats.achievementsUnlocked/mockUserStats.totalAchievements)*100}%` }} />
                  </div>
                </CardContent>
              </Card>

              <Card className="ly-card lg:col-span-2">
                <CardHeader>
                  <CardTitle className="text-text-primary flex items-center gap-2"><Award className="h-5 w-5 text-accent-healthy"/>All Achievements</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {mockAchievements.map((a)=> (
                      <AchievementCard key={a.id} achievement={a} userStats={mockUserStats} isUnlocked={unlockedAchievements.some(u=>u.id===a.id)} progress={50} />
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Leaderboard Tab */}
          <TabsContent value="leaderboard" className="mt-6">
            <Card className="ly-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-text-primary"><Trophy className="h-5 w-5 text-accent-warning"/>Top Eco Heroes</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-3 mb-4">
                  <Input placeholder="Search name, city, or school" value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} />
                  <div className="flex items-center gap-2 text-text-secondary text-sm">
                    <Search className="h-4 w-4"/>
                    <span>{filteredLeaderboard.length} results</span>
                  </div>
                </div>
                <div className="space-y-3">
                  {filteredLeaderboard.map((entry)=> (
                    <LeaderboardCard key={entry.user.id} entry={entry} currentUserId="current_user" />
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
