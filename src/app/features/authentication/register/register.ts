import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { FITNESS_GOAL_OPTIONS } from '../../../core/data/content.data';
import { ExperienceLevel, FitnessGoal } from '../../../models/user.model';
import { IconComponent } from '../../../shared/components/icon/icon';

function passwordMatch(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  if (!password || !confirm) return null;
  return password === confirm ? null : { passwordMismatch: true };
}

@Component({
  selector: 'app-register-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink, IconComponent],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class RegisterPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  readonly goals = FITNESS_GOAL_OPTIONS;
  readonly experiences: ExperienceLevel[] = ['Beginner', 'Intermediate', 'Advanced'];
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly showPassword = signal(false);
  readonly passwordValue = signal('');
  readonly wantsPremium = signal(this.route.snapshot.queryParamMap.get('plan') === 'premium');

  readonly form = this.fb.nonNullable.group(
    {
      fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(60)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]],
      goal: ['Maintain Fitness' as FitnessGoal, [Validators.required]],
      experience: ['Beginner' as ExperienceLevel, [Validators.required]],
      terms: [false, [Validators.requiredTrue]],
    },
    { validators: passwordMatch },
  );

  readonly strength = computed(() => {
    const value = this.passwordValue();
    let score = 0;
    if (value.length >= 6) score += 1;
    if (value.length >= 10) score += 1;
    if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score += 1;
    if (/\d/.test(value) || /[^A-Za-z0-9]/.test(value)) score += 1;

    const labels = ['Too short', 'Getting there', 'Decent', 'Strong', 'Very strong'];
    return { score, label: labels[Math.min(score, 4)] };
  });

  private readonly returnUrl = this.safeReturnUrl();

  constructor() {
    this.form.controls.password.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe((value) => this.passwordValue.set(value));
  }

  submit(): void {
    this.error.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    const value = this.form.getRawValue();

    this.auth
      .register({
        fullName: value.fullName,
        email: value.email,
        password: value.password,
        goal: value.goal,
        experience: value.experience,
      })
      .subscribe({
        next: (user) => {
          this.toast.success(`Welcome to FitAtHome, ${user.fullName.split(' ')[0]}.`);

          if (this.wantsPremium()) {
            this.auth.upgradeToPremium().subscribe({
              next: () => {
                this.loading.set(false);
                this.toast.success('Premium unlocked. Every program and insight is ready.');
                void this.router.navigateByUrl('/membership');
              },
              error: () => {
                this.loading.set(false);
                void this.router.navigateByUrl('/membership');
              },
            });
            return;
          }

          this.loading.set(false);
          void this.router.navigateByUrl(this.returnUrl);
        },
        error: (error: Error) => {
          this.loading.set(false);
          this.error.set(error.message);
        },
      });
  }

  togglePassword(): void {
    this.showPassword.update((value) => !value);
  }

  private safeReturnUrl(): string {
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
    if (!returnUrl || !returnUrl.startsWith('/') || returnUrl.startsWith('//')) {
      return '/dashboard';
    }
    return returnUrl;
  }
}
