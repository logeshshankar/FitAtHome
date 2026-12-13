import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExerciseService } from '../../core/services/exercise.service';
import { DailyPoseService } from '../../core/services/daily-pose.service';
import { ToastService } from '../../core/services/toast.service';
import { Difficulty, ExerciseCategory } from '../../models/exercise.model';
import { formatDate } from '../../core/utils/date.utils';
import { IconComponent } from '../../shared/components/icon/icon';
import { PoseCardComponent } from '../../shared/components/pose-card/pose-card';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-daily-pose-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconComponent, PoseCardComponent, RevealDirective],
  templateUrl: './daily-pose.html',
  styleUrl: './daily-pose.scss',
})
export class DailyPosePage {
  protected readonly exercises = inject(ExerciseService);
  private readonly poseService = inject(DailyPoseService);
  private readonly toast = inject(ToastService);

  readonly todayPose = this.poseService.todayPose;
  readonly week = this.poseService.week;
  readonly upcoming = this.poseService.upcoming;
  readonly streak = this.poseService.streak;
  readonly totalCompleted = this.poseService.totalCompleted;
  readonly isCompleted = this.poseService.isCompletedToday;
  readonly weekCompleted = this.poseService.weekCompleted;

  readonly categories = this.exercises.categories;
  readonly difficulties = this.exercises.difficulties;

  readonly query = signal('');
  readonly category = signal<ExerciseCategory | 'All'>('All');
  readonly difficulty = signal<Difficulty | 'All'>('All');

  readonly todayLabel = formatDate(new Date(), {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  readonly calories = computed(() =>
    Math.max(
      2,
      Math.round(this.todayPose().caloriesPerMinute * (this.todayPose().durationSeconds / 60)),
    ),
  );

  readonly muscles = computed(() => this.todayPose().targetMuscles.slice(0, 3).join(' · '));

  readonly filtered = computed(() =>
    this.exercises.filter({
      query: this.query(),
      category: this.category(),
      difficulty: this.difficulty(),
    }),
  );

  readonly resultLabel = computed(() => {
    const count = this.filtered().length;
    return `${count} ${count === 1 ? 'movement' : 'movements'}`;
  });

  setQuery(value: string): void {
    this.query.set(value);
  }

  setCategory(category: ExerciseCategory | 'All'): void {
    this.category.set(category);
  }

  setDifficulty(difficulty: Difficulty | 'All'): void {
    this.difficulty.set(difficulty);
  }

  completeToday(): void {
    const result = this.poseService.completeToday();
    if (result.alreadyCompleted) {
      this.toast.info('Today’s pose is already logged. Come back tomorrow for a new one.');
      return;
    }

    this.toast.success(`Today’s pose logged — ${result.completion.exerciseName} complete.`);
    for (const badge of result.newBadges) {
      this.toast.success(`Badge unlocked: ${badge.title}. ${badge.description}`);
    }
  }
}
