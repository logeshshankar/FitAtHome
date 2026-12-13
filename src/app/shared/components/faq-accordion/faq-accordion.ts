import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { FaqItem } from '../../../core/data/content.data';
import { IconComponent } from '../icon/icon';

@Component({
  selector: 'app-faq-accordion',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <div class="faq">
      @for (item of items(); track item.question; let index = $index) {
        <div class="faq__item" [class.is-open]="openIndex() === index">
          <h3>
            <button
              type="button"
              class="faq__question"
              [attr.aria-expanded]="openIndex() === index"
              [attr.aria-controls]="'faq-panel-' + index"
              (click)="toggle(index)"
            >
              <span>{{ item.question }}</span>
              <span class="faq__icon">
                <app-icon [name]="openIndex() === index ? 'minus' : 'plus'" [size]="17" />
              </span>
            </button>
          </h3>
          @if (openIndex() === index) {
            <div class="faq__answer" [id]="'faq-panel-' + index">
              <p>{{ item.answer }}</p>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [
    `
      .faq {
        border-top: 1px solid var(--border);
      }

      .faq__item {
        border-bottom: 1px solid var(--border);
      }

      .faq__item h3 {
        font-size: 1rem;
        letter-spacing: -0.01em;
      }

      .faq__question {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        width: 100%;
        padding: 22px 2px;
        border: 0;
        background: transparent;
        color: var(--text);
        font-family: var(--font-display);
        font-size: 1.02rem;
        font-weight: 600;
        text-align: left;
        transition: color 0.2s ease;

        &:hover {
          color: #5f661f;
        }
      }

      .faq__icon {
        display: grid;
        place-items: center;
        flex: 0 0 auto;
        width: 34px;
        height: 34px;
        border: 1px solid var(--border);
        border-radius: 50%;
        color: var(--dark);
        transition:
          background 0.2s ease,
          border-color 0.2s ease;
      }

      .faq__item.is-open .faq__icon {
        border-color: var(--lime);
        background: var(--lime);
      }

      .faq__answer {
        padding: 0 46px 24px 2px;
        animation: fade-in 0.25s ease both;
      }

      .faq__answer p {
        max-width: 70ch;
        color: var(--muted);
        font-size: 0.92rem;
        line-height: 1.75;
      }
    `,
  ],
})
export class FaqAccordionComponent {
  readonly items = input.required<FaqItem[]>();
  readonly openIndex = signal<number | null>(0);

  toggle(index: number): void {
    this.openIndex.update((current) => (current === index ? null : index));
  }
}
