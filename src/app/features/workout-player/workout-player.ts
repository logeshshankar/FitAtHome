import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  HostListener,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { WorkoutService } from '../../core/services/workout.service';
import { ProgressService } from '../../core/services/progress.service';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { AchievementBadge } from '../../models/progress.model';
import { PlayerExercise } from '../../models/workout.model';
import { formatClock, formatMinutes } from '../../core/utils/date.utils';
import { IconComponent } from '../../shared/components/icon/icon';
import { TimerComponent } from '../../shared/components/timer/timer';
import { ModalComponent } from '../../shared/components/modal/modal';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state';

type PhaseKind = 'prep' | 'work' | 'rest';

interface PlayerPhase {
  kind: PhaseKind;
  exerciseIndex: number;
  setIndex: number;
  totalSets: number;
  duration: number;
  title: string;
  subtitle: string;
  reps: string;
  image: string;
  cues: string[];
}

@Component({
  selector: 'app-workout-player-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    IconComponent,
    TimerComponent,
    ModalComponent,
    EmptyStateComponent,
  ],
  templateUrl: './workout-player.html',
  styleUrl: './workout-player.scss',
})
export class WorkoutPlayerPage {
  protected readonly id = input<string>('');
  private readonly workoutService = inject(WorkoutService);
  private readonly progress = inject(ProgressService);
  protected readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);
  private readonly destroyRef = inject(DestroyRef);

  readonly workout = computed(() => this.workoutService.getById(this.id()));
  readonly exercises = computed<PlayerExercise[]>(() => {
    const workout = this.workout();
    return workout ? this.workoutService.playerExercises(workout) : [];
  });

  readonly phases = computed<PlayerPhase[]>(() => {
    const workout = this.workout();
    const exercises = this.exercises();
    if (!workout || exercises.length === 0) return [];

    const list: PlayerPhase[] = [
      {
        kind: 'prep',
        exerciseIndex: 0,
        setIndex: 0,
        totalSets: 0,
        duration: 5,
        title: workout.title,
        subtitle: 'Get ready — your guided session starts in a moment',
        reps: `${exercises.length} exercises · ${workout.difficulty}`,
        image: workout.image,
        cues: ['Clear a mat-sized space', 'Keep water within reach', 'Move within a pain-free range'],
      },
    ];

    exercises.forEach((entry, exerciseIndex) => {
      for (let set = 1; set <= entry.sets; set += 1) {
        list.push({
          kind: 'work',
          exerciseIndex,
          setIndex: set,
          totalSets: entry.sets,
          duration: entry.workSeconds,
          title: entry.name,
          subtitle: `Set ${set} of ${entry.sets}`,
          reps: entry.reps,
          image: entry.image,
          cues: entry.postureTips.slice(0, 3),
        });

        const isLastSet = set === entry.sets;
        const nextEntry = exercises[exerciseIndex + 1];
        const isLastExercise = exerciseIndex === exercises.length - 1;

        if (!isLastSet && entry.restSeconds > 0) {
          list.push({
            kind: 'rest',
            exerciseIndex,
            setIndex: set,
            totalSets: entry.sets,
            duration: entry.restSeconds,
            title: 'Rest and reset',
            subtitle: `Up next: ${entry.name} · set ${set + 1}`,
            reps: 'Breathe slowly through your nose',
            image: entry.image,
            cues: ['Shake out your shoulders', 'Take a sip of water', 'Keep your breathing calm'],
          });
        }

        if (isLastSet && !isLastExercise && nextEntry && entry.restSeconds > 0) {
          list.push({
            kind: 'rest',
            exerciseIndex,
            setIndex: set,
            totalSets: entry.sets,
            duration: entry.restSeconds,
            title: 'Transition rest',
            subtitle: `Up next: ${nextEntry.name}`,
            reps: 'Reset your position',
            image: nextEntry.image,
            cues: ['Move calmly into position', 'Check your space', 'Adjust your clothing or mat'],
          });
        }
      }
    });

    return list;
  });

  readonly phaseIndex = signal(0);
  readonly remaining = signal(0);
  readonly running = signal(false);
  readonly started = signal(false);
  readonly finished = signal(false);
  readonly elapsed = signal(0);
  readonly soundOn = signal(true);
  readonly endOpen = signal(false);
  readonly newBadges = signal<AchievementBadge[]>([]);

  readonly phase = computed<PlayerPhase | null>(() => this.phases()[this.phaseIndex()] ?? null);
  readonly nextPhase = computed<PlayerPhase | null>(() => this.phases()[this.phaseIndex() + 1] ?? null);
  readonly totalDuration = computed(() =>
    this.phases().reduce((sum, phase) => sum + phase.duration, 0),
  );
  readonly totalSets = computed(
    () => this.phases().filter((phase) => phase.kind === 'work').length,
  );
  readonly overallPercent = computed(() => {
    const total = Math.max(1, this.totalDuration());
    return Math.min(100, Math.round((this.elapsed() / total) * 100));
  });
  readonly currentExerciseIndex = computed(() => this.phase()?.exerciseIndex ?? 0);
  readonly elapsedClock = computed(() => formatClock(this.elapsed()));
  readonly totalLabel = computed(() => formatMinutes(this.totalDuration() / 60));
  readonly sessionMinutes = computed(() => Math.max(1, Math.round(this.elapsed() / 60)));
  readonly phaseLabel = computed(() => {
    switch (this.phase()?.kind) {
      case 'prep':
        return 'Get ready';
      case 'rest':
        return 'Rest';
      default:
        return 'Working set';
    }
  });

  private ticker: ReturnType<typeof setInterval> | null = null;
  private lastWorkoutId = '';
  private recorded = false;

  constructor() {
    effect(() => {
      const workout = this.workout();
      const phases = this.phases();
      if (!workout) return;

      if (this.lastWorkoutId !== workout.id) {
        this.lastWorkoutId = workout.id;
        this.clearTicker();
        this.phaseIndex.set(0);
        this.remaining.set(phases[0]?.duration ?? 0);
        this.elapsed.set(0);
        this.running.set(false);
        this.started.set(false);
        this.finished.set(false);
        this.recorded = false;
        this.newBadges.set([]);
      }
    });

    this.destroyRef.onDestroy(() => this.clearTicker());
  }

  begin(): void {
    if (this.phases().length === 0) return;
    this.started.set(true);
    this.running.set(true);
    if (this.remaining() <= 0) {
      this.remaining.set(this.phases()[0].duration);
    }
    this.startTicker();
  }

  togglePause(): void {
    if (!this.started() || this.finished()) return;
    if (this.running()) {
      this.running.set(false);
      this.clearTicker();
    } else {
      this.running.set(true);
      this.startTicker();
    }
  }

  skip(): void {
    if (!this.started() || this.finished()) return;
    this.advance();
  }

  previous(): void {
    if (!this.started() || this.finished()) return;
    const index = this.phaseIndex();
    const previousIndex = index > 0 ? index - 1 : 0;
    const phase = this.phases()[previousIndex];
    if (!phase) return;
    this.phaseIndex.set(previousIndex);
    this.remaining.set(phase.duration);
    this.beep(phase.kind);
  }

  restart(): void {
    this.clearTicker();
    this.phaseIndex.set(0);
    this.remaining.set(this.phases()[0]?.duration ?? 0);
    this.elapsed.set(0);
    this.started.set(false);
    this.running.set(false);
    this.finished.set(false);
    this.recorded = false;
    this.newBadges.set([]);
  }

  jumpToExercise(index: number): void {
    if (!this.started() || this.finished()) return;
    const phaseIndex = this.phases().findIndex(
      (phase) => phase.kind === 'work' && phase.exerciseIndex === index,
    );
    if (phaseIndex < 0) return;
    const phase = this.phases()[phaseIndex];
    this.phaseIndex.set(phaseIndex);
    this.remaining.set(phase.duration);
  }

  exerciseStatus(index: number): 'done' | 'active' | 'upcoming' {
    const current = this.currentExerciseIndex();
    if (index < current) return 'done';
    if (index === current) return 'active';
    return 'upcoming';
  }

  requestEnd(): void {
    if (!this.started() || this.finished()) return;
    this.endOpen.set(true);
  }

  closeEnd(): void {
    this.endOpen.set(false);
  }

  endAndLog(): void {
    this.endOpen.set(false);
    this.finishSession();
  }

  toggleSound(): void {
    const next = !this.soundOn();
    this.soundOn.set(next);
    if (next) this.beep('work');
    this.toast.info(next ? 'Timer sounds on.' : 'Timer sounds muted.');
  }

  private startTicker(): void {
    this.clearTicker();
    this.ticker = setInterval(() => this.tick(), 1000);
  }

  private tick(): void {
    if (!this.running()) return;
    this.elapsed.update((value) => value + 1);

    const value = this.remaining();
    if (value > 1) {
      this.remaining.set(value - 1);
      return;
    }
    this.advance();
  }

  private advance(): void {
    const phases = this.phases();
    const nextIndex = this.phaseIndex() + 1;

    if (nextIndex >= phases.length) {
      this.finishSession();
      return;
    }

    this.phaseIndex.set(nextIndex);
    this.remaining.set(phases[nextIndex].duration);
    this.beep(phases[nextIndex].kind);
  }

  private finishSession(): void {
    this.clearTicker();
    this.running.set(false);
    this.finished.set(true);

    const workout = this.workout();
    if (!workout || this.recorded) return;

    const seconds = Math.max(60, this.elapsed());
    const result = this.progress.recordActivity({
      type: 'workout',
      refId: workout.id,
      title: workout.title,
      durationSeconds: seconds,
      calories: workout.calories,
      meta: `${this.exercises().length} exercises · ${workout.category}`,
    });
    this.recorded = true;
    this.newBadges.set(result.newBadges);

    this.toast.success(`${workout.title} logged — ${formatMinutes(seconds / 60)} of movement.`);
    for (const badge of result.newBadges) {
      this.toast.success(`Badge unlocked: ${badge.title}. ${badge.description}`);
    }
    this.beep('prep');
  }

  private clearTicker(): void {
    if (this.ticker) {
      clearInterval(this.ticker);
      this.ticker = null;
    }
  }

  private beep(kind: PhaseKind): void {
    if (!this.soundOn()) return;

    try {
      const AudioCtor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const context = new AudioCtor();
      const oscillator = context.createOscillator();
      const gain = context.createGain();

      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.frequency.value = kind === 'work' ? 880 : kind === 'rest' ? 494 : 660;
      gain.gain.setValueAtTime(0.06, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.25);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.26);
      oscillator.onended = () => void context.close();
    } catch {
      // Audio is a nice-to-have; timers continue if the browser blocks it.
    }
  }

  @HostListener('document:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if (!this.started() || this.finished()) return;
    const target = event.target as HTMLElement | null;
    if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

    if (event.code === 'Space') {
      event.preventDefault();
      this.togglePause();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.skip();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.previous();
    }
  }
}
