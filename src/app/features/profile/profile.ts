import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ProgressService } from '../../core/services/progress.service';
import { ToastService } from '../../core/services/toast.service';
import { FITNESS_GOAL_OPTIONS } from '../../core/data/content.data';
import { ExperienceLevel } from '../../models/user.model';
import { formatDate } from '../../core/utils/date.utils';
import { AvatarComponent } from '../../shared/components/avatar/avatar';
import { IconComponent } from '../../shared/components/icon/icon';
import { ModalComponent } from '../../shared/components/modal/modal';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, RouterLink, AvatarComponent, IconComponent, ModalComponent],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class ProfilePage {
  protected readonly auth = inject(AuthService);
  private readonly progress = inject(ProgressService);
  private readonly toast = inject(ToastService);
  private readonly fb = inject(FormBuilder);

  readonly goals = FITNESS_GOAL_OPTIONS;
  readonly experiences: ExperienceLevel[] = ['Beginner', 'Intermediate', 'Advanced'];
  readonly saving = signal(false);
  readonly uploading = signal(false);
  readonly clearOpen = signal(false);
  readonly savedAt = signal<string | null>(null);

  readonly user = this.auth.currentUser;
  readonly joinedLabel = computed(() => {
    const joined = this.user()?.joinedAt;
    return joined ? formatDate(new Date(joined), { month: 'long', year: 'numeric' }) : '—';
  });
  readonly activityCount = computed(() => this.progress.records().length);
  readonly earnedCount = computed(() => this.progress.earnedBadges().length);

  readonly form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(60)]],
    email: ['', [Validators.required, Validators.email]],
    age: [null as number | null, [Validators.min(13), Validators.max(100)]],
    heightCm: [null as number | null, [Validators.min(120), Validators.max(230)]],
    weightKg: [null as number | null, [Validators.min(35), Validators.max(250)]],
    goal: ['Maintain Fitness' as (typeof FITNESS_GOAL_OPTIONS)[number]['value'], [Validators.required]],
    experience: ['Beginner' as ExperienceLevel, [Validators.required]],
    preferredDuration: [20, [Validators.required, Validators.min(10), Validators.max(60)]],
  });

  readonly preferenceForm = this.fb.nonNullable.group({
    emailReminders: [true],
    weeklySummary: [true],
  });

  constructor() {
    const user = this.user();
    if (user) {
      this.form.patchValue({
        fullName: user.fullName,
        email: user.email,
        age: user.age,
        heightCm: user.heightCm,
        weightKg: user.weightKg,
        goal: user.goal,
        experience: user.experience,
        preferredDuration: user.preferredDuration,
      });
      this.preferenceForm.patchValue(user.preferences);
    }
  }

  showError(field: string): boolean {
    const control = this.form.get(field);
    return Boolean(control && control.invalid && (control.touched || control.dirty));
  }

  saveProfile(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.error('Please check the highlighted fields before saving.');
      return;
    }

    const value = this.form.getRawValue();
    this.saving.set(true);

    this.auth
      .updateProfile({
        fullName: value.fullName,
        email: value.email,
        age: value.age,
        heightCm: value.heightCm,
        weightKg: value.weightKg,
        goal: value.goal,
        experience: value.experience,
        preferredDuration: value.preferredDuration,
      })
      .subscribe({
        next: () => {
          this.saving.set(false);
          this.savedAt.set(
            formatDate(new Date(), { hour: 'numeric', minute: '2-digit' }),
          );
          this.toast.success('Profile saved. Your recommendations will use these details.');
        },
        error: (error: Error) => {
          this.saving.set(false);
          this.toast.error(error.message);
        },
      });
  }

  resetForm(): void {
    const user = this.user();
    if (!user) return;
    this.form.reset({
      fullName: user.fullName,
      email: user.email,
      age: user.age,
      heightCm: user.heightCm,
      weightKg: user.weightKg,
      goal: user.goal,
      experience: user.experience,
      preferredDuration: user.preferredDuration,
    });
    this.toast.info('Changes discarded.');
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      this.toast.error('Please choose an image file (JPG, PNG or WebP).');
      input.value = '';
      return;
    }

    if (file.size > 2_500_000) {
      this.toast.error('That image is larger than 2.5 MB. Try a smaller photo.');
      input.value = '';
      return;
    }

    this.uploading.set(true);
    const reader = new FileReader();
    reader.onload = () => {
      this.auth.updateAvatar(typeof reader.result === 'string' ? reader.result : null);
      this.uploading.set(false);
      this.toast.success('Profile photo updated.');
    };
    reader.onerror = () => {
      this.uploading.set(false);
      this.toast.error('We could not read that image. Please try another file.');
    };
    reader.readAsDataURL(file);
    input.value = '';
  }

  removeAvatar(): void {
    this.auth.updateAvatar(null);
    this.toast.info('Profile photo removed.');
  }

  savePreferences(): void {
    this.auth.updatePreferences(this.preferenceForm.getRawValue());
    this.toast.success('Notification preferences updated.');
  }

  confirmClearHistory(): void {
    this.progress.clearHistory();
    this.clearOpen.set(false);
    this.toast.success('Activity history cleared. A fresh start.');
  }
}
