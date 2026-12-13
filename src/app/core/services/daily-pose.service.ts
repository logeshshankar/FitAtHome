import { Injectable, computed, signal } from '@angular/core';
import { DayPose, PoseCompletion } from '../../models/daily-pose.model';
import { AchievementBadge } from '../../models/progress.model';
import { Exercise } from '../../models/exercise.model';
import {
  addDays,
  dateKey,
  formatDate,
  startOfDay,
  startOfWeekMonday,
} from '../utils/date.utils';
import { ExerciseService } from './exercise.service';
import { ProgressService } from './progress.service';
import { StorageService } from './storage.service';

const COMPLETIONS_KEY = 'pose-completions';

/** Deterministic weekly schedule, Monday first — the signature daily pose list. */
const DAILY_SCHEDULE = [
  'push-ups',
  'squats',
  'plank',
  'lunges',
  'mountain-climbers',
  'glute-bridges',
  'childs-pose',
];

@Injectable({ providedIn: 'root' })
export class DailyPoseService {
  private readonly exercises: ExerciseService;
  private readonly progress: ProgressService;
  private readonly storage: StorageService;

  readonly completions = signal<Record<string, PoseCompletion>>({});

  readonly todayPose = computed(() => this.poseForDate(new Date()));
  readonly today = computed(() => new Date());
  readonly todayCompletion = computed(() => {
    const pose = this.todayPose();
    return pose ? this.completions()[dateKey(new Date())] : undefined;
  });
  readonly isCompletedToday = computed(() => Boolean(this.todayCompletion()));
  readonly week = computed<DayPose[]>(() => this.buildWeek(new Date()));
  readonly weekCompleted = computed(() => this.week().filter((day) => day.isCompleted).length);
  readonly streak = computed(() => this.currentStreak(Object.keys(this.completions())));
  readonly totalCompleted = computed(() => Object.keys(this.completions()).length);
  readonly recent = computed(() =>
    Object.values(this.completions()).sort((a, b) =>
      b.completedAt.localeCompare(a.completedAt),
    ),
  );
  readonly upcoming = computed<DayPose[]>(() => {
    const today = startOfDay(new Date());
    return Array.from({ length: 6 }, (_, index) => {
      const date = addDays(today, index + 1);
      const pose = this.poseForDate(date);
      const key = dateKey(date);
      return {
        date,
        dateKey: key,
        dayLabel: formatDate(date, { weekday: 'long' }),
        dayShort: formatDate(date, { weekday: 'short' }),
        pose,
        isToday: false,
        isCompleted: Boolean(this.completions()[key]),
        isPast: false,
      };
    });
  });

  constructor(
    exercises: ExerciseService,
    progress: ProgressService,
    storage: StorageService,
  ) {
    this.exercises = exercises;
    this.progress = progress;
    this.storage = storage;
    this.completions.set(this.storage.read<Record<string, PoseCompletion>>(COMPLETIONS_KEY, {}));
  }

  poseForDate(date: Date): Exercise {
    const index = (date.getDay() + 6) % 7;
    const id = DAILY_SCHEDULE[index];
    const match = this.exercises.getById(id);
    return match ?? this.exercises.all[0];
  }

  dateLabel(date: Date): string {
    return formatDate(date, { weekday: 'long', month: 'long', day: 'numeric' });
  }

  completeToday(): {
    completion: PoseCompletion;
    newBadges: AchievementBadge[];
    alreadyCompleted: boolean;
  } {
    const pose = this.todayPose();
    const key = dateKey(new Date());
    const existing = this.completions()[key];

    if (existing) {
      return { completion: existing, newBadges: [], alreadyCompleted: true };
    }

    const calories = Math.max(2, Math.round(pose.caloriesPerMinute * (pose.durationSeconds / 60)));
    const result = this.progress.recordActivity({
      type: 'pose',
      refId: pose.id,
      title: `Daily Pose · ${pose.name}`,
      durationSeconds: pose.durationSeconds,
      calories,
      meta: `Completed on ${this.dateLabel(new Date())}`,
    });

    const completion: PoseCompletion = {
      dateKey: key,
      exerciseId: pose.id,
      exerciseName: pose.name,
      completedAt: result.record.completedAt,
      durationSeconds: pose.durationSeconds,
      calories,
    };

    this.saveCompletions({ ...this.completions(), [key]: completion });
    return { completion, newBadges: result.newBadges, alreadyCompleted: false };
  }

  completePose(exercise: Exercise): {
    newBadges: AchievementBadge[];
    markedDaily: boolean;
    alreadyCompleted: boolean;
  } {
    const isTodayPose = this.todayPose().id === exercise.id;
    if (isTodayPose) {
      const result = this.completeToday();
      return {
        newBadges: result.newBadges,
        markedDaily: true,
        alreadyCompleted: result.alreadyCompleted,
      };
    }

    const calories = Math.max(2, Math.round(exercise.caloriesPerMinute * (exercise.durationSeconds / 60)));
    const result = this.progress.recordActivity({
      type: 'pose',
      refId: exercise.id,
      title: `Pose practice · ${exercise.name}`,
      durationSeconds: exercise.durationSeconds,
      calories,
      meta: 'Practice session',
    });
    return { newBadges: result.newBadges, markedDaily: false, alreadyCompleted: false };
  }

  private buildWeek(reference: Date): DayPose[] {
    const start = startOfWeekMonday(reference);
    const todayKey = dateKey(new Date());

    return Array.from({ length: 7 }, (_, index) => {
      const date = addDays(start, index);
      const key = dateKey(date);
      return {
        date,
        dateKey: key,
        dayLabel: formatDate(date, { weekday: 'long' }),
        dayShort: formatDate(date, { weekday: 'short' }),
        pose: this.poseForDate(date),
        isToday: key === todayKey,
        isCompleted: Boolean(this.completions()[key]),
        isPast: key < todayKey,
      };
    });
  }

  private currentStreak(keys: string[]): number {
    const dates = new Set(keys);
    let cursor = startOfDay(new Date());
    if (!dates.has(dateKey(cursor))) {
      cursor = addDays(cursor, -1);
    }

    let streak = 0;
    while (dates.has(dateKey(cursor))) {
      streak += 1;
      cursor = addDays(cursor, -1);
    }
    return streak;
  }

  private saveCompletions(completions: Record<string, PoseCompletion>): void {
    this.completions.set(completions);
    this.storage.write(COMPLETIONS_KEY, completions);
  }
}
