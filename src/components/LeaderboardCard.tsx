import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { LeaderboardEntry } from '@/types/user';
import { Trophy, Medal, Award } from 'lucide-react';

interface LeaderboardCardProps {
  entry: LeaderboardEntry;
  currentUserId?: string;
}

const LeaderboardCard: React.FC<LeaderboardCardProps> = ({
  entry,
  currentUserId,
}) => {
  const isCurrentUser = currentUserId === entry.user.id;
  
  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-6 w-6 text-yellow-500" />;
    if (rank === 2) return <Medal className="h-6 w-6 text-gray-400" />;
    if (rank === 3) return <Award className="h-6 w-6 text-amber-600" />;
    return <span className="text-lg font-bold text-slate-600">#{rank}</span>;
  };

  const getRankColor = (rank: number) => {
    // Dark theme tints per rank
    if (rank === 1) return 'border-amber-400/40 bg-amber-500/10';
    if (rank === 2) return 'border-gray-400/40 bg-gray-500/10';
    if (rank === 3) return 'border-yellow-600/40 bg-yellow-600/10';
    return 'border-border-dark bg-dark-bg-secondary';
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card className={`ly-card ${getRankColor(entry.rank)} ${isCurrentUser ? 'ring-2 ring-accent-healthy/60' : ''}`}>
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <div className="flex-shrink-0">
              {getRankIcon(entry.rank)}
            </div>
            
            <div className="flex-shrink-0">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center text-white font-bold">
                {entry.user.name?.charAt(0) || 'U'}
              </div>
            </div>
            
            <div className="flex-grow">
              <div className="flex items-center gap-2 mb-1">
                <h3 className={`font-semibold ${isCurrentUser ? 'text-accent-healthy' : 'text-text-primary'}`}>
                  {entry.user.name || 'Anonymous User'}
                </h3>
                {isCurrentUser && (
                  <Badge className="bg-accent-healthy/20 text-accent-healthy border border-accent-healthy/30">You</Badge>
                )}
              </div>
              
              <div className="flex items-center gap-4 text-sm text-text-secondary">
                {entry.user.city && (
                  <span>📍 {entry.user.city}</span>
                )}
                {entry.user.school && (
                  <span>🏫 {entry.user.school}</span>
                )}
                {entry.user.grade && (
                  <Badge variant="outline" className="text-xs border-accent-healthy/30 text-accent-healthy">
                    {entry.user.grade}
                  </Badge>
                )}
              </div>
            </div>
            
            <div className="flex-shrink-0 text-right">
              <div className="text-2xl font-bold text-accent-healthy">
                {entry.ecoPoints.toLocaleString()}
              </div>
              <div className="text-xs text-text-secondary">
                {entry.batteriesTracked} tracked
              </div>
              <div className="text-xs text-text-secondary">
                {entry.batteriesRecycled} recycled
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default LeaderboardCard;
