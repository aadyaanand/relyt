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
    if (rank === 1) return 'bg-yellow-50 border-yellow-200';
    if (rank === 2) return 'bg-gray-50 border-gray-200';
    if (rank === 3) return 'bg-amber-50 border-amber-200';
    return 'bg-white border-slate-200';
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Card className={`lyt-card ${getRankColor(entry.rank)} ${isCurrentUser ? 'ring-2 ring-green-500' : ''}`}>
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
                <h3 className={`font-semibold ${isCurrentUser ? 'text-green-700' : 'text-slate-800'}`}>
                  {entry.user.name || 'Anonymous User'}
                </h3>
                {isCurrentUser && (
                  <Badge className="bg-green-100 text-green-700">You</Badge>
                )}
              </div>
              
              <div className="flex items-center gap-4 text-sm text-slate-600">
                {entry.user.city && (
                  <span>📍 {entry.user.city}</span>
                )}
                {entry.user.school && (
                  <span>🏫 {entry.user.school}</span>
                )}
              </div>
            </div>
            
            <div className="flex-shrink-0 text-right">
              <div className="text-2xl font-bold text-green-600">
                {entry.ecoPoints.toLocaleString()}
              </div>
              <div className="text-xs text-slate-500">
                {entry.batteriesTracked} tracked
              </div>
              <div className="text-xs text-slate-500">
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
