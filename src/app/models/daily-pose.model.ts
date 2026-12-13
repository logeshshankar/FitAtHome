import { Exercise } from './exercise.model';

export interface DayPose {
  date: Date;
  dateKey: string;
  dayLabel: string;
  dayShort: string;
  pose: Exercise;
  isToday: boolean;
  isCompleted: boolean;
  isPast: boolean;
}

export interface PoseCompletion {
  dateKey: string;
  exerciseId: string;
  exerciseName: string;
  completedAt: string;
  durationSeconds: number;
  calories: number;
}
