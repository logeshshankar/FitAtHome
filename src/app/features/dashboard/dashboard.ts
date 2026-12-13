import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ProgressService } from '../../core/services/progress.service';
import { DailyPoseService } from '../../core/services/daily-pose.service';
import { ChallengeService } from '../../core/services/challenge.service';
import { WorkoutService } from '../../core/services/workout.service';
import { ActivityRecord } from '../../models/progress.model';
import { IconName } from '../../shared/components/icon/icons';
import {
  formatDate,
  formatMinutes,
  greeting,
  relativeDayLabel,
} from '../../core/utils/date.utils';
import { IconComponent } from '../../shared/components/icon/icon';
import { StatCardComponent } from '../../shared/components/stat-card/stat-card';
import { ChartComponent } from '../../shared/components/chart/chart';
import { WorkoutCardComponent } from '../../shared/components/workout-card/workout-card';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state';
import { AvatarComponent } from '../../shared/components/avatar/avatar';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    IconComponent,
    StatCardComponent,
    ChartComponent,
    WorkoutCardComponent,
    EmptyStateComponent,
    AvatarComponent,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class DashboardPage {
  private readonly progress = inject(ProgressService);
  private readonly poseService = inject(DailyPoseService);
  private readonly challengeService = inject(ChallengeService);
  private readonly workoutService = inject(WorkoutService);
  protected readonly auth = inject(AuthService);

  readonly summary = this.progress.summary;
  readonly week = this.progress.weeklyActivity;
  readonly months = this.progress.monthlyActivity;
  readonly badges = this.progress.badges;
  readonly earned = this.progress.earnedBadges;
  readonly todayActivity = this.progress.todayActivity;
  readonly recent = computed(() => this.progress.recentActivity().slice(0, 7));
  readonly hasHistory = computed(() => this.progress.records().length > 0);

  readonly todayPose = this.poseService.todayPose;
  readonly poseCompleted = this.poseService.isCompletedToday;
  readonly poseStreak = this.poseService.streak;
  readonly todayChallenge = this.challengeService.todayChallenge;
  readonly challengeCompleted = this.challengeService.isCompletedToday;
  readonly challengeStreak = this.challengeService.streak;

  readonly greetingText = greeting();
  readonly todayLabel = formatDate(new Date(), {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  readonly firstName = computed(() => {
    const name = this.auth.currentUser()?.fullName ?? '';
    return name.split(' ')[0] || 'Athlete';
  });

  readonly weeklyMinutes = computed(() =>
    this.week().reduce((sum, day) => sum + day.minutes, 0),
  );

  readonly weeklyLabels = computed(() => this.week().map((day) => day.shortLabel));
  readonly weeklyValues = computed(() => this.week().map((day) => day.minutes));
  readonly monthlyLabels = computed(() => this.months().map((month) => month.label));
  readonly monthlyValues = computed(() => this.months().map((month) => month.minutes));

  readonly activeThisWeek = computed(() => this.week().filter((day) => day.activities > 0).length);

  readonly recommended = computed(() => {
    const goal = this.auth.currentUser()?.goal;
    return goal
      ? this.workoutService.recommendedForGoal(goal, 3)
      : this.workoutService.featured.slice(0, 3);
  });

  readonly quickWorkout = computed(
    () =>
      this.workoutService.all
        .slice()
        .sort((a, b) => a.durationMinutes - b.durationMinutes)[0],
  );

  readonly earnedCount = computed(() => this.earned().length);
  readonly nextBadge = computed(
    () => this.badges().find((item) => !item.earned) ?? null,
  );

  readonly weekGoalPercent = computed(() =>
    Math.min(100, Math.round((this.activeThisWeek() / 6) * 100)),
  );

  activityIcon(type: ActivityRecord['type']): IconName {
    switch (type) {
      case 'workout':
        return 'dumbbell';
      case 'pose':
        return 'sparkles';
      default:
        return 'target';
    }
  }

  activityLink(record: ActivityRecord): string {
    switch (record.type) {
      case 'workout':
        return `/workouts/${record.refId}`;
      case 'pose':
        return `/daily-pose/${record.refId}`;
      default:
        return '/challenges';
    }
  }

  activityTime(record: ActivityRecord): string {
    const date = new Date(record.completedAt);
    return `${relativeDayLabel(date)} · ${formatDate(date, {
      hour: 'numeric',
      minute: '2-digit',
    })}`;
  }

  activityMinutes(record: ActivityRecord): string {
    return formatMinutes(record.durationSeconds / 60);
  }

  minutesLabel(totalMinutes: number): string {
    return formatMinutes(totalMinutes);
  }

  badgePercent(progress: number, target: number): number {
    return Math.min(100, Math.round((progress / target) * 100));
  }
}
