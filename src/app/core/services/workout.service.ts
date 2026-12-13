import { Injectable } from '@angular/core';
import { WORKOUTS } from '../data/workouts.data';
import { GOAL_WORKOUT_MAP } from '../data/content.data';
import { Exercise, Difficulty } from '../../models/exercise.model';
import {
  PlayerExercise,
  Workout,
  WorkoutCategory,
  WorkoutExercise,
  WorkoutFilters,
} from '../../models/workout.model';
import { ExerciseService } from './exercise.service';
import { FitnessGoal } from '../../models/user.model';

export interface ResolvedWorkoutExercise extends WorkoutExercise {
  exercise: Exercise;
}

@Injectable({ providedIn: 'root' })
export class WorkoutService {
  readonly all: Workout[] = WORKOUTS;

  constructor(private readonly exercises: ExerciseService) {}

  getById(id: string): Workout | undefined {
    return this.all.find((workout) => workout.id === id);
  }

  get featured(): Workout[] {
    return this.all.filter((workout) => workout.featured);
  }

  filter(filters: WorkoutFilters): Workout[] {
    const query = filters.query.trim().toLowerCase();

    const results = this.all.filter((workout) => {
      const matchesCategory = filters.category === 'All' || workout.category === filters.category;
      const matchesDifficulty =
        filters.difficulty === 'All' || workout.difficulty === filters.difficulty;
      const matchesQuery =
        !query ||
        workout.title.toLowerCase().includes(query) ||
        workout.category.toLowerCase().includes(query) ||
        workout.description.toLowerCase().includes(query) ||
        workout.targetMuscles.some((muscle) => muscle.toLowerCase().includes(query));
      return matchesCategory && matchesDifficulty && matchesQuery;
    });

    switch (filters.sort) {
      case 'duration-asc':
        return results.sort((a, b) => a.durationMinutes - b.durationMinutes);
      case 'duration-desc':
        return results.sort((a, b) => b.durationMinutes - a.durationMinutes);
      default:
        return results.sort(
          (a, b) => Number(b.featured) - Number(a.featured) || a.durationMinutes - b.durationMinutes,
        );
    }
  }

  byCategory(category: WorkoutCategory): Workout[] {
    return this.all.filter((workout) => workout.category === category);
  }

  resolveExercises(workout: Workout): ResolvedWorkoutExercise[] {
    return workout.exercises
      .map((entry) => {
        const exercise = this.exercises.getById(entry.exerciseId);
        return exercise ? { ...entry, exercise } : null;
      })
      .filter((entry): entry is ResolvedWorkoutExercise => entry !== null);
  }

  playerExercises(workout: Workout): PlayerExercise[] {
    return this.resolveExercises(workout).map((entry, index) => ({
      ...entry,
      name: entry.exercise.name,
      image: entry.exercise.image,
      summary: entry.exercise.summary,
      postureTips: entry.exercise.postureTips,
      exerciseNumber: index + 1,
    }));
  }

  related(workout: Workout, limit = 3): Workout[] {
    const sameCategory = this.all.filter(
      (item) => item.id !== workout.id && item.category === workout.category,
    );
    const fallback = this.all.filter(
      (item) => item.id !== workout.id && item.category !== workout.category,
    );
    return [...sameCategory, ...fallback].slice(0, limit);
  }

  recommendedForGoal(goal: FitnessGoal, limit = 3): Workout[] {
    const ids = GOAL_WORKOUT_MAP[goal] ?? [];
    const matched = ids
      .map((id) => this.getById(id))
      .filter((workout): workout is Workout => workout !== undefined);

    return matched.length >= limit ? matched.slice(0, limit) : [...matched, ...this.all].slice(0, limit);
  }

  difficultyCount(difficulty: Difficulty): number {
    return this.all.filter((workout) => workout.difficulty === difficulty).length;
  }
}
