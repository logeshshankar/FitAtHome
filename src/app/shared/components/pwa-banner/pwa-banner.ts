import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { PwaService } from '../../../core/services/pwa.service';
import { IconComponent } from '../icon/icon';

@Component({
  selector: 'app-pwa-banner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  templateUrl: './pwa-banner.html',
  styleUrl: './pwa-banner.scss',
})
export class PwaBannerComponent {
  protected readonly pwa = inject(PwaService);
  private readonly router = inject(Router);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  readonly showUpdate = computed(
    () => this.pwa.updateReady() && !this.url().startsWith('/workout-player'),
  );

  readonly showInstall = computed(
    () =>
      this.pwa.installAvailable() &&
      !/^\/(login|register|workout-player)/.test(this.url()),
  );

  dismissUpdate(): void {
    this.pwa.dismissUpdate();
  }
}
