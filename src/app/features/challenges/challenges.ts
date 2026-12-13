import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ChallengeService } from '../../core/services/challenge.service';
import { ProgressService } from '../../core/services/progress.service';
import { ToastService } from '../../core/services/toast.service';
import { Challenge } from '../../models/challenge.model';
import { EXERCISE_IMAGES, IMAGES } from '../../core/data/media.data';
import { formatClock } from '../../core/utils/date.utils';
import { ChallengeCardComponent } from '../../shared/components/challenge-card/challenge-card';
import { IconComponent } from '../../shared/components/icon/icon';
import { ModalComponent } from '../../shared/components/modal/modal';
import { TimerComponent } from '../../shared/components/timer/timer';

@Component({
  selector: 'app-challenges-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    IconComponent,
    ChallengeCardComponent,
    ModalComponent,
    TimerComponent,
  ],
  templateUrl: './challenges.html',
  styleUrl: './challenges.scss',
})
export class ChallengesPage {
  private readonly challengeService = inject(ChallengeService);
  private readonly progress = inject(ProgressService);
  private readonly toast = inject(ToastService);
  private readonly destroyRef = inject(DestroyRef);

  readonly today = this.challengeService.todayChallenge;
  readonly week = this.challengeService.week;
  readonly streak = this.challengeService.streak;
  readonly completedCount = this.challengeService.completedCount;
  readonly isCompletedToday = this.challengeService.isCompletedToday;
  readonly weekCompleted = computed(() => this.week().filter((day) => day.completed).length);
  readonly completedToday = computed(() => this.challengeService.todayCompletion());

  readonly library = computed<Challenge[]>(() => {
    const today = this.today();
    return [today, ...this.challengeService.all.filter((item) => item.id !== today.id)];
  });

  readonly challengeBadges = computed(() =>
    this.progress.badges().filter((item) => item.badge.metric === 'challenges'),
  );

  readonly todayClock = computed(() => formatClock(this.today().durationSeconds));
  readonly todayImage = computed(
    () => EXERCISE_IMAGES[this.today().exerciseId] ?? IMAGES.challenge,
  );

  readonly selected = signal<Challenge | null>(null);
  readonly modalOpen = signal(false);
  readonly running = signal(false);
  readonly remaining = signal(0);
  readonly timerDone = signal(false);

  private ticker: ReturnType<typeof setInterval> | null = null;

  constructor() {
    this.destroyRef.onDestroy(() => this.clearTicker());
  }

  readonly isSelectedToday = computed(
    () => this.selected()?.id === this.today().id,
  );

  readonly selectedCompleted = computed(
    () => this.isSelectedToday() && this.isCompletedToday(),
  );

  openChallenge(challenge: Challenge): void {
    this.selected.set(challenge);
    this.modalOpen.set(true);
    this.running.set(false);
    this.timerDone.set(false);
    this.remaining.set(challenge.durationSeconds);
    this.clearTicker();
  }

  closeChallenge(): void {
    this.clearTicker();
    this.running.set(false);
    this.modalOpen.set(false);
  }

  toggleTimer(): void {
    if (this.running()) {
      this.pauseTimer();
      return;
    }

    if (this.remaining() <= 0) {
      const challenge = this.selected();
      if (!challenge) return;
      this.remaining.set(challenge.durationSeconds);
      this.timerDone.set(false);
    }

    this.running.set(true);
    this.clearTicker();
    this.ticker = setInterval(() => {
      this.remaining.update((value) => {
        if (value <= 1) {
          this.clearTicker();
          this.running.set(false);
          this.timerDone.set(true);
          this.toast.success('Timer complete. Mark the challenge done to keep your streak.');
          return 0;
        }
        return value - 1;
      });
    }, 1000);
  }

  resetTimer(): void {
    const challenge = this.selected();
    if (!challenge) return;
    this.clearTicker();
    this.running.set(false);
    this.timerDone.set(false);
    this.remaining.set(challenge.durationSeconds);
  }

  completeSelected(): void {
    const challenge = this.selected();
    if (!challenge) return;

    if (!this.isSelectedToday()) {
      this.toast.info('Only today’s scheduled challenge counts towards your streak. Try today’s session first.');
      return;
    }

    const seconds = challenge.durationSeconds - this.remaining();
    const result = this.challengeService.completeToday(
      seconds > 0 ? seconds : challenge.durationSeconds,
    );

    if (result.alreadyCompleted) {
      this.toast.info('Today’s challenge is already complete. A fresh one arrives tomorrow.');
      return;
    }

    this.toast.success(`Challenge complete — ${challenge.title}. Streak protected.`);
    for (const badge of result.newBadges) {
      this.toast.success(`Badge unlocked: ${badge.title}. ${badge.description}`);
    }
    this.closeChallenge();
  }

  private pauseTimer(): void {
    this.running.set(false);
    this.clearTicker();
  }

  private clearTicker(): void {
    if (this.ticker) {
      clearInterval(this.ticker);
      this.ticker = null;
    }
  }
}
