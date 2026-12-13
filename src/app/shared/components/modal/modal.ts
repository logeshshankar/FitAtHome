import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  HostListener,
  effect,
  inject,
  input,
  output,
} from '@angular/core';
import { IconComponent } from '../icon/icon';

@Component({
  selector: 'app-modal',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    @if (open()) {
      <div class="modal" (click)="onBackdrop($event)">
        <div
          class="modal__panel"
          [class.modal__panel--sm]="size() === 'sm'"
          [class.modal__panel--lg]="size() === 'lg'"
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="title() || 'Dialog'"
          (click)="$event.stopPropagation()"
        >
          <header class="modal__header">
            <div>
              @if (title()) {
                <h2>{{ title() }}</h2>
              }
              @if (subtitle()) {
                <p>{{ subtitle() }}</p>
              }
            </div>
            <button type="button" class="modal__close" aria-label="Close dialog" (click)="requestClose()" autofocus>
              <app-icon name="x" [size]="19" />
            </button>
          </header>
          <div class="modal__body">
            <ng-content />
          </div>
        </div>
      </div>
    }
  `,
  styles: [
    `
      .modal {
        position: fixed;
        inset: 0;
        z-index: 500;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        background: rgba(14, 15, 12, 0.58);
        backdrop-filter: blur(6px);
        animation: fade-in 0.2s ease both;
        overscroll-behavior: contain;
      }

      .modal__panel {
        width: min(540px, 100%);
        max-height: min(88vh, 900px);
        overflow-y: auto;
        padding: 24px;
        border: 1px solid rgba(255, 255, 255, 0.6);
        border-radius: 26px;
        background: #fff;
        box-shadow: 0 40px 100px -30px rgba(0, 0, 0, 0.55);
        animation: scale-in 0.25s var(--ease) both;
      }

      .modal__panel--sm {
        width: min(420px, 100%);
      }

      .modal__panel--lg {
        width: min(760px, 100%);
      }

      .modal__header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 16px;
        margin-bottom: 18px;

        h2 {
          font-size: 1.35rem;
          letter-spacing: -0.03em;
        }

        p {
          margin-top: 6px;
          color: var(--muted);
          font-size: 0.85rem;
          line-height: 1.55;
        }
      }

      .modal__close {
        display: grid;
        place-items: center;
        flex: 0 0 auto;
        width: 38px;
        height: 38px;
        border: 1px solid var(--border);
        border-radius: 50%;
        background: #fff;
        color: var(--muted);
        transition:
          background 0.2s ease,
          color 0.2s ease;

        &:hover {
          background: var(--bg);
          color: var(--dark);
        }
      }

      .modal__body {
        color: #4c4f47;
        font-size: 0.92rem;
        line-height: 1.65;
      }
    `,
  ],
})
export class ModalComponent {
  private readonly destroyRef = inject(DestroyRef);

  readonly open = input(false);
  readonly title = input('');
  readonly subtitle = input('');
  readonly size = input<'sm' | 'md' | 'lg'>('md');
  readonly closeOnBackdrop = input(true);

  readonly closed = output<void>();

  constructor() {
    effect((onCleanup) => {
      if (!this.open()) return;
      const previous = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      onCleanup(() => {
        document.body.style.overflow = previous;
      });
    });

    this.destroyRef.onDestroy(() => {
      document.body.style.overflow = '';
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.open()) this.requestClose();
  }

  onBackdrop(event: MouseEvent): void {
    if (this.closeOnBackdrop()) {
      event.stopPropagation();
      this.requestClose();
    }
  }

  requestClose(): void {
    this.closed.emit();
  }
}
