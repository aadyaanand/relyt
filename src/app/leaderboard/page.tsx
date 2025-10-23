'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Search, Trophy, Medal, Award, MapPin } from 'lucide-react';
import LeaderboardCard from '@/components/LeaderboardCard';
import { LeaderboardEntry } from '@/types/user';

export default function LeaderboardPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('global');

  // Mock data for demonstration
  const mockGlobalLeaderboard: LeaderboardEntry[] = [
    {
      rank: 1,
      user: {
        id: 'user1',
        name: 'Eco Warrior',
        image: null,
        city: 'San Francisco',
        school: 'UC Berkeley',
      },
      ecoPoints: 2500,
      batteriesTracked: 200,
      batteriesRecycled: 75,
    },
    {
      rank: 2,
      user: {
        id: 'user2',
        name: 'Green Hero',
        image: null,
        city: 'Seattle',
        school: 'University of Washington',
      },
      ecoPoints: 2200,
      batteriesTracked: 180,
      batteriesRecycled: 65,
    },
    {
      rank: 3,
      user: {
        id: 'user3',
        name: 'Battery Master',
        image: null,
        city: 'Portland',
        school: 'Portland State University',
      },
      ecoPoints: 1950,
      batteriesTracked: 160,
      batteriesRecycled: 55,
    },
    {
      rank: 4,
      user: {
        id: 'user4',
        name: 'Sustainable Sam',
        image: null,
        city: 'San Francisco',
        school: 'Stanford University',
      },
      ecoPoints: 1800,
      batteriesTracked: 150,
      batteriesRecycled: 50,
    },
    {
      rank: 5,
      user: {
        id: 'user5',
        name: 'Eco Enthusiast',
        image: null,
        city: 'Los Angeles',
        school: 'UCLA',
      },
      ecoPoints: 1650,
      batteriesTracked: 140,
      batteriesRecycled: 45,
    },
    {
      rank: 6,
      user: {
        id: 'current_user',
        name: 'You',
        image: null,
        city: 'San Francisco',
        school: 'UC Berkeley',
      },
      ecoPoints: 1500,
      batteriesTracked: 125,
      batteriesRecycled: 45,
    },
    {
      rank: 7,
      user: {
        id: 'user7',
        name: 'Green Guardian',
        image: null,
        city: 'Austin',
        school: 'University of Texas',
      },
      ecoPoints: 1400,
      batteriesTracked: 120,
      batteriesRecycled: 40,
    },
    {
      rank: 8,
      user: {
        id: 'user8',
        name: 'Battery Buddy',
        image: null,
        city: 'Denver',
        school: 'University of Colorado',
      },
      ecoPoints: 1350,
      batteriesTracked: 115,
      batteriesRecycled: 35,
    },
    {
      rank: 9,
      user: {
        id: 'user9',
        name: 'Eco Explorer',
        image: null,
        city: 'Chicago',
        school: 'Northwestern University',
      },
      ecoPoints: 1300,
      batteriesTracked: 110,
      batteriesRecycled: 30,
    },
    {
      rank: 10,
      user: {
        id: 'user10',
        name: 'Sustainable Student',
        image: null,
        city: 'Boston',
        school: 'MIT',
      },
      ecoPoints: 1250,
      batteriesTracked: 105,
      batteriesRecycled: 25,
    },
  ];

  const mockCityLeaderboard: LeaderboardEntry[] = mockGlobalLeaderboard.filter(
    entry => entry.user.city === 'San Francisco'
  ).map((entry, index) => ({ ...entry, rank: index + 1 }));

  const mockSchoolLeaderboard: LeaderboardEntry[] = mockGlobalLeaderboard.filter(
    entry => entry.user.school === 'UC Berkeley'
  ).map((entry, index) => ({ ...entry, rank: index + 1 }));

  const getCurrentLeaderboard = () => {
    switch (selectedCategory) {
      case 'city':
        return mockCityLeaderboard;
      case 'school':
        return mockSchoolLeaderboard;
      default:
        return mockGlobalLeaderboard;
    }
  };

  const filteredLeaderboard = getCurrentLeaderboard().filter(entry =>
    entry.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.user.city?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    entry.user.school?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-4 sm:p-6 lg:p-8">
      <motion.h1
        className="text-4xl font-bold text-slate-800 mb-8 text-center lg:text-left"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Leaderboard
      </motion.h1>

      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8"
        >
          <Card className="lyt-card">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800 flex items-center gap-2">
                <Trophy className="h-6 w-6 text-yellow-600" />
                Top Eco Heroes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <Input
                  placeholder="Search by name, city, or school..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-grow"
                />
                <div className="flex items-center gap-2 text-slate-600">
                  <Search className="h-4 w-4" />
                  <span className="text-sm">{filteredLeaderboard.length} results</span>
                </div>
              </div>

              <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="global">Global</TabsTrigger>
                  <TabsTrigger value="city">City</TabsTrigger>
                  <TabsTrigger value="school">School</TabsTrigger>
                </TabsList>
                
                <TabsContent value={selectedCategory} className="mt-6">
                  <div className="space-y-4">
                    {filteredLeaderboard.map((entry, index) => (
                      <motion.div
                        key={entry.user.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                      >
                        <LeaderboardCard
                          entry={entry}
                          currentUserId="current_user"
                        />
                      </motion.div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </motion.div>

        {/* Top 3 Podium */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8"
        >
          <Card className="lyt-card">
            <CardHeader>
              <CardTitle className="text-xl font-semibold text-slate-800 text-center">
                🏆 Top 3 Eco Champions 🏆
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex justify-center items-end gap-4">
                {/* 2nd Place */}
                {filteredLeaderboard[1] && (
                  <motion.div
                    className="flex flex-col items-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-white text-xl font-bold mb-2">
                      {filteredLeaderboard[1].user.name.charAt(0)}
                    </div>
                    <Medal className="h-8 w-8 text-gray-400 mb-2" />
                    <h3 className="font-semibold text-slate-800">{filteredLeaderboard[1].user.name}</h3>
                    <p className="text-sm text-slate-600">{filteredLeaderboard[1].ecoPoints} points</p>
                  </motion.div>
                )}

                {/* 1st Place */}
                {filteredLeaderboard[0] && (
                  <motion.div
                    className="flex flex-col items-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center text-white text-2xl font-bold mb-2">
                      {filteredLeaderboard[0].user.name.charAt(0)}
                    </div>
                    <Trophy className="h-10 w-10 text-yellow-500 mb-2" />
                    <h3 className="font-semibold text-slate-800">{filteredLeaderboard[0].user.name}</h3>
                    <p className="text-sm text-slate-600">{filteredLeaderboard[0].ecoPoints} points</p>
                  </motion.div>
                )}

                {/* 3rd Place */}
                {filteredLeaderboard[2] && (
                  <motion.div
                    className="flex flex-col items-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-600 to-amber-700 flex items-center justify-center text-white text-xl font-bold mb-2">
                      {filteredLeaderboard[2].user.name.charAt(0)}
                    </div>
                    <Award className="h-8 w-8 text-amber-600 mb-2" />
                    <h3 className="font-semibold text-slate-800">{filteredLeaderboard[2].user.name}</h3>
                    <p className="text-sm text-slate-600">{filteredLeaderboard[2].ecoPoints} points</p>
                  </motion.div>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
