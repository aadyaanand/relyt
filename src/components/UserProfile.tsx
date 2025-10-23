import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { motion } from 'framer-motion';
import { User, UserStats } from '@/types/user';
import { Star, TrendingUp, Calendar, Target } from 'lucide-react';

interface UserProfileProps {
  user: User;
  stats: UserStats;
}

const UserProfile: React.FC<UserProfileProps> = ({ user, stats }) => {
  const levelProgress = stats.levelProgress;
  const nextLevelPoints = Math.ceil((stats.level + 1) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="lyt-card">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white text-2xl font-bold">
              {user.name?.charAt(0) || 'U'}
            </div>
            <div>
              <CardTitle className="text-2xl text-slate-800">
                {user.name || 'Anonymous User'}
              </CardTitle>
              <div className="flex items-center gap-2 mt-1">
                {user.city && (
                  <Badge variant="outline" className="text-xs">
                    📍 {user.city}
                  </Badge>
                )}
                {user.school && (
                  <Badge variant="outline" className="text-xs">
                    🏫 {user.school}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Level Progress */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  Level {stats.level}
                </h3>
                <span className="text-sm text-slate-600">
                  {stats.totalEcoPoints} / {nextLevelPoints} points
                </span>
              </div>
              <Progress value={levelProgress} className="h-3 mb-2" />
              <p className="text-xs text-slate-500">
                {nextLevelPoints - stats.totalEcoPoints} points to next level
              </p>
            </div>

            {/* Current Streak */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-orange-500" />
                  Current Streak
                </h3>
                <span className="text-sm text-slate-600">
                  {stats.longestStreak} days best
                </span>
              </div>
              <div className="text-3xl font-bold text-orange-600 mb-1">
                {stats.currentStreak}
              </div>
              <p className="text-xs text-slate-500">
                days in a row
              </p>
            </div>

            {/* Achievements */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                  <Target className="h-5 w-5 text-purple-500" />
                  Achievements
                </h3>
                <span className="text-sm text-slate-600">
                  {stats.achievementsUnlocked}/{stats.totalAchievements}
                </span>
              </div>
              <div className="text-3xl font-bold text-purple-600 mb-1">
                {Math.round((stats.achievementsUnlocked / stats.totalAchievements) * 100)}%
              </div>
              <p className="text-xs text-slate-500">
                completion rate
              </p>
            </div>

            {/* Member Since */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-slate-800 flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-blue-500" />
                  Member Since
                </h3>
              </div>
              <div className="text-lg font-semibold text-blue-600 mb-1">
                {new Date(user.createdAt).toLocaleDateString('en-US', {
                  month: 'long',
                  year: 'numeric'
                })}
              </div>
              <p className="text-xs text-slate-500">
                {Math.floor((new Date().getTime() - new Date(user.createdAt).getTime()) / (1000 * 60 * 60 * 24))} days ago
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default UserProfile;
