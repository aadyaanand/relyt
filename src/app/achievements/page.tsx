'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Trophy, Award, Star } from 'lucide-react';
import AchievementCard from '@/components/AchievementCard';
import { Achievement, UserStats } from '@/types/user';

export default function AchievementsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Mock data for demonstration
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
  };

  const mockAchievements: Achievement[] = [
    {
      id: '1',
      name: 'First Battery',
      description: 'Track your first battery',
      badgeIcon: '🔋',
      ecoPointsReward: 10,
      category: 'tracking',
      requirement: 1,
      requirementType: 'batteries_tracked',
    },
    {
      id: '2',
      name: 'Battery Tracker',
      description: 'Track 10 batteries',
      badgeIcon: '📱',
      ecoPointsReward: 50,
      category: 'tracking',
      requirement: 10,
      requirementType: 'batteries_tracked',
    },
    {
      id: '3',
      name: 'Power Saver',
      description: 'Track 50 batteries',
      badgeIcon: '⚡',
      ecoPointsReward: 200,
      category: 'tracking',
      requirement: 50,
      requirementType: 'batteries_tracked',
    },
    {
      id: '4',
      name: 'Battery Master',
      description: 'Track 100 batteries',
      badgeIcon: '🏆',
      ecoPointsReward: 500,
      category: 'tracking',
      requirement: 100,
      requirementType: 'batteries_tracked',
    },
    {
      id: '5',
      name: 'First Recycler',
      description: 'Recycle your first battery',
      badgeIcon: '♻️',
      ecoPointsReward: 25,
      category: 'recycling',
      requirement: 1,
      requirementType: 'batteries_recycled',
    },
    {
      id: '6',
      name: 'Eco Warrior',
      description: 'Recycle 10 batteries',
      badgeIcon: '🌱',
      ecoPointsReward: 100,
      category: 'recycling',
      requirement: 10,
      requirementType: 'batteries_recycled',
    },
    {
      id: '7',
      name: 'Environment Hero',
      description: 'Recycle 25 batteries',
      badgeIcon: '🌍',
      ecoPointsReward: 300,
      category: 'environment',
      requirement: 25,
      requirementType: 'batteries_recycled',
    },
    {
      id: '8',
      name: 'Community Helper',
      description: 'Verify 5 drop-off locations',
      badgeIcon: '🤝',
      ecoPointsReward: 150,
      category: 'community',
      requirement: 5,
      requirementType: 'locations_verified',
    },
    {
      id: '9',
      name: 'Streak Starter',
      description: 'Track batteries for 3 days in a row',
      badgeIcon: '🔥',
      ecoPointsReward: 75,
      category: 'special',
      requirement: 3,
      requirementType: 'days_active',
    },
    {
      id: '10',
      name: 'Dedicated Tracker',
      description: 'Track batteries for 7 days in a row',
      badgeIcon: '⭐',
      ecoPointsReward: 200,
      category: 'special',
      requirement: 7,
      requirementType: 'days_active',
    },
    {
      id: '11',
      name: 'Point Collector',
      description: 'Earn 500 eco points',
      badgeIcon: '💎',
      ecoPointsReward: 100,
      category: 'special',
      requirement: 500,
      requirementType: 'points_earned',
    },
    {
      id: '12',
      name: 'Point Master',
      description: 'Earn 1000 eco points',
      badgeIcon: '👑',
      ecoPointsReward: 250,
      category: 'special',
      requirement: 1000,
      requirementType: 'points_earned',
    },
    {
      id: '13',
      name: 'Eco Champion',
      description: 'Earn 2000 eco points',
      badgeIcon: '🏅',
      ecoPointsReward: 500,
      category: 'special',
      requirement: 2000,
      requirementType: 'points_earned',
    },
    {
      id: '14',
      name: 'Location Scout',
      description: 'Verify 10 drop-off locations',
      badgeIcon: '🗺️',
      ecoPointsReward: 300,
      category: 'community',
      requirement: 10,
      requirementType: 'locations_verified',
    },
    {
      id: '15',
      name: 'Ultimate Eco Hero',
      description: 'Recycle 100 batteries',
      badgeIcon: '🌟',
      ecoPointsReward: 1000,
      category: 'environment',
      requirement: 100,
      requirementType: 'batteries_recycled',
    },
  ];

  const categories = ['all', 'tracking', 'recycling', 'community', 'environment', 'special'];

  const filteredAchievements = selectedCategory === 'all' 
    ? mockAchievements 
    : mockAchievements.filter(achievement => achievement.category === selectedCategory);

  const unlockedAchievements = mockAchievements.slice(0, 8); // First 8 are unlocked
  const lockedAchievements = mockAchievements.slice(8);

  const getProgress = (achievement: Achievement) => {
    switch (achievement.requirementType) {
      case 'batteries_tracked':
        return Math.min(100, (mockUserStats.totalBatteriesTracked / achievement.requirement) * 100);
      case 'batteries_recycled':
        return Math.min(100, (mockUserStats.totalBatteriesRecycled / achievement.requirement) * 100);
      case 'points_earned':
        return Math.min(100, (mockUserStats.totalEcoPoints / achievement.requirement) * 100);
      case 'locations_verified':
        return Math.min(100, (3 / achievement.requirement) * 100); // Mock: 3 verified locations
      case 'days_active':
        return Math.min(100, (mockUserStats.currentStreak / achievement.requirement) * 100);
      default:
        return 0;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 sm:p-6 lg:p-8">
      <motion.h1
        className="text-4xl font-bold text-slate-800 mb-8 text-center lg:text-left"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Your Achievements
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-1"
        >
          <Card className="lyt-card">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                <Trophy className="h-6 w-6 text-yellow-600" />
                Progress Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-slate-600">Achievements</span>
                    <span className="text-sm font-semibold text-slate-800">
                      {mockUserStats.achievementsUnlocked}/{mockUserStats.totalAchievements}
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(mockUserStats.achievementsUnlocked / mockUserStats.totalAchievements) * 100}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-slate-600">Eco Points</span>
                    <span className="text-sm font-semibold text-slate-800">
                      {mockUserStats.totalEcoPoints}
                    </span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(mockUserStats.totalEcoPoints / 2000) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-500" />
                    <span className="text-lg font-bold text-slate-800">
                      Level {mockUserStats.level}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mt-1">
                    {mockUserStats.levelProgress}% to next level
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Achievements List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-2"
        >
          <Card className="lyt-card">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                <Award className="h-6 w-6 text-purple-600" />
                All Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
                <TabsList className="grid w-full grid-cols-6">
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="tracking">Tracking</TabsTrigger>
                  <TabsTrigger value="recycling">Recycling</TabsTrigger>
                  <TabsTrigger value="community">Community</TabsTrigger>
                  <TabsTrigger value="environment">Environment</TabsTrigger>
                  <TabsTrigger value="special">Special</TabsTrigger>
                </TabsList>
                
                <TabsContent value={selectedCategory} className="mt-6">
                  <div className="grid grid-cols-1 gap-4">
                    {filteredAchievements.map((achievement) => {
                      const isUnlocked = unlockedAchievements.some(unlocked => unlocked.id === achievement.id);
                      const progress = getProgress(achievement);
                      
                      return (
                        <AchievementCard
                          key={achievement.id}
                          achievement={achievement}
                          userStats={mockUserStats}
                          isUnlocked={isUnlocked}
                          progress={progress}
                        />
                      );
                    })}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
