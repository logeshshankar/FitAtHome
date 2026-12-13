import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  BENEFITS,
  FAQS,
  HOME_CATEGORIES,
  HOME_STATS,
  HOW_IT_WORKS,
  MEMBERSHIP_PLANS,
  TESTIMONIALS,
  WHY_FITATHOME,
} from '../../core/data/content.data';
import { IMAGES } from '../../core/data/media.data';
import { ChallengeService } from '../../core/services/challenge.service';
import { DailyPoseService } from '../../core/services/daily-pose.service';
import { WorkoutService } from '../../core/services/workout.service';
import { formatClock, formatDate } from '../../core/utils/date.utils';
import { FaqAccordionComponent } from '../../shared/components/faq-accordion/faq-accordion';
import { IconComponent } from '../../shared/components/icon/icon';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { WorkoutCardComponent } from '../../shared/components/workout-card/workout-card';

@Component({
  selector: 'app-home-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    IconComponent,
    WorkoutCardComponent,
    FaqAccordionComponent,
    RevealDirective,
  ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePage {
  private readonly workoutService = inject(WorkoutService);
  private readonly dailyPose = inject(DailyPoseService);
  private readonly challengeService = inject(ChallengeService);

  readonly todayPose = this.dailyPose.todayPose;
  readonly poseCompleted = this.dailyPose.isCompletedToday;
  readonly week = this.dailyPose.week;
  readonly weekCompleted = this.dailyPose.weekCompleted;
  readonly poseStreak = this.dailyPose.streak;

  readonly todayChallenge = this.challengeService.todayChallenge;
  readonly challengeCompleted = this.challengeService.isCompletedToday;
  readonly challengeStreak = this.challengeService.streak;

  readonly featured = this.workoutService.featured.slice(0, 3);
  readonly spotlightWorkout = this.workoutService.featured[0];
  readonly workoutCount = this.workoutService.all.length;
  readonly exerciseCount = this.todayPose;

  readonly categories = HOME_CATEGORIES;
  readonly stats = HOME_STATS;
  readonly howItWorks = HOW_IT_WORKS;
  readonly whyFitAtHome = WHY_FITATHOME;
  readonly benefits = BENEFITS;
  readonly testimonials = TESTIMONIALS;
  readonly faqs = FAQS;
  readonly plans = MEMBERSHIP_PLANS;
  readonly stars = [1, 2, 3, 4, 5];

  readonly heroImage = `url("${IMAGES.hero}")`;
  readonly challengeImage = `url("${IMAGES.challenge}")`;
  readonly yogaImage = `url("${IMAGES.yogaStill}")`;

  readonly todayLabel = formatDate(new Date(), {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  readonly poseCalories = computed(() =>
    Math.max(
      2,
      Math.round(this.todayPose().caloriesPerMinute * (this.todayPose().durationSeconds / 60)),
    ),
  );

  readonly poseMuscles = computed(() => this.todayPose().targetMuscles.slice(0, 3).join(' · '));

  readonly challengeClock = computed(() => formatClock(this.todayChallenge().durationSeconds));

  readonly displayWorkouts = computed(() => this.featured);
}
