import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

@Component({
  selector: 'app-timer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="timer"
      [class.timer--rest]="variant() === 'rest'"
      [style.width.px]="size()"
      [style.height.px]="size()"
      role="timer"
      [attr.aria-label]="label() + ': ' + clock()"
    >
      <svg viewBox="0 0 120 120" class="timer__svg" aria-hidden="true">
        <circle class="timer__track" cx="60" cy="60" [attr.r]="radius" />
        <circle
          class="timer__progress"
          cx="60"
          cy="60"
          [attr.r]="radius"
          [attr.stroke-dasharray]="circumference"
          [attr.stroke-dashoffset]="offset()"
        />
        <circle class="timer__inner" cx="60" cy="60" r="45" />
      </svg>
      <div class="timer__content">
        <span class="timer__time">{{ clock() }}</span>
        <span class="timer__label">{{ label() }}</span>
      </div>
    </div>
  `,
  styleUrl: './timer.scss',
})
export class TimerComponent {
  readonly total = input.required<number>();
  readonly remaining = input.required<number>();
  readonly size = input(240);
  readonly label = input('Remaining');
  readonly variant = input<'work' | 'rest' | 'focus'>('work');

  protected readonly radius = RADIUS;
  protected readonly circumference = CIRCUMFERENCE;

  readonly progress = computed(() => {
    const total = Math.max(1, this.total());
    return Math.min(1, Math.max(0, this.remaining() / total));
  });

  readonly offset = computed(() => CIRCUMFERENCE * (1 - this.progress()));

  readonly clock = computed(() => {
    const safe = Math.max(0, Math.round(this.remaining()));
    const minutes = Math.floor(safe / 60);
    const seconds = safe % 60;
    return `${minutes}:${`${seconds}`.padStart(2, '0')}`;
  });
}
