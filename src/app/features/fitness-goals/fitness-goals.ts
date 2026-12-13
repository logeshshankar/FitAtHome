import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { WorkoutService } from '../../core/services/workout.service';
import { ProgramService } from '../../core/services/program.service';
import { ToastService } from '../../core/services/toast.service';
import { FITNESS_GOAL_OPTIONS } from '../../core/data/content.data';
import { FitnessGoal } from '../../models/user.model';
import { IconComponent } from '../../shared/components/icon/icon';
import { WorkoutCardComponent } from '../../shared/components/workout-card/workout-card';
import { RevealDirective } from '../../shared/directives/reveal.directive';

@Component({
  selector: 'app-fitness-goals-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconComponent, WorkoutCardComponent, RevealDirective],
  templateUrl: './fitness-goals.html',
  styleUrl: './fitness-goals.scss',
})
export class FitnessGoalsPage {
  private readonly auth = inject(AuthService);
  private readonly workouts = inject(WorkoutService);
  private readonly programs = inject(ProgramService);
  private readonly toast = inject(ToastService);

  readonly goals = FITNESS_GOAL_OPTIONS;
  readonly selected = signal<FitnessGoal>(this.auth.currentUser()?.goal ?? 'Maintain Fitness');
  readonly saved = signal(false);

  readonly selectedGoal = computed(
    () => this.goals.find((goal) => goal.value === this.selected()) ?? this.goals[0],
  );

  readonly recommendations = computed(() => this.workouts.recommendedForGoal(this.selected(), 3));

  readonly programMatches = computed(() =>
    this.programs.all.filter((program) => program.goal === this.selected()).slice(0, 2),
  );

  choose(goal: FitnessGoal): void {
    this.selected.set(goal);
    this.saved.set(false);
  }

  save(): void {
    this.auth.setGoal(this.selected());
    this.saved.set(true);
    this.toast.success(`Goal set to ${this.selected()}. Recommendations updated.`);
  }

  isCurrent(goal: FitnessGoal): boolean {
    return this.auth.currentUser()?.goal === goal;
  }
}
