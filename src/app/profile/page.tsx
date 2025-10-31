'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  User, 
  Settings, 
  Edit3, 
  Award, 
  TrendingUp, 
  Calendar,
  Star,
  Target,
  MapPin,
  GraduationCap
} from 'lucide-react';
import UserProfile from '@/components/UserProfile';
import { User as UserType, UserStats } from '@/types/user';

export default function ProfilePage() {
  // Mock data for demonstration
  const mockUser: UserType = {
    id: 'current_user',
    name: 'Alex Chen',
    email: 'alex.chen@example.com',
    image: null,
    ecoPoints: 1500,
    city: 'San Francisco',
    school: 'UC Berkeley',
    community: 'Bay Area Eco Warriors',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date(),
  };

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

  const recentAchievements = [
    { name: 'Battery Master', icon: '🏆', earned: '2 days ago' },
    { name: 'Eco Warrior', icon: '🌱', earned: '1 week ago' },
    { name: 'Community Helper', icon: '🤝', earned: '2 weeks ago' },
    { name: 'Streak Starter', icon: '🔥', earned: '3 weeks ago' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 sm:p-6 lg:p-8">
      <motion.h1
        className="text-4xl font-bold text-slate-800 mb-8 text-center lg:text-left"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Your Profile
      </motion.h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Main Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-2"
        >
          <UserProfile user={mockUser} stats={mockUserStats} />
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-6"
        >
          <Card className="lyt-card">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <Settings className="h-5 w-5 text-slate-600" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full lyt-button-primary" asChild>
                <Link href="/profile/edit">
                  <Edit3 className="h-4 w-4 mr-2" />
                  Edit Profile
                </Link>
              </Button>
              <Button variant="outline" className="w-full" asChild>
                <Link href="/settings">
                  <User className="h-4 w-4 mr-2" />
                  Account Settings
                </Link>
              </Button>
              <Button variant="outline" className="w-full" asChild>
                <Link href="/impact">
                  <Award className="h-4 w-4 mr-2" />
                  View Impact & Achievements
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Recent Achievements */}
          <Card className="lyt-card">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-slate-800 flex items-center gap-2">
                <Award className="h-5 w-5 text-purple-600" />
                Recent Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentAchievements.map((achievement, index) => (
                  <motion.div
                    key={achievement.name}
                    className="flex items-center gap-3 p-2 rounded-lg bg-slate-50"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <div className="text-2xl">{achievement.icon}</div>
                    <div className="flex-grow">
                      <h4 className="font-medium text-slate-800">{achievement.name}</h4>
                      <p className="text-xs text-slate-600">{achievement.earned}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Detailed Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
      >
        {/* Tracking Stats */}
        <Card className="lyt-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-full bg-blue-100">
                <Target className="h-6 w-6 text-blue-600" />
              </div>
              <span className="text-2xl font-bold text-blue-600">
                {mockUserStats.totalBatteriesTracked}
              </span>
            </div>
            <h3 className="font-semibold text-slate-800 mb-1">Batteries Tracked</h3>
            <p className="text-sm text-slate-600">Total batteries you&apos;ve tracked</p>
          </CardContent>
        </Card>

        {/* Recycling Stats */}
        <Card className="lyt-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-full bg-green-100">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <span className="text-2xl font-bold text-green-600">
                {mockUserStats.totalBatteriesRecycled}
              </span>
            </div>
            <h3 className="font-semibold text-slate-800 mb-1">Batteries Recycled</h3>
            <p className="text-sm text-slate-600">Responsibly disposed batteries</p>
          </CardContent>
        </Card>

        {/* Eco Points */}
        <Card className="lyt-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-full bg-yellow-100">
                <Star className="h-6 w-6 text-yellow-600" />
              </div>
              <span className="text-2xl font-bold text-yellow-600">
                {mockUserStats.totalEcoPoints}
              </span>
            </div>
            <h3 className="font-semibold text-slate-800 mb-1">Eco Points</h3>
            <p className="text-sm text-slate-600">Points earned for eco actions</p>
          </CardContent>
        </Card>

        {/* Current Streak */}
        <Card className="lyt-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 rounded-full bg-orange-100">
                <Calendar className="h-6 w-6 text-orange-600" />
              </div>
              <span className="text-2xl font-bold text-orange-600">
                {mockUserStats.currentStreak}
              </span>
            </div>
            <h3 className="font-semibold text-slate-800 mb-1">Current Streak</h3>
            <p className="text-sm text-slate-600">Days of consecutive activity</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Community Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        <Card className="lyt-card">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-slate-800 flex items-center gap-2">
              <MapPin className="h-6 w-6 text-blue-600" />
              Community & Location
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-blue-100">
                  <MapPin className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-slate-800">City</h4>
                  <p className="text-sm text-slate-600">{mockUser.city}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-green-100">
                  <GraduationCap className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-medium text-slate-800">School</h4>
                  <p className="text-sm text-slate-600">{mockUser.school}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-full bg-purple-100">
                  <Award className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-medium text-slate-800">Community</h4>
                  <p className="text-sm text-slate-600">{mockUser.community}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
