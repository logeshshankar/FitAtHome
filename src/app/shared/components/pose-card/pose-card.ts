import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Exercise } from '../../../models/exercise.model';
import { IconComponent } from '../icon/icon';

@Component({
  selector: 'app-pose-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconComponent],
  templateUrl: './pose-card.html',
  styleUrl: './pose-card.scss',
})
export class PoseCardComponent {
  readonly exercise = input.required<Exercise>();
  readonly isToday = input(false);
  readonly showSummary = input(true);

  readonly background = computed(() => ({
    'background-image': `url("${this.exercise().image}")`,
  }));

  readonly calories = computed(() =>
    Math.max(2, Math.round(this.exercise().caloriesPerMinute * (this.exercise().durationSeconds / 60))),
  );

  readonly levelClass = computed(() => {
    switch (this.exercise().difficulty) {
      case 'Advanced':
        return 'is-advanced';
      case 'Intermediate':
        return 'is-intermediate';
      default:
        return 'is-beginner';
    }
  });

  readonly muscles = computed(() => {
    const list = this.exercise().targetMuscles;
    return list.slice(0, 3).join(' · ');
  });
}
