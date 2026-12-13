import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PwaService } from '../../../core/services/pwa.service';
import { ToastService } from '../../../core/services/toast.service';
import { IconComponent } from '../icon/icon';
import { LogoComponent } from '../logo/logo';

@Component({
  selector: 'app-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconComponent, LogoComponent, ReactiveFormsModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class FooterComponent {
  private readonly toast = inject(ToastService);
  protected readonly pwa = inject(PwaService);

  readonly year = new Date().getFullYear();
  readonly email = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.email],
  });
  readonly showError = signal(false);

  readonly exploreLinks = [
    { label: 'Daily pose', path: '/daily-pose' },
    { label: 'Workout library', path: '/workouts' },
    { label: 'Programs', path: '/programs' },
    { label: 'Daily challenges', path: '/challenges' },
    { label: 'Fitness goals', path: '/fitness-goals' },
  ];

  readonly companyLinks = [
    { label: 'About us', path: '/about' },
    { label: 'Membership', path: '/membership' },
    { label: 'Progress dashboard', path: '/dashboard' },
    { label: 'Login', path: '/login' },
    { label: 'Create account', path: '/register' },
  ];

  subscribe(): void {
    if (this.email.invalid) {
      this.showError.set(true);
      this.email.markAsTouched();
      return;
    }

    this.showError.set(false);
    this.toast.success('You are on the list. Look out for the weekly reset email.');
    this.email.reset();
  }
}
