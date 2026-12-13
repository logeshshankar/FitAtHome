import { Injectable, computed, signal } from '@angular/core';
import { CHALLENGES } from '../data/challenges.data';
import { Challenge, ChallengeCompletion } from '../../models/challenge.model';
import { AchievementBadge } from '../../models/progress.model';
import {
  addDays,
  dateKey,
  dayOfYear,
  formatDate,
  startOfDay,
} from '../utils/date.utils';
import { ProgressService } from './progress.service';
import { StorageService } from './storage.service';

const COMPLETIONS_KEY = 'challenge-completions';

export interface ChallengeDayStatus {
  date: Date;
  dateKey: string;
  dayShort: string;
  challenge: Challenge;
  completed: boolean;
  isToday: boolean;
}

@Injectable({ providedIn: 'root' })
export class ChallengeService {
  private readonly progress: ProgressService;
  private readonly storage: StorageService;

  readonly all: Challenge[] = CHALLENGES;
  readonly completions = signal<Record<string, ChallengeCompletion>>({});
  readonly todayChallenge = computed(() => this.challengeForDate(new Date()));
  readonly todayCompletion = computed(() => this.completions()[dateKey(new Date())]);
  readonly isCompletedToday = computed(() => Boolean(this.todayCompletion()));
  readonly streak = computed(() => this.currentStreak(Object.keys(this.completions())));
  readonly completedCount = computed(() => Object.keys(this.completions()).length);
  readonly recent = computed(() =>
    Object.values(this.completions()).sort((a, b) => b.completedAt.localeCompare(a.completedAt)),
  );
  readonly week = computed<ChallengeDayStatus[]>(() => {
    const today = startOfDay(new Date());
    const todayKey = dateKey(today);
    return Array.from({ length: 7 }, (_, index) => {
      const date = addDays(today, index - 6);
      const key = dateKey(date);
      return {
        date,
        dateKey: key,
        dayShort: formatDate(date, { weekday: 'narrow' }),
        challenge: this.challengeForDate(date),
        completed: Boolean(this.completions()[key]),
        isToday: key === todayKey,
      };
    });
  });

  constructor(progress: ProgressService, storage: StorageService) {
    this.progress = progress;
    this.storage = storage;
    this.completions.set(
      this.storage.read<Record<string, ChallengeCompletion>>(COMPLETIONS_KEY, {}),
    );
  }

  challengeForDate(date: Date): Challenge {
    const seed = dayOfYear(date) + date.getFullYear() * 7;
    return this.all[seed % this.all.length];
  }

  completeToday(actualSeconds?: number): {
    completion: ChallengeCompletion;
    newBadges: AchievementBadge[];
    alreadyCompleted: boolean;
  } {
    const challenge = this.todayChallenge();
    const key = dateKey(new Date());
    const existing = this.completions()[key];
    if (existing) {
      return { completion: existing, newBadges: [], alreadyCompleted: true };
    }

    const seconds = actualSeconds ?? challenge.durationSeconds;
    const result = this.progress.recordActivity({
      type: 'challenge',
      refId: challenge.id,
      title: challenge.title,
      durationSeconds: seconds,
      calories: challenge.calories,
      meta: `Daily challenge · ${challenge.badgeLabel}`,
    });

    const completion: ChallengeCompletion = {
      dateKey: key,
      challengeId: challenge.id,
      title: challenge.title,
      completedAt: result.record.completedAt,
      durationSeconds: seconds,
      calories: challenge.calories,
      badgeId: challenge.badgeId,
    };

    this.saveCompletions({ ...this.completions(), [key]: completion });
    return { completion, newBadges: result.newBadges, alreadyCompleted: false };
  }

  private currentStreak(keys: string[]): number {
    const dates = new Set(keys);
    let cursor = startOfDay(new Date());
    if (!dates.has(dateKey(cursor))) cursor = addDays(cursor, -1);

    let streak = 0;
    while (dates.has(dateKey(cursor))) {
      streak += 1;
      cursor = addDays(cursor, -1);
    }
    return streak;
  }

  private saveCompletions(completions: Record<string, ChallengeCompletion>): void {
    this.completions.set(completions);
    this.storage.write(COMPLETIONS_KEY, completions);
  }
}
