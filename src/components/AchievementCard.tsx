import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { motion } from 'framer-motion';
import { Achievement, UserStats } from '@/types/user';

interface AchievementCardProps {
  achievement: Achievement;
  userStats: UserStats;
  isUnlocked: boolean;
  progress?: number;
}

const AchievementCard: React.FC<AchievementCardProps> = ({
  achievement,
  userStats,
  isUnlocked,
  progress = 0,
}) => {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'tracking':
        return 'bg-blue-100 text-blue-700';
      case 'recycling':
        return 'bg-green-100 text-green-700';
      case 'community':
        return 'bg-purple-100 text-purple-700';
      case 'environment':
        return 'bg-emerald-100 text-emerald-700';
      case 'special':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card className={`lyt-card ${isUnlocked ? 'border-green-200' : 'border-gray-200'}`}>
        <CardContent className="p-4">
          <div className="flex items-start gap-4">
            <div className={`text-4xl ${isUnlocked ? '' : 'opacity-50 grayscale'}`}>
              {achievement.badgeIcon}
            </div>
            <div className="flex-grow">
              <div className="flex items-center justify-between mb-2">
                <h3 className={`font-semibold ${isUnlocked ? 'text-slate-800' : 'text-slate-500'}`}>
                  {achievement.name}
                </h3>
                <Badge className={getCategoryColor(achievement.category)}>
                  {achievement.category}
                </Badge>
              </div>
              <p className={`text-sm mb-3 ${isUnlocked ? 'text-slate-600' : 'text-slate-500'}`}>
                {achievement.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">
                    +{achievement.ecoPointsReward} points
                  </span>
                </div>
                {!isUnlocked && (
                  <div className="flex items-center gap-2">
                    <Progress value={progress} className="w-20 h-2" />
                    <span className="text-xs text-slate-500">
                      {Math.round(progress)}%
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default AchievementCard;
