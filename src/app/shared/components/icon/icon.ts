import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { IconName, iconMarkup } from './icons';

@Component({
  selector: 'app-icon',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="icon"
      [innerHTML]="markup()"
      [style.width.px]="size()"
      [style.height.px]="size()"
      [style.--stroke-width]="strokeWidth()"
    ></span>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        flex: 0 0 auto;
        line-height: 0;
      }

      .icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      .icon ::ng-deep svg {
        width: 100%;
        height: 100%;
        stroke-width: var(--stroke-width, 2);
      }
    `,
  ],
})
export class IconComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly name = input.required<IconName>();
  readonly size = input(20);
  readonly strokeWidth = input(1.9);

  readonly markup = computed<SafeHtml>(() =>
    this.sanitizer.bypassSecurityTrustHtml(iconMarkup(this.name())),
  );
}
