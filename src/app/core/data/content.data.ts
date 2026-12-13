import type { IconName } from '../../shared/components/icon/icons';
import type { FitnessGoalOption } from '../../models/user.model';

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  location: string;
  initials: string;
  accent: string;
  rating: number;
}

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export interface MembershipPlan {
  id: 'free' | 'premium';
  name: string;
  tagline: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  annualTotal: number;
  features: string[];
  missing: string[];
  highlighted: boolean;
  cta: string;
}

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface FeatureItem {
  icon: IconName;
  title: string;
  description: string;
}

export interface StatItem {
  value: string;
  label: string;
  description?: string;
}

export interface MembershipComparison {
  label: string;
  free: string | boolean;
  premium: string | boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'The daily pose is the first fitness habit I have actually kept. Fifteen minutes in my living room, and I can already feel the difference in my posture and energy.',
    name: 'Amara Okafor',
    role: 'Product designer',
    location: 'Lagos, Nigeria',
    initials: 'AO',
    accent: '#b7f34a',
    rating: 5,
  },
  {
    quote:
      'I used to think I needed a gym to get stronger. The guided player keeps me honest with the timers, and the progress chart is weirdly motivating.',
    name: 'Daniel Reyes',
    role: 'Software engineer',
    location: 'Austin, USA',
    initials: 'DR',
    accent: '#d9c6a5',
    rating: 5,
  },
  {
    quote:
      'As a new mum, fitting in a workout felt impossible. The 15-minute programs are realistic, and the beginner modifications mean I never feel lost.',
    name: 'Priya Sharma',
    role: 'New mum',
    location: 'London, UK',
    initials: 'PS',
    accent: '#c9d8c0',
    rating: 5,
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What is FitAtHome?',
    answer:
      'FitAtHome is a home fitness platform that brings guided workouts, a daily workout pose, fitness challenges and progress tracking into one simple experience. Every session is designed to be done at home with minimal space and equipment.',
  },
  {
    question: 'Can I work out without gym equipment?',
    answer:
      'Yes. The majority of workouts are completely bodyweight-based. A mat is helpful, and a sturdy chair or a clear wall is used in a few sessions. Optional equipment is always listed on the workout page.',
  },
  {
    question: 'Are daily poses suitable for beginners?',
    answer:
      'Absolutely. Every daily pose includes a difficulty rating, step-by-step instructions, breathing cues and beginner modifications. Start with the easier variation and add range or time as you feel ready.',
  },
  {
    question: 'How does the daily challenge work?',
    answer:
      'Each day a single challenge is selected deterministically from our library, so everyone gets the same challenge for that date. Start the timer, follow the modifications if needed, and mark it complete to build your streak.',
  },
  {
    question: 'Can I track workout progress?',
    answer:
      'Yes. Completed workouts, poses and challenges are saved on your device. Your dashboard shows total workouts, active minutes, streaks, weekly activity, monthly trends and achievement badges.',
  },
  {
    question: 'How do I choose a workout program?',
    answer:
      'Start with your fitness goal and experience level. The workout library lets you filter by category, difficulty, duration and search. If you are new, begin with the Beginner Bodyweight or Strength Foundations program.',
  },
  {
    question: 'Is FitAtHome free?',
    answer:
      'FitAtHome has a free plan that includes the daily pose, daily challenges, the basic workout library and workout history. Premium unlocks the full library, personalised programs, advanced tracking and detailed analytics. You can explore the plan comparison without entering any payment details.',
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'free',
    name: 'Free',
    tagline: 'Everything you need to build your first habit.',
    monthlyPrice: 0,
    annualMonthlyPrice: 0,
    annualTotal: 0,
    features: [
      'Daily workout pose',
      'Daily fitness challenge',
      'Basic workout library',
      'Workout history and streaks',
      'Weekly progress overview',
    ],
    missing: ['Full program library', 'Personalised programs', 'Detailed analytics', 'Premium challenges'],
    highlighted: false,
    cta: 'Start for free',
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'The complete FitAtHome experience, built around you.',
    monthlyPrice: 12,
    annualMonthlyPrice: 8,
    annualTotal: 96,
    features: [
      'Everything in the Free plan',
      'Complete workout library',
      'Personalised workout programs',
      'Advanced fitness tracking',
      'Premium challenges and badges',
      'Detailed analytics and trends',
      'Early access to new programs',
    ],
    missing: [],
    highlighted: true,
    cta: 'Try Premium',
  },
];

export const MEMBERSHIP_COMPARISON: MembershipComparison[] = [
  { label: 'Daily workout pose', free: true, premium: true },
  { label: 'Daily fitness challenge', free: true, premium: true },
  { label: 'Basic workout library', free: '6 workouts', premium: '14+ workouts' },
  { label: 'Workout history and streaks', free: true, premium: true },
  { label: 'Personalised programs', free: false, premium: true },
  { label: 'Advanced progress analytics', free: false, premium: true },
  { label: 'Premium challenges', free: false, premium: true },
  { label: 'Achievement badges', free: 'Core set', premium: 'Full set' },
  { label: 'New program early access', free: false, premium: true },
];

export const HOW_IT_WORKS: HowItWorksStep[] = [
  {
    number: '01',
    title: 'Pick your daily focus',
    description:
      'Open today’s pose or choose a guided program that matches your goal, mood and the time you have.',
    icon: 'sparkles',
  },
  {
    number: '02',
    title: 'Train with the guided player',
    description:
      'Follow clear demonstrations, set timers and rest intervals. Pause, skip or modify any movement.',
    icon: 'play',
  },
  {
    number: '03',
    title: 'Watch your consistency grow',
    description:
      'Every session updates your streaks, activity charts, minutes and achievement badges automatically.',
    icon: 'chart-line',
  },
];

export const WHY_FITATHOME: FeatureItem[] = [
  {
    icon: 'house',
    title: 'Made for small spaces',
    description: 'A mat-sized workout area is enough. No gym commute, no queue for the squat rack.',
  },
  {
    icon: 'shield-check',
    title: 'Guided, not guessed',
    description: 'Clear positioning, breathing and safety cues help you train with confidence.',
  },
  {
    icon: 'clock',
    title: 'Fits your real schedule',
    description: 'Choose from 12 to 30 minute sessions and filter by the time you actually have.',
  },
  {
    icon: 'trending-up',
    title: 'Progress you can see',
    description: 'Streaks, minutes, calories and charts turn small daily actions into visible momentum.',
  },
];

export const BENEFITS: FeatureItem[] = [
  {
    icon: 'heart-pulse',
    title: 'Move more, feel better',
    description:
      'Consistent movement supports energy, mood and everyday strength. Start where you are and build gently.',
  },
  {
    icon: 'biceps',
    title: 'Strength without equipment',
    description:
      'Bodyweight training uses your own body as resistance, so you can build strength anywhere.',
  },
  {
    icon: 'leaf',
    title: 'A sustainable rhythm',
    description:
      'Short, repeatable sessions beat occasional heroic efforts. FitAtHome is designed around consistency.',
  },
];

export const HOME_STATS: StatItem[] = [
  { value: '12k+', label: 'members moving', description: 'Training at home across 40+ countries' },
  { value: '120+', label: 'guided movements', description: 'From first push-up to full flows' },
  { value: '4.9', label: 'average rating', description: 'From early members' },
  { value: '15 min', label: 'daily average', description: 'Enough to build real momentum' },
];

export const FITNESS_GOAL_OPTIONS: FitnessGoalOption[] = [
  {
    value: 'Lose Weight' as const,
    title: 'Lose Weight',
    description: 'Low-impact cardio and strength intervals that build a routine you can keep.',
    icon: 'flame',
    accent: '#f0d9b7',
  },
  {
    value: 'Build Muscle' as const,
    title: 'Build Muscle',
    description: 'Progressive bodyweight strength for the chest, back, arms, legs and core.',
    icon: 'biceps',
    accent: '#c8d9bd',
  },
  {
    value: 'Improve Endurance' as const,
    title: 'Improve Endurance',
    description: 'Steady and interval-based sessions that help your heart and lungs keep up.',
    icon: 'activity',
    accent: '#c5d6e2',
  },
  {
    value: 'Increase Flexibility' as const,
    title: 'Increase Flexibility',
    description: 'Mobility flows and stretches to ease stiffness and move more freely.',
    icon: 'stretch',
    accent: '#e3d4c6',
  },
  {
    value: 'Maintain Fitness' as const,
    title: 'Maintain Fitness',
    description: 'Balanced full-body sessions that keep the momentum you already have.',
    icon: 'heart-pulse',
    accent: '#d4d9c2',
  },
  {
    value: 'Improve Overall Health' as const,
    title: 'Improve Overall Health',
    description: 'A mix of gentle strength, cardio and mobility for everyday wellbeing.',
    icon: 'heart',
    accent: '#e6cfd0',
  },
];

export const GOAL_WORKOUT_MAP: Record<string, string[]> = {
  'Lose Weight': ['weight-loss-starter', 'fat-burn-hiit', 'full-body-ignite'],
  'Build Muscle': ['muscle-builder-upper', 'upper-body-sculpt', 'total-body-strength'],
  'Improve Endurance': ['fat-burn-hiit', 'full-body-ignite', 'weight-loss-starter'],
  'Increase Flexibility': ['morning-yoga-flow', 'desk-reset-stretch', 'flow-and-mobility'],
  'Maintain Fitness': ['full-body-ignite', 'beginner-bodyweight', 'total-body-strength'],
  'Improve Overall Health': ['beginner-bodyweight', 'morning-yoga-flow', 'weight-loss-starter'],
};

export const HOME_CATEGORIES = [
  { label: 'HIIT', query: 'HIIT', image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?auto=format&fit=crop&w=900&q=80', description: 'Short, sharp, sweaty' },
  { label: 'Core Training', query: 'Core Training', image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=900&q=80', description: 'Build from the centre' },
  { label: 'Strength Training', query: 'Strength Training', image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=900&q=80', description: 'Stronger every week' },
  { label: 'Yoga & Flexibility', query: 'Yoga & Flexibility', image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=900&q=80', description: 'Move and breathe' },
  { label: 'Full Body', query: 'Full Body', image: 'https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=900&q=80', description: 'Everything, all at once' },
];
