import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService, ToastType } from '../../../core/services/toast.service';
import { IconName } from '../icon/icons';
import { IconComponent } from '../icon/icon';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <div class="toasts" aria-live="polite" aria-atomic="false">
      @for (toast of toasts.toasts(); track toast.id) {
        <div [class]="'toast toast--' + toast.type" role="status">
          <span class="toast__icon">
            <app-icon [name]="iconFor(toast.type)" [size]="18" />
          </span>
          <span class="toast__message">{{ toast.message }}</span>
          <button
            type="button"
            class="toast__close"
            aria-label="Dismiss notification"
            (click)="toasts.dismiss(toast.id)"
          >
            <app-icon name="x" [size]="15" />
          </button>
        </div>
      }
    </div>
  `,
  styleUrl: './toast-container.scss',
})
export class ToastContainerComponent {
  protected readonly toasts = inject(ToastService);

  iconFor(type: ToastType): IconName {
    switch (type) {
      case 'error':
        return 'alert-triangle';
      case 'info':
        return 'info';
      default:
        return 'circle-check';
    }
  }
}
