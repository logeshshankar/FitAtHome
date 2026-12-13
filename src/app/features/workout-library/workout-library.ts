import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { WorkoutService } from '../../core/services/workout.service';
import {
  DIFFICULTIES,
  Difficulty,
} from '../../models/exercise.model';
import {
  WORKOUT_CATEGORIES,
  WorkoutCategory,
} from '../../models/workout.model';
import { IconComponent } from '../../shared/components/icon/icon';
import { WorkoutCardComponent } from '../../shared/components/workout-card/workout-card';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-workout-library-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconComponent, WorkoutCardComponent, RevealDirective],
  templateUrl: './workout-library.html',
  styleUrl: './workout-library.scss',
})
export class WorkoutLibraryPage {
  private readonly workoutService = inject(WorkoutService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly categories = WORKOUT_CATEGORIES;
  readonly difficulties = DIFFICULTIES;

  readonly query = signal('');
  readonly category = signal<WorkoutCategory | 'All'>('All');
  readonly difficulty = signal<Difficulty | 'All'>('All');
  readonly sort = signal<'recommended' | 'duration-asc' | 'duration-desc'>('recommended');

  readonly total = this.workoutService.all.length;
  readonly featured = this.workoutService.featured;

  readonly results = computed(() =>
    this.workoutService.filter({
      query: this.query(),
      category: this.category(),
      difficulty: this.difficulty(),
      sort: this.sort(),
    }),
  );

  readonly resultLabel = computed(() => {
    const count = this.results().length;
    return `${count} ${count === 1 ? 'workout' : 'workouts'}`;
  });

  readonly hasFilters = computed(
    () =>
      this.query().length > 0 ||
      this.category() !== 'All' ||
      this.difficulty() !== 'All',
  );

  constructor() {
    const initial = this.route.snapshot.queryParamMap.get('category');
    if (initial && (WORKOUT_CATEGORIES as string[]).includes(initial)) {
      this.category.set(initial as WorkoutCategory);
    }
  }

  setQuery(value: string): void {
    this.query.set(value);
  }

  setCategory(category: WorkoutCategory | 'All'): void {
    this.category.set(category);
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: category === 'All' ? {} : { category },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }

  setDifficulty(difficulty: Difficulty | 'All'): void {
    this.difficulty.set(difficulty);
  }

  setSort(sort: string): void {
    this.sort.set(sort as 'recommended' | 'duration-asc' | 'duration-desc');
  }

  clearFilters(): void {
    this.query.set('');
    this.difficulty.set('All');
    this.category.set('All');
    this.sort.set('recommended');
    void this.router.navigate([], { relativeTo: this.route, queryParams: {} });
  }
}
