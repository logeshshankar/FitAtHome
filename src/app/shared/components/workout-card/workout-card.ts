import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Workout } from '../../../models/workout.model';
import { IconComponent } from '../icon/icon';

@Component({
  selector: 'app-workout-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconComponent],
  templateUrl: './workout-card.html',
  styleUrl: './workout-card.scss',
})
export class WorkoutCardComponent {
  readonly workout = input.required<Workout>();

  readonly background = computed(() => ({
    'background-image': `url("${this.workout().image}")`,
  }));

  readonly exerciseCount = computed(() => this.workout().exercises.length);

  readonly muscles = computed(() => {
    const list = this.workout().targetMuscles;
    return list.length > 2 ? `${list.slice(0, 2).join(' · ')} +${list.length - 2}` : list.join(' · ');
  });

  readonly levelClass = computed(() => {
    switch (this.workout().difficulty) {
      case 'Advanced':
        return 'is-advanced';
      case 'Intermediate':
        return 'is-intermediate';
      default:
        return 'is-beginner';
    }
  });
}
