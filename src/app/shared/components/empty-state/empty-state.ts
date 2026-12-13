import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconComponent } from '../icon/icon';
import { IconName } from '../icon/icons';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <div class="empty" [class.empty--compact]="compact()">
      <span class="empty__icon">
        <app-icon [name]="icon()" [size]="compact() ? 22 : 28" />
      </span>
      <h3>{{ title() }}</h3>
      <p>{{ message() }}</p>
      <div class="empty__action"><ng-content /></div>
    </div>
  `,
  styles: [
    `
      .empty {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: clamp(36px, 6vw, 64px) 24px;
        border: 1px dashed #d8dbcf;
        border-radius: var(--radius-lg);
        background: rgba(255, 255, 255, 0.6);
        text-align: center;
      }

      .empty--compact {
        padding: 28px 20px;
      }

      .empty__icon {
        display: grid;
        place-items: center;
        width: 58px;
        height: 58px;
        margin-bottom: 16px;
        border-radius: 18px;
        background: var(--lime-soft);
        color: #55751c;
      }

      .empty--compact .empty__icon {
        width: 46px;
        height: 46px;
        border-radius: 14px;
      }

      h3 {
        font-size: 1.16rem;
        letter-spacing: -0.02em;
      }

      p {
        max-width: 44ch;
        margin-top: 8px;
        color: var(--muted);
        font-size: 0.9rem;
        line-height: 1.65;
      }

      .empty__action:not(:empty) {
        margin-top: 18px;
      }
    `,
  ],
})
export class EmptyStateComponent {
  readonly icon = input<IconName>('info');
  readonly title = input('Nothing here yet');
  readonly message = input('');
  readonly compact = input(false);
}
