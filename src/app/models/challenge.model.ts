import { Difficulty } from './exercise.model';

export type ChallengeMode = 'reps' | 'time';

export interface Challenge {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  exerciseId: string;
  mode: ChallengeMode;
  target: number;
  targetLabel: string;
  sets: number;
  durationSeconds: number;
  calories: number;
  difficulty: Difficulty;
  badgeId: string;
  badgeLabel: string;
  modifications: string[];
  tips: string[];
}

export interface ChallengeCompletion {
  dateKey: string;
  challengeId: string;
  title: string;
  completedAt: string;
  durationSeconds: number;
  calories: number;
  badgeId: string;
}
