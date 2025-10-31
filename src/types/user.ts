// User and gamification type definitions

export interface User {
  id: string
  name?: string | null
  email?: string | null
  image?: string | null
  ecoPoints: number
  city?: string | null
  school?: string | null
  community?: string | null
  createdAt: Date
  updatedAt: Date
}

export interface Achievement {
  id: string
  name: string
  description: string
  badgeIcon: string
  ecoPointsReward: number
  category: 'tracking' | 'recycling' | 'community' | 'environment' | 'special'
  requirement: number // Number needed to unlock (e.g., track 10 batteries)
  requirementType: 'batteries_tracked' | 'batteries_recycled' | 'points_earned' | 'locations_verified' | 'days_active'
}

export interface UserAchievement {
  id: string
  userId: string
  achievementId: string
  achievedAt: Date
  achievement: Achievement
}

export interface LeaderboardEntry {
  rank: number
  user: {
    id: string
    name: string
    image?: string | null
    city?: string | null
    school?: string | null
    grade?: string | null
  }
  ecoPoints: number
  batteriesTracked: number
  batteriesRecycled: number
}

export interface UserStats {
  totalBatteriesTracked: number
  totalBatteriesRecycled: number
  totalEcoPoints: number
  currentStreak: number
  longestStreak: number
  achievementsUnlocked: number
  totalAchievements: number
  level: number
  levelProgress: number
}
