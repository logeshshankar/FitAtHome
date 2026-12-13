import type { IconName } from '../shared/components/icon/icons';

export type FitnessGoal =
  | 'Lose Weight'
  | 'Build Muscle'
  | 'Improve Endurance'
  | 'Increase Flexibility'
  | 'Maintain Fitness'
  | 'Improve Overall Health';

export type ExperienceLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type MembershipPlan = 'free' | 'premium';

export interface UserPreferences {
  emailReminders: boolean;
  weeklySummary: boolean;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  avatar: string | null;
  age: number | null;
  heightCm: number | null;
  weightKg: number | null;
  goal: FitnessGoal;
  experience: ExperienceLevel;
  preferredDuration: number;
  plan: MembershipPlan;
  joinedAt: string;
  preferences: UserPreferences;
}

export interface LoginCredentials {
  email: string;
  password: string;
  remember: boolean;
}

export interface RegistrationPayload {
  fullName: string;
  email: string;
  password: string;
  experience: ExperienceLevel;
  goal: FitnessGoal;
}

export interface ProfileUpdate {
  fullName: string;
  email: string;
  age: number | null;
  heightCm: number | null;
  weightKg: number | null;
  goal: FitnessGoal;
  experience: ExperienceLevel;
  preferredDuration: number;
}

export interface FitnessGoalOption {
  value: FitnessGoal;
  title: string;
  description: string;
  icon: IconName;
  accent: string;
}
