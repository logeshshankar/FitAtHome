import { Injectable } from '@angular/core';
import { EXERCISES } from '../data/exercises.data';
import {
  DIFFICULTIES,
  Difficulty,
  EXERCISE_CATEGORIES,
  Exercise,
  ExerciseCategory,
  ExerciseFilters,
} from '../../models/exercise.model';

@Injectable({ providedIn: 'root' })
export class ExerciseService {
  readonly all: Exercise[] = EXERCISES;
  readonly categories: ExerciseCategory[] = EXERCISE_CATEGORIES;
  readonly difficulties: Difficulty[] = DIFFICULTIES;

  getById(id: string): Exercise | undefined {
    return this.all.find((exercise) => exercise.id === id);
  }

  filter(filters: ExerciseFilters): Exercise[] {
    const query = filters.query.trim().toLowerCase();

    return this.all.filter((exercise) => {
      const matchesCategory =
        filters.category === 'All' || exercise.category === filters.category;
      const matchesDifficulty =
        filters.difficulty === 'All' || exercise.difficulty === filters.difficulty;
      const matchesQuery =
        !query ||
        exercise.name.toLowerCase().includes(query) ||
        exercise.targetMuscles.some((muscle) => muscle.toLowerCase().includes(query)) ||
        exercise.category.toLowerCase().includes(query);
      return matchesCategory && matchesDifficulty && matchesQuery;
    });
  }

  byCategory(category: ExerciseCategory): Exercise[] {
    return this.all.filter((exercise) => exercise.category === category);
  }

  search(query: string): Exercise[] {
    return this.filter({ category: 'All', difficulty: 'All', query });
  }

  categoryCount(category: ExerciseCategory): number {
    return this.all.filter((exercise) => exercise.category === category).length;
  }

  /** Returns the previous and next exercise within the same category. */
  neighbours(id: string): { previous: Exercise | null; next: Exercise | null } {
    const exercise = this.getById(id);
    if (!exercise) return { previous: null, next: null };

    const group = this.byCategory(exercise.category);
    const index = group.findIndex((item) => item.id === id);
    return {
      previous: index > 0 ? group[index - 1] : null,
      next: index >= 0 && index < group.length - 1 ? group[index + 1] : null,
    };
  }

  dailyPoseCandidates(): Exercise[] {
    return this.all.filter((exercise) => exercise.category !== 'Yoga & Stretching');
  }
}
