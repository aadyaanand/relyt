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
    // Dark theme badge styles
    switch (category) {
      case 'tracking':
        return 'bg-accent-interaction/20 text-accent-interaction border border-accent-interaction/30';
      case 'recycling':
        return 'bg-accent-healthy/20 text-accent-healthy border border-accent-healthy/30';
      case 'community':
        return 'bg-purple-500/20 text-purple-300 border border-purple-500/30';
      case 'environment':
        return 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30';
      case 'special':
        return 'bg-amber-500/20 text-amber-300 border border-amber-500/30';
      default:
        return 'bg-border-dark/40 text-text-secondary border border-border-dark';
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card className={`ly-card ${isUnlocked ? 'border-accent-healthy/30' : 'border-border-dark'}`}>
        <CardContent className="p-4">
          <div className="flex items-start gap-4">
            <div className={`text-4xl ${isUnlocked ? '' : 'opacity-50 grayscale'}`}>
              {achievement.badgeIcon}
            </div>
            <div className="flex-grow">
              <div className="flex items-center justify-between mb-2">
                <h3 className={`font-semibold ${isUnlocked ? 'text-text-primary' : 'text-text-secondary'}`}>
                  {achievement.name}
                </h3>
                <Badge className={getCategoryColor(achievement.category)}>
                  {achievement.category}
                </Badge>
              </div>
              <p className={`text-sm mb-3 ${isUnlocked ? 'text-text-secondary' : 'text-text-secondary/80'}`}>
                {achievement.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-text-secondary">
                    +{achievement.ecoPointsReward} points
                  </span>
                </div>
                {!isUnlocked && (
                  <div className="flex items-center gap-2">
                    <Progress value={progress} className="w-20 h-2" />
                    <span className="text-xs text-text-secondary">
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
