import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconComponent } from '../icon/icon';
import { IconName } from '../icon/icons';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <div class="stat" [class.stat--dark]="dark()">
      <div class="stat__top">
        <span class="stat__icon"><app-icon [name]="icon()" [size]="19" /></span>
        <span class="stat__label">{{ label() }}</span>
      </div>
      <div class="stat__value">{{ value() }}</div>
      @if (hint()) {
        <span class="stat__hint">{{ hint() }}</span>
      }
    </div>
  `,
  styles: [
    `
      .stat {
        display: flex;
        flex-direction: column;
        height: 100%;
        padding: 20px;
        border: 1px solid var(--border);
        border-radius: 22px;
        background: #fff;
        box-shadow: var(--shadow-xs);
      }

      .stat__top {
        display: flex;
        align-items: center;
        gap: 9px;
      }

      .stat__icon {
        display: grid;
        place-items: center;
        width: 34px;
        height: 34px;
        border-radius: 11px;
        background: var(--bg);
        color: var(--dark);
      }

      .stat__label {
        color: var(--muted);
        font-size: 0.76rem;
        font-weight: 600;
        letter-spacing: 0.01em;
      }

      .stat__value {
        margin-top: 16px;
        font-family: var(--font-display);
        font-size: clamp(1.6rem, 2.4vw, 2rem);
        font-weight: 700;
        letter-spacing: -0.04em;
        line-height: 1;
      }

      .stat__hint {
        margin-top: 7px;
        color: #95988e;
        font-size: 0.73rem;
        line-height: 1.4;
      }

      .stat--dark {
        border-color: rgba(255, 255, 255, 0.1);
        background: rgba(255, 255, 255, 0.04);

        .stat__icon {
          background: rgba(183, 243, 74, 0.14);
          color: var(--lime);
        }

        .stat__label {
          color: rgba(255, 255, 255, 0.55);
        }

        .stat__value {
          color: #fff;
        }

        .stat__hint {
          color: rgba(255, 255, 255, 0.36);
        }
      }
    `,
  ],
})
export class StatCardComponent {
  readonly label = input('');
  readonly value = input('');
  readonly hint = input('');
  readonly icon = input<IconName>('activity');
  readonly dark = input(false);
}
