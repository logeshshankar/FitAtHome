import { Difficulty } from './exercise.model';

export type WorkoutCategory =
  | 'Weight Loss'
  | 'Muscle Building'
  | 'Beginner Fitness'
  | 'HIIT'
  | 'Strength Training'
  | 'Yoga & Flexibility'
  | 'Full Body'
  | 'Core Training';

export interface WorkoutExercise {
  exerciseId: string;
  sets: number;
  reps: string;
  /** Seconds spent working per set. */
  workSeconds: number;
  /** Seconds of rest between sets. */
  restSeconds: number;
}

export interface Workout {
  id: string;
  title: string;
  category: WorkoutCategory;
  difficulty: Difficulty;
  image: string;
  description: string;
  durationMinutes: number;
  calories: number;
  targetMuscles: string[];
  equipment: string[];
  benefits: string[];
  modifications: string[];
  exercises: WorkoutExercise[];
  isPremium: boolean;
  featured: boolean;
}

export interface WorkoutFilters {
  query: string;
  category: WorkoutCategory | 'All';
  difficulty: Difficulty | 'All';
  sort: 'recommended' | 'duration-asc' | 'duration-desc';
}

export const WORKOUT_CATEGORIES: WorkoutCategory[] = [
  'Weight Loss',
  'Muscle Building',
  'Beginner Fitness',
  'HIIT',
  'Strength Training',
  'Yoga & Flexibility',
  'Full Body',
  'Core Training',
];

export interface PlayerExercise extends WorkoutExercise {
  name: string;
  image: string;
  summary: string;
  postureTips: string[];
  exerciseNumber: number;
}
