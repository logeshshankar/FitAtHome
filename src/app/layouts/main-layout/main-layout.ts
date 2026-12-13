import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from '../../shared/components/footer/footer';
import { NavbarComponent } from '../../shared/components/navbar/navbar';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, NavbarComponent, FooterComponent],
  template: `
    <a class="skip-link" href="#main-content">Skip to main content</a>
    <app-navbar />
    <main id="main-content">
      <router-outlet />
    </main>
    <app-footer />
  `,
  styles: [
    `
      .skip-link {
        position: fixed;
        top: 12px;
        left: 12px;
        z-index: 999;
        padding: 10px 16px;
        border-radius: var(--radius-pill);
        background: var(--dark);
        color: #fff;
        font-size: 0.82rem;
        font-weight: 600;
        transform: translateY(-160%);
        transition: transform 0.2s ease;
      }

      .skip-link:focus {
        transform: translateY(0);
      }

      main {
        min-height: 50vh;
      }
    `,
  ],
})
export class MainLayoutComponent {}
