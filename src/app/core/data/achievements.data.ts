import { AchievementBadge, DailyActivity } from '../../models/progress.model';
import { dateKey, startOfDay, addDays } from '../utils/date.utils';

export const ACHIEVEMENT_BADGES: AchievementBadge[] = [
  {
    id: 'first-workout',
    title: 'First Rep',
    description: 'Complete your first guided workout.',
    icon: 'dumbbell',
    accent: 'lime',
    target: 1,
    metric: 'workouts',
  },
  {
    id: 'streak-3',
    title: 'Three in a Row',
    description: 'Train on three consecutive days.',
    icon: 'flame',
    accent: 'lime',
    target: 3,
    metric: 'streak',
  },
  {
    id: 'streak-7',
    title: 'Week Warrior',
    description: 'Keep a seven-day activity streak.',
    icon: 'zap',
    accent: 'dark',
    target: 7,
    metric: 'streak',
  },
  {
    id: 'workout-10',
    title: 'Ten Strong',
    description: 'Complete ten guided workouts.',
    icon: 'trophy',
    accent: 'sand',
    target: 10,
    metric: 'workouts',
  },
  {
    id: 'minutes-250',
    title: '250 Club',
    description: 'Log 250 minutes of intentional movement.',
    icon: 'clock',
    accent: 'dark',
    target: 250,
    metric: 'minutes',
  },
  {
    id: 'challenge-5',
    title: 'Challenger',
    description: 'Complete five daily challenges.',
    icon: 'target',
    accent: 'lime',
    target: 5,
    metric: 'challenges',
  },
  {
    id: 'pose-10',
    title: 'Pose Pro',
    description: 'Complete ten daily poses.',
    icon: 'sparkles',
    accent: 'sand',
    target: 10,
    metric: 'poses',
  },
  {
    id: 'workout-25',
    title: 'Habit Formed',
    description: 'Complete twenty-five guided workouts.',
    icon: 'medal',
    accent: 'lime',
    target: 25,
    metric: 'workouts',
  },
];

export interface SeedActivity {
  type: 'workout' | 'pose' | 'challenge';
  refId: string;
  title: string;
  daysAgo: number;
  minutes: number;
  calories: number;
}

/**
 * Demo history for the seeded demo account so the dashboard and charts have
 * something meaningful to show on a fresh browser.
 */
export const DEMO_HISTORY: SeedActivity[] = [
  { type: 'workout', refId: 'full-body-ignite', title: 'Full Body Ignite', daysAgo: 1, minutes: 22, calories: 240 },
  { type: 'pose', refId: 'lunges', title: 'Daily Pose · Lunges', daysAgo: 1, minutes: 3, calories: 18 },
  { type: 'challenge', refId: 'mountain-climbers-40', title: '40 Mountain Climbers Challenge', daysAgo: 2, minutes: 2, calories: 20 },
  { type: 'workout', refId: 'core-foundation', title: 'Core Foundation', daysAgo: 2, minutes: 15, calories: 120 },
  { type: 'workout', refId: 'lower-body-strength', title: 'Lower Body Strength', daysAgo: 3, minutes: 25, calories: 230 },
  { type: 'pose', refId: 'squats', title: 'Daily Pose · Squats', daysAgo: 4, minutes: 3, calories: 20 },
  { type: 'workout', refId: 'morning-yoga-flow', title: 'Morning Yoga Flow', daysAgo: 4, minutes: 18, calories: 90 },
  { type: 'workout', refId: 'beginner-bodyweight', title: 'Beginner Bodyweight', daysAgo: 6, minutes: 16, calories: 130 },
  { type: 'challenge', refId: 'plank-60', title: '1-Minute Plank Challenge', daysAgo: 6, minutes: 1, calories: 6 },
  { type: 'workout', refId: 'weight-loss-starter', title: 'Weight Loss Starter', daysAgo: 8, minutes: 20, calories: 190 },
  { type: 'pose', refId: 'plank', title: 'Daily Pose · Plank', daysAgo: 9, minutes: 2, calories: 9 },
  { type: 'workout', refId: 'total-body-strength', title: 'Total Body Strength', daysAgo: 11, minutes: 28, calories: 250 },
];

export function buildEmptyWeek(reference = new Date()): DailyActivity[] {
  const today = startOfDay(reference);
  return Array.from({ length: 7 }, (_, index) => {
    const date = addDays(today, index - 6);
    return {
      date,
      dateKey: dateKey(date),
      label: date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
      shortLabel: date.toLocaleDateString('en-US', { weekday: 'short' }),
      minutes: 0,
      calories: 0,
      activities: 0,
    };
  });
}
