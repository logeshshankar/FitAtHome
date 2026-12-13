import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';
import { IconComponent } from '../../../shared/components/icon/icon';
import { ModalComponent } from '../../../shared/components/modal/modal';

@Component({
  selector: 'app-login-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink, IconComponent, ModalComponent],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class LoginPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  readonly loading = signal(false);
  readonly demoLoading = signal(false);
  readonly error = signal<string | null>(null);
  readonly showPassword = signal(false);
  readonly forgotOpen = signal(false);
  readonly forgotSending = signal(false);
  readonly forgotSent = signal(false);

  readonly demo = this.auth.demoCredentials;

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(4)]],
    remember: [true],
  });

  readonly forgotForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
  });

  private readonly returnUrl = this.safeReturnUrl();

  submit(): void {
    this.error.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    const value = this.form.getRawValue();

    this.auth.login(value).subscribe({
      next: (user) => {
        this.loading.set(false);
        this.toast.success(`Welcome back, ${user.fullName.split(' ')[0]}.`);
        void this.router.navigateByUrl(this.returnUrl);
      },
      error: (error: Error) => {
        this.loading.set(false);
        this.error.set(error.message);
      },
    });
  }

  loginDemo(): void {
    this.error.set(null);
    this.demoLoading.set(true);

    this.auth.loginAsDemo().subscribe({
      next: () => {
        this.demoLoading.set(false);
        this.toast.success('Signed in with the demo member account.');
        void this.router.navigateByUrl(this.returnUrl);
      },
      error: (error: Error) => {
        this.demoLoading.set(false);
        this.error.set(error.message);
      },
    });
  }

  togglePassword(): void {
    this.showPassword.update((value) => !value);
  }

  openForgot(): void {
    const email = this.form.controls.email.value;
    if (email) this.forgotForm.controls.email.setValue(email);
    this.forgotSent.set(false);
    this.forgotOpen.set(true);
  }

  closeForgot(): void {
    this.forgotOpen.set(false);
  }

  sendReset(): void {
    if (this.forgotForm.invalid) {
      this.forgotForm.markAllAsTouched();
      return;
    }

    this.forgotSending.set(true);
    this.auth.forgotPassword(this.forgotForm.controls.email.value).subscribe({
      next: () => {
        this.forgotSending.set(false);
        this.forgotSent.set(true);
      },
      error: () => {
        this.forgotSending.set(false);
        this.toast.error('We could not send the reset link. Please try again.');
      },
    });
  }

  private safeReturnUrl(): string {
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
    if (!returnUrl || !returnUrl.startsWith('/') || returnUrl.startsWith('//')) {
      return '/dashboard';
    }
    return returnUrl;
  }
}
