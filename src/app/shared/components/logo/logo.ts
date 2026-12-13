import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../icon/icon';

@Component({
  selector: 'app-logo',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconComponent],
  template: `
    <a
      routerLink="/"
      class="logo"
      [class.logo--light]="light()"
      [class.logo--sm]="compact()"
      aria-label="FitAtHome — go to homepage"
    >
      <span class="logo__mark">
        <app-icon name="zap" [size]="compact() ? 18 : 20" [strokeWidth]="2.2" />
      </span>
      <span class="logo__word">FitAtHome<span class="logo__dot"></span></span>
    </a>
  `,
  styles: [
    `
      :host {
        display: inline-flex;
      }

      .logo {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        color: var(--dark);
        font-family: var(--font-display);
        text-decoration: none;
        transition: opacity 0.2s ease;
      }

      .logo:hover {
        opacity: 0.82;
      }

      .logo__mark {
        display: grid;
        place-items: center;
        width: 38px;
        height: 38px;
        border-radius: 12px;
        background: var(--lime);
        color: var(--dark);
        box-shadow: 0 6px 16px -8px rgba(166, 222, 46, 0.8);
      }

      .logo__word {
        position: relative;
        font-size: 1.18rem;
        font-weight: 700;
        letter-spacing: -0.045em;
        line-height: 1;
        padding-right: 7px;
      }

      .logo__dot {
        position: absolute;
        right: 0;
        bottom: 1px;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: var(--lime-strong);
      }

      .logo--light {
        color: #fff;
      }

      .logo--sm .logo__mark {
        width: 32px;
        height: 32px;
        border-radius: 10px;
      }

      .logo--sm .logo__word {
        font-size: 1rem;
      }
    `,
  ],
})
export class LogoComponent {
  readonly light = input(false);
  readonly compact = input(false);
}
