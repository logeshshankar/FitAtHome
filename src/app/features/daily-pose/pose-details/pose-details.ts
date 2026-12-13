import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  OnDestroy,
  computed,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExerciseService } from '../../../core/services/exercise.service';
import { DailyPoseService } from '../../../core/services/daily-pose.service';
import { ToastService } from '../../../core/services/toast.service';
import { IconComponent } from '../../../shared/components/icon/icon';
import { ModalComponent } from '../../../shared/components/modal/modal';
import { TimerComponent } from '../../../shared/components/timer/timer';
import { EmptyStateComponent } from '../../../shared/components/empty-state/empty-state';

@Component({
  selector: 'app-pose-details-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    IconComponent,
    ModalComponent,
    TimerComponent,
    EmptyStateComponent,
  ],
  templateUrl: './pose-details.html',
  styleUrl: './pose-details.scss',
})
export class PoseDetailsPage implements OnDestroy {
  protected readonly id = input<string>('');
  private readonly exercises = inject(ExerciseService);
  protected readonly poseService = inject(DailyPoseService);
  private readonly toast = inject(ToastService);
  private readonly destroyRef = inject(DestroyRef);

  readonly exercise = computed(() => this.exercises.getById(this.id()));
  readonly neighbours = computed(() =>
    this.exercise() ? this.exercises.neighbours(this.id()) : { previous: null, next: null },
  );
  readonly isTodayPose = computed(
    () => this.exercise()?.id === this.poseService.todayPose().id,
  );
  readonly completedToday = computed(
    () => this.isTodayPose() && this.poseService.isCompletedToday(),
  );
  readonly calories = computed(() => {
    const pose = this.exercise();
    if (!pose) return 0;
    return Math.max(2, Math.round(pose.caloriesPerMinute * (pose.durationSeconds / 60)));
  });

  readonly timerOpen = signal(false);
  readonly running = signal(false);
  readonly remaining = signal(0);
  readonly timerTotal = signal(0);

  private interval: ReturnType<typeof setInterval> | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => this.clearTimer());
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  openPractice(): void {
    const pose = this.exercise();
    if (!pose) return;
    this.timerTotal.set(pose.durationSeconds);
    this.remaining.set(pose.durationSeconds);
    this.running.set(false);
    this.timerOpen.set(true);
  }

  toggleTimer(): void {
    if (this.running()) {
      this.pauseTimer();
      return;
    }
    if (this.remaining() <= 0) {
      this.remaining.set(this.timerTotal());
    }
    this.running.set(true);
    this.interval = setInterval(() => {
      this.remaining.update((value) => {
        if (value <= 1) {
          this.pauseTimer();
          this.toast.success('Practice time complete. Log it below to keep your streak.');
          return 0;
        }
        return value - 1;
      });
    }, 1000);
  }

  resetTimer(): void {
    this.pauseTimer();
    this.remaining.set(this.timerTotal());
  }

  pauseTimer(): void {
    this.running.set(false);
    this.clearTimer();
  }

  closePractice(): void {
    this.pauseTimer();
    this.timerOpen.set(false);
  }

  complete(): void {
    const pose = this.exercise();
    if (!pose) return;

    const result = this.poseService.completePose(pose);
    if (result.alreadyCompleted) {
      this.toast.info('This pose is already logged for today.');
      return;
    }

    if (result.markedDaily) {
      this.toast.success(`Today’s pose logged — ${pose.name} complete. Streak protected.`);
    } else {
      this.toast.success(`${pose.name} practice logged.`);
    }

    for (const badge of result.newBadges) {
      this.toast.success(`Badge unlocked: ${badge.title}. ${badge.description}`);
    }
    this.closePractice();
  }

  async share(): Promise<void> {
    const pose = this.exercise();
    if (!pose) return;
    const url = `${window.location.origin}/daily-pose/${pose.id}`;
    try {
      await navigator.clipboard.writeText(url);
      this.toast.success('Pose link copied to your clipboard.');
    } catch {
      this.toast.info(url);
    }
  }

  private clearTimer(): void {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }
}
