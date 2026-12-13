import { Injectable, computed, signal } from '@angular/core';
import { ACHIEVEMENT_BADGES, DEMO_HISTORY } from '../data/achievements.data';
import {
  AchievementBadge,
  ActivityRecord,
  ActivityType,
  BadgeProgress,
  DailyActivity,
  MonthlyActivity,
  NewActivityResult,
  ProgressSummary,
} from '../../models/progress.model';
import {
  addDays,
  addMonths,
  dateKey,
  monthKey,
  startOfDay,
  startOfMonth,
} from '../utils/date.utils';
import { StorageService } from './storage.service';

const HISTORY_KEY = 'activity-history';
const DEMO_SEED_KEY = 'demo-history-seeded';

interface ActivityInput {
  type: ActivityType;
  refId: string;
  title: string;
  durationSeconds: number;
  calories: number;
  meta?: string;
  completedAt?: string;
}

@Injectable({ providedIn: 'root' })
export class ProgressService {
  private readonly storage: StorageService;

  readonly records = signal<ActivityRecord[]>([]);

  readonly summary = computed<ProgressSummary>(() => this.buildSummary(this.records()));
  readonly weeklyActivity = computed<DailyActivity[]>(() => this.buildWeek(this.records()));
  readonly monthlyActivity = computed<MonthlyActivity[]>(() => this.buildMonths(this.records()));
  readonly badges = computed<BadgeProgress[]>(() => this.buildBadges(this.records()));
  readonly earnedBadges = computed(() => this.badges().filter((item) => item.earned));
  readonly recentActivity = computed(() =>
    [...this.records()].sort((a, b) => b.completedAt.localeCompare(a.completedAt)),
  );
  readonly todayActivity = computed(() => {
    const today = dateKey(new Date());
    return this.recentActivity().filter((record) => dateKey(new Date(record.completedAt)) === today);
  });

  constructor(storage: StorageService) {
    this.storage = storage;
    const saved = this.storage.read<ActivityRecord[]>(HISTORY_KEY, []);
    this.records.set([...saved].sort((a, b) => b.completedAt.localeCompare(a.completedAt)));
  }

  recordActivity(input: ActivityInput): NewActivityResult {
    const before = new Set(this.earnedIds(this.records()));
    const record: ActivityRecord = {
      id: this.createId(),
      type: input.type,
      refId: input.refId,
      title: input.title,
      completedAt: input.completedAt ?? new Date().toISOString(),
      durationSeconds: Math.max(0, Math.round(input.durationSeconds)),
      calories: Math.max(0, Math.round(input.calories)),
      meta: input.meta,
    };

    const next = [record, ...this.records()];
    this.records.set(next);
    this.persist();

    const newBadges = this.buildBadges(next)
      .filter((item) => item.earned && !before.has(item.badge.id))
      .map((item) => item.badge);

    return { record, newBadges };
  }

  hasCompletedToday(type: ActivityType, refId?: string): boolean {
    return this.todayActivity().some(
      (record) => record.type === type && (refId ? record.refId === refId : true),
    );
  }

  activitiesOn(date: Date): ActivityRecord[] {
    const key = dateKey(date);
    return this.recentActivity().filter(
      (record) => dateKey(new Date(record.completedAt)) === key,
    );
  }

  seedDemoHistory(): void {
    if (this.storage.read(DEMO_SEED_KEY, false)) return;
    if (this.records().length > 0) {
      this.storage.write(DEMO_SEED_KEY, true);
      return;
    }

    const today = startOfDay(new Date());
    const seeded: ActivityRecord[] = DEMO_HISTORY.map((item, index) => {
      const date = addDays(today, -item.daysAgo);
      date.setHours(8 + (index % 10), 15, 0, 0);
      return {
        id: `demo-${index}-${date.getTime()}`,
        type: item.type,
        refId: item.refId,
        title: item.title,
        completedAt: date.toISOString(),
        durationSeconds: item.minutes * 60,
        calories: item.calories,
        meta: 'Sample history for the demo account',
      };
    });

    this.records.set(seeded.sort((a, b) => b.completedAt.localeCompare(a.completedAt)));
    this.persist();
    this.storage.write(DEMO_SEED_KEY, true);
  }

  clearHistory(): void {
    this.records.set([]);
    this.persist();
  }

  private buildSummary(records: ActivityRecord[]): ProgressSummary {
    const dates = new Set(records.map((record) => dateKey(new Date(record.completedAt))));
    return {
      totalWorkouts: records.filter((item) => item.type === 'workout').length,
      totalMinutes: Math.round(records.reduce((sum, item) => sum + item.durationSeconds / 60, 0)),
      totalCalories: records.reduce((sum, item) => sum + item.calories, 0),
      currentStreak: this.currentStreak(dates),
      bestStreak: this.bestStreak(dates),
      completedPoses: records.filter((item) => item.type === 'pose').length,
      completedChallenges: records.filter((item) => item.type === 'challenge').length,
      activeDays: dates.size,
    };
  }

  private buildWeek(records: ActivityRecord[]): DailyActivity[] {
    const today = startOfDay(new Date());
    return Array.from({ length: 7 }, (_, index) => {
      const date = addDays(today, index - 6);
      const key = dateKey(date);
      const dayRecords = records.filter(
        (record) => dateKey(new Date(record.completedAt)) === key,
      );

      return {
        date,
        dateKey: key,
        label: date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
        shortLabel: date.toLocaleDateString('en-US', { weekday: 'short' }),
        minutes: Math.round(dayRecords.reduce((sum, item) => sum + item.durationSeconds / 60, 0)),
        calories: dayRecords.reduce((sum, item) => sum + item.calories, 0),
        activities: dayRecords.length,
      };
    });
  }

  private buildMonths(records: ActivityRecord[]): MonthlyActivity[] {
    const current = startOfMonth(new Date());
    return Array.from({ length: 6 }, (_, index) => {
      const date = addMonths(current, index - 5);
      const key = monthKey(date);
      const monthRecords = records.filter(
        (record) => monthKey(new Date(record.completedAt)) === key,
      );

      return {
        label: date.toLocaleDateString('en-US', { month: 'short' }),
        fullLabel: date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        monthKey: key,
        minutes: Math.round(monthRecords.reduce((sum, item) => sum + item.durationSeconds / 60, 0)),
        calories: monthRecords.reduce((sum, item) => sum + item.calories, 0),
        activities: monthRecords.length,
      };
    });
  }

  private buildBadges(records: ActivityRecord[]): BadgeProgress[] {
    const summary = this.buildSummary(records);
    return ACHIEVEMENT_BADGES.map((badge) => {
      const value = this.metricValue(badge, summary);
      return {
        badge,
        earned: value >= badge.target,
        progress: Math.min(value, badge.target),
      };
    });
  }

  private metricValue(badge: AchievementBadge, summary: ProgressSummary): number {
    switch (badge.metric) {
      case 'workouts':
        return summary.totalWorkouts;
      case 'streak':
        return summary.bestStreak;
      case 'minutes':
        return summary.totalMinutes;
      case 'challenges':
        return summary.completedChallenges;
      case 'poses':
        return summary.completedPoses;
      default:
        return 0;
    }
  }

  private earnedIds(records: ActivityRecord[]): string[] {
    return this.buildBadges(records)
      .filter((item) => item.earned)
      .map((item) => item.badge.id);
  }

  private currentStreak(dates: Set<string>): number {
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

  private bestStreak(dates: Set<string>): number {
    if (dates.size === 0) return 0;

    const sorted = [...dates].sort();
    let best = 1;
    let run = 1;

    for (let index = 1; index < sorted.length; index += 1) {
      const previous = new Date(`${sorted[index - 1]}T12:00:00`);
      const current = new Date(`${sorted[index]}T12:00:00`);
      const diff = Math.round((current.getTime() - previous.getTime()) / 86_400_000);
      run = diff === 1 ? run + 1 : 1;
      best = Math.max(best, run);
    }
    return best;
  }

  private persist(): void {
    this.storage.write(HISTORY_KEY, this.records());
  }

  private createId(): string {
    return `activity-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }
}
