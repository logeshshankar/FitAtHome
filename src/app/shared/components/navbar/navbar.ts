import { ChangeDetectionStrategy, Component, ElementRef, HostListener, computed, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { AvatarComponent } from '../avatar/avatar';
import { IconComponent } from '../icon/icon';
import { LogoComponent } from '../logo/logo';

interface NavLink {
  label: string;
  path: string;
  exact?: boolean;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, IconComponent, LogoComponent, AvatarComponent],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class NavbarComponent {
  private readonly element = inject(ElementRef<HTMLElement>);
  protected readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  readonly scrolled = signal(false);
  readonly accountOpen = signal(false);
  readonly mobileOpen = signal(false);

  readonly links: NavLink[] = [
    { label: 'Home', path: '/', exact: true },
    { label: 'Daily Pose', path: '/daily-pose' },
    { label: 'Workouts', path: '/workouts' },
    { label: 'Programs', path: '/programs' },
    { label: 'Challenges', path: '/challenges' },
    { label: 'About Us', path: '/about' },
  ];

  readonly firstName = computed(() => {
    const name = this.auth.currentUser()?.fullName ?? '';
    return name.split(' ')[0] || 'Member';
  });

  readonly planLabel = computed(() =>
    this.auth.currentUser()?.plan === 'premium' ? 'Premium member' : 'Free member',
  );

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.scrolled.set(window.scrollY > 10);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as Node | null;
    if (target && !this.element.nativeElement.contains(target)) {
      this.accountOpen.set(false);
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.accountOpen.set(false);
    this.mobileOpen.set(false);
  }

  toggleAccount(event: MouseEvent): void {
    event.stopPropagation();
    this.mobileOpen.set(false);
    this.accountOpen.update((open) => !open);
  }

  toggleMobile(): void {
    this.accountOpen.set(false);
    this.mobileOpen.update((open) => !open);
  }

  closeMenus(): void {
    this.accountOpen.set(false);
    this.mobileOpen.set(false);
  }

  logout(): void {
    this.auth.logout();
    this.closeMenus();
    this.toast.info('You are signed out. Your progress stays saved on this device.');
    void this.router.navigate(['/']);
  }
}
