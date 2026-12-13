import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WorkoutService } from '../../core/services/workout.service';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { IconComponent } from '../../shared/components/icon/icon';
import { WorkoutCardComponent } from '../../shared/components/workout-card/workout-card';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state';
import { formatClock } from '../../core/utils/date.utils';

@Component({
  selector: 'app-workout-details-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconComponent, WorkoutCardComponent, EmptyStateComponent],
  templateUrl: './workout-details.html',
  styleUrl: './workout-details.scss',
})
export class WorkoutDetailsPage {
  protected readonly id = input<string>('');
  private readonly workoutService = inject(WorkoutService);
  private readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);

  readonly workout = computed(() => this.workoutService.getById(this.id()));
  readonly resolved = computed(() => {
    const workout = this.workout();
    return workout ? this.workoutService.resolveExercises(workout) : [];
  });
  readonly related = computed(() => {
    const workout = this.workout();
    return workout ? this.workoutService.related(workout, 3) : [];
  });
  readonly premiumLocked = computed(
    () => Boolean(this.workout()?.isPremium) && !this.auth.isPremium(),
  );

  readonly totalSets = computed(() =>
    this.resolved().reduce((sum, entry) => sum + entry.sets, 0),
  );

  readonly totalWork = computed(() =>
    this.resolved().reduce((sum, entry) => sum + entry.sets * entry.workSeconds, 0),
  );

  readonly totalRest = computed(() =>
    this.resolved().reduce(
      (sum, entry) => sum + Math.max(0, entry.sets - 1) * entry.restSeconds,
      0,
    ),
  );

  clock(seconds: number): string {
    return formatClock(seconds);
  }

  async share(): Promise<void> {
    const workout = this.workout();
    if (!workout) return;
    const url = `${window.location.origin}/workouts/${workout.id}`;
    try {
      await navigator.clipboard.writeText(url);
      this.toast.success('Workout link copied to your clipboard.');
    } catch {
      this.toast.info(url);
    }
  }
}
