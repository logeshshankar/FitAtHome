import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { IconComponent } from '../../shared/components/icon/icon';
import { LogoComponent } from '../../shared/components/logo/logo';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, RouterLink, LogoComponent, IconComponent],
  template: `
    <div class="auth">
      <aside class="auth__brand">
        <div class="auth__brand-top">
          <app-logo [light]="true" />
          <a routerLink="/" class="auth__back"><app-icon name="arrow-left" [size]="16" /> Home</a>
        </div>

        <div class="auth__brand-copy">
          <span class="eyebrow eyebrow--lime">Your space. Your strength.</span>
          <h1>Small sessions.<br />A stronger you.</h1>
          <p>
            Join a home fitness community built around realistic routines, guided movement and
            progress that actually sticks.
          </p>
        </div>

        <div class="auth__quote">
          <app-icon name="quote" [size]="22" />
          <p>
            “The daily pose is the first fitness habit I have actually kept. Fifteen minutes in my
            living room changed my week.”
          </p>
          <div class="auth__quote-author">
            <span class="auth__avatar">AO</span>
            <div>
              <strong>Amara Okafor</strong>
              <span>FitAtHome member since 2025</span>
            </div>
          </div>
        </div>

        <div class="auth__stats">
          <div><strong>12k+</strong><span>members</span></div>
          <div><strong>120+</strong><span>movements</span></div>
          <div><strong>4.9</strong><span>rating</span></div>
        </div>
      </aside>

      <section class="auth__main">
        <header class="auth__main-top">
          <app-logo [compact]="true" />
          <a routerLink="/" class="auth__home-link">Back to home <app-icon name="arrow-up-right" [size]="14" /></a>
        </header>

        <div class="auth__content">
          <router-outlet />
        </div>

        <footer class="auth__footer">
          <span>© {{ year }} FitAtHome</span>
          <span>General fitness guidance, not medical advice.</span>
        </footer>
      </section>
    </div>
  `,
  styleUrl: './auth-layout.scss',
})
export class AuthLayoutComponent {
  readonly year = new Date().getFullYear();
}
