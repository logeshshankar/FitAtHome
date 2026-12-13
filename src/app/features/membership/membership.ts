import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import {
  FAQS,
  MEMBERSHIP_COMPARISON,
  MEMBERSHIP_PLANS,
  MembershipPlan,
} from '../../core/data/content.data';
import { IconComponent } from '../../shared/components/icon/icon';
import { FaqAccordionComponent } from '../../shared/components/faq-accordion/faq-accordion';
import { ModalComponent } from '../../shared/components/modal/modal';

type Billing = 'monthly' | 'annual';

@Component({
  selector: 'app-membership-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconComponent, FaqAccordionComponent, ModalComponent],
  templateUrl: './membership.html',
  styleUrl: './membership.scss',
})
export class MembershipPage {
  protected readonly auth = inject(AuthService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  readonly plans = MEMBERSHIP_PLANS;
  readonly comparison = MEMBERSHIP_COMPARISON;
  readonly faqs = FAQS;

  readonly billing = signal<Billing>('annual');
  readonly selectedPlan = signal<MembershipPlan | null>(null);
  readonly upgrading = signal(false);

  readonly isPremium = this.auth.isPremium;
  readonly isAuthenticated = this.auth.isAuthenticated;

  readonly annualSaving = computed(() => {
    const premium = MEMBERSHIP_PLANS.find((plan) => plan.id === 'premium');
    if (!premium) return 0;
    return Math.round(
      ((premium.monthlyPrice * 12 - premium.annualTotal) / (premium.monthlyPrice * 12)) * 100,
    );
  });

  priceOf(plan: MembershipPlan): number {
    if (plan.id === 'free') return 0;
    return this.billing() === 'annual' ? plan.annualMonthlyPrice : plan.monthlyPrice;
  }

  periodLabel(plan: MembershipPlan): string {
    if (plan.id === 'free') return 'forever';
    return this.billing() === 'annual' ? 'per month, billed annually' : 'per month';
  }

  planCta(plan: MembershipPlan): string {
    if (plan.id === 'free') {
      if (this.isPremium()) return 'Switch to Free';
      return this.isAuthenticated() ? 'Your current plan' : plan.cta;
    }
    return this.isPremium() ? 'You are Premium' : plan.cta;
  }

  planDisabled(plan: MembershipPlan): boolean {
    if (plan.id === 'free') {
      return this.isAuthenticated() && !this.isPremium();
    }
    return this.isPremium();
  }

  selectPlan(plan: MembershipPlan): void {
    if (plan.id === 'free') {
      if (this.isPremium()) {
        this.auth.setPlan('free');
        this.toast.info('You are back on the Free plan. Your history, streak and badges are untouched.');
        return;
      }
      if (this.isAuthenticated()) {
        this.toast.info('You are already on the Free plan. Enjoy the daily pose and challenges.');
        return;
      }
      void this.router.navigate(['/register']);
      return;
    }

    if (this.isPremium()) {
      this.toast.info('You already have Premium. Every program and analytics view is unlocked.');
      return;
    }

    if (!this.isAuthenticated()) {
      this.toast.info('Create a free account first, then upgrade whenever you are ready.');
      void this.router.navigate(['/register'], { queryParams: { plan: 'premium' } });
      return;
    }

    this.selectedPlan.set(plan);
  }

  closeUpgrade(): void {
    if (this.upgrading()) return;
    this.selectedPlan.set(null);
  }

  confirmUpgrade(): void {
    const plan = this.selectedPlan();
    if (!plan) return;

    this.upgrading.set(true);
    this.auth.upgradeToPremium().subscribe({
      next: () => {
        this.upgrading.set(false);
        this.selectedPlan.set(null);
        this.toast.success('Welcome to Premium. Every program, challenge and analytics view is unlocked.');
      },
      error: (error: Error) => {
        this.upgrading.set(false);
        this.toast.error(error.message);
      },
    });
  }
}
