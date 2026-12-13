export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type ExerciseCategory =
  | 'Upper Body'
  | 'Lower Body'
  | 'Core'
  | 'Full Body'
  | 'Yoga & Stretching';

export interface Exercise {
  id: string;
  name: string;
  category: ExerciseCategory;
  difficulty: Difficulty;
  image: string;
  summary: string;
  description: string;
  targetMuscles: string[];
  equipment: string[];
  durationSeconds: number;
  sets: number;
  reps: string;
  caloriesPerMinute: number;
  startingPosition: string;
  instructions: string[];
  postureTips: string[];
  breathing: string[];
  benefits: string[];
  commonMistakes: string[];
  modifications: string[];
  safety: string[];
}

export interface ExerciseFilters {
  category: ExerciseCategory | 'All';
  difficulty: Difficulty | 'All';
  query: string;
}

export const EXERCISE_CATEGORIES: ExerciseCategory[] = [
  'Upper Body',
  'Lower Body',
  'Core',
  'Full Body',
  'Yoga & Stretching',
];

export const DIFFICULTIES: Difficulty[] = ['Beginner', 'Intermediate', 'Advanced'];
