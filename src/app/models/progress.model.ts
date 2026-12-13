import type { IconName } from '../shared/components/icon/icons';

export type ActivityType = 'workout' | 'pose' | 'challenge';

export interface ActivityRecord {
  id: string;
  type: ActivityType;
  refId: string;
  title: string;
  completedAt: string;
  durationSeconds: number;
  calories: number;
  meta?: string;
}

export interface DailyActivity {
  date: Date;
  dateKey: string;
  label: string;
  shortLabel: string;
  minutes: number;
  calories: number;
  activities: number;
}

export interface MonthlyActivity {
  label: string;
  fullLabel: string;
  monthKey: string;
  minutes: number;
  calories: number;
  activities: number;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  accent: 'lime' | 'dark' | 'sand';
  target: number;
  metric: 'workouts' | 'streak' | 'minutes' | 'challenges' | 'poses';
}

export interface BadgeProgress {
  badge: AchievementBadge;
  earned: boolean;
  progress: number;
}

export interface ProgressSummary {
  totalWorkouts: number;
  totalMinutes: number;
  totalCalories: number;
  currentStreak: number;
  bestStreak: number;
  completedPoses: number;
  completedChallenges: number;
  activeDays: number;
}

export interface NewActivityResult {
  record: ActivityRecord;
  newBadges: AchievementBadge[];
}
