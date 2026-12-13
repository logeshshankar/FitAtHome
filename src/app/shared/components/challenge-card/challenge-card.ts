import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Challenge } from '../../../models/challenge.model';
import { IconComponent } from '../icon/icon';

@Component({
  selector: 'app-challenge-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <article class="ccard" [class.ccard--today]="isToday()" [class.ccard--done]="completed()">
      <div class="ccard__top">
        <span class="ccard__icon"><app-icon name="target" [size]="18" /></span>
        <div class="ccard__chips">
          @if (isToday()) {
            <span class="chip chip--lime">Today</span>
          }
          @if (completed()) {
            <span class="chip chip--soft"><app-icon name="circle-check" [size]="13" /> Done</span>
          } @else {
            <span class="chip chip--soft">{{ challenge().difficulty }}</span>
          }
        </div>
      </div>

      <h3>{{ challenge().title }}</h3>
      <p>{{ challenge().description }}</p>

      <div class="ccard__meta">
        <span><app-icon name="timer" [size]="14" /> {{ challenge().targetLabel }}</span>
        <span><app-icon name="repeat" [size]="14" /> {{ challenge().sets }} {{ challenge().sets === 1 ? 'set' : 'sets' }}</span>
        <span><app-icon name="flame" [size]="14" /> {{ challenge().calories }} cal</span>
      </div>

      <button type="button" class="ccard__open" (click)="selected.emit()">
        {{ isToday() ? 'Start or preview' : 'Preview challenge' }}
        <app-icon name="arrow-up-right" [size]="14" />
      </button>
    </article>
  `,
  styleUrl: './challenge-card.scss',
})
export class ChallengeCardComponent {
  readonly challenge = input.required<Challenge>();
  readonly completed = input(false);
  readonly isToday = input(false);
  readonly selected = output<void>();
}
