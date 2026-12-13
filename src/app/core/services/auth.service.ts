import { Injectable, computed, signal } from '@angular/core';
import { Observable, delay, of, switchMap, throwError } from 'rxjs';
import {
  FitnessGoal,
  LoginCredentials,
  MembershipPlan,
  ProfileUpdate,
  RegistrationPayload,
  User,
  UserPreferences,
} from '../../models/user.model';
import { ProgressService } from './progress.service';
import { StorageService } from './storage.service';

interface StoredAccount extends User {
  password: string;
}

interface Session {
  userId: string;
  remember: boolean;
}

const ACCOUNTS_KEY = 'accounts';
const SESSION_KEY = 'session';
const DEMO_EMAIL = 'demo@fitathome.com';
const DEMO_PASSWORD = 'fitathome';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly storage: StorageService;
  private readonly progress: ProgressService;

  readonly currentUser = signal<User | null>(null);
  readonly isAuthenticated = computed(() => this.currentUser() !== null);
  readonly isPremium = computed(() => this.currentUser()?.plan === 'premium');
  readonly initials = computed(() => {
    const name = this.currentUser()?.fullName ?? '';
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');
  });

  constructor(storage: StorageService, progress: ProgressService) {
    this.storage = storage;
    this.progress = progress;
    this.seedDemoAccount();
    this.currentUser.set(this.restoreSession());
  }

  get demoCredentials(): { email: string; password: string } {
    return { email: DEMO_EMAIL, password: DEMO_PASSWORD };
  }

  login(credentials: LoginCredentials): Observable<User> {
    return of(null).pipe(
      delay(700),
      switchMap(() => {
        const email = credentials.email.trim().toLowerCase();
        const account = this.accounts().find((item) => item.email.toLowerCase() === email);

        if (!account || account.password !== credentials.password) {
          return throwError(() => new Error('Incorrect email or password. Please try again.'));
        }

        this.startSession(account, credentials.remember);
        if (account.email.toLowerCase() === DEMO_EMAIL) {
          this.progress.seedDemoHistory();
        }
        return of(this.toUser(account));
      }),
    );
  }

  loginAsDemo(): Observable<User> {
    return this.login({ ...this.demoCredentials, remember: true });
  }

  register(payload: RegistrationPayload): Observable<User> {
    return of(null).pipe(
      delay(800),
      switchMap(() => {
        const email = payload.email.trim().toLowerCase();
        const exists = this.accounts().some((item) => item.email.toLowerCase() === email);
        if (exists) {
          return throwError(() => new Error('An account with this email already exists.'));
        }

        const account: StoredAccount = {
          id: this.createId(),
          fullName: payload.fullName.trim(),
          email,
          password: payload.password,
          avatar: null,
          age: null,
          heightCm: null,
          weightKg: null,
          goal: payload.goal,
          experience: payload.experience,
          preferredDuration: 20,
          plan: 'free',
          joinedAt: new Date().toISOString(),
          preferences: { emailReminders: true, weeklySummary: true },
        };

        this.saveAccounts([...this.accounts(), account]);
        this.startSession(account, true);
        return of(this.toUser(account));
      }),
    );
  }

  updateProfile(update: ProfileUpdate): Observable<User> {
    return of(null).pipe(
      delay(650),
      switchMap(() => {
        const current = this.currentUser();
        if (!current) {
          return throwError(() => new Error('You need to be signed in to update your profile.'));
        }

        const email = update.email.trim().toLowerCase();
        const emailTaken = this.accounts().some(
          (account) => account.id !== current.id && account.email.toLowerCase() === email,
        );
        if (emailTaken) {
          return throwError(() => new Error('That email is already used by another account.'));
        }

        const accounts = this.accounts().map((account) =>
          account.id === current.id ? { ...account, ...update, email } : account,
        );
        this.saveAccounts(accounts);
        const updated = accounts.find((account) => account.id === current.id);
        const user = updated ? this.toUser(updated) : current;
        this.currentUser.set(user);
        return of(user);
      }),
    );
  }

  updateAvatar(avatar: string | null): void {
    this.patchCurrent({ avatar });
  }

  setGoal(goal: FitnessGoal): void {
    this.patchCurrent({ goal });
  }

  updatePreferences(preferences: UserPreferences): void {
    this.patchCurrent({ preferences });
  }

  upgradeToPremium(): Observable<User> {
    return of(null).pipe(
      delay(900),
      switchMap(() => {
        const current = this.currentUser();
        if (!current) {
          return throwError(() => new Error('Please sign in before changing your plan.'));
        }
        this.patchCurrent({ plan: 'premium' });
        return of(this.currentUser() as User);
      }),
    );
  }

  setPlan(plan: MembershipPlan): void {
    this.patchCurrent({ plan });
  }

  logout(): void {
    this.storage.remove(SESSION_KEY, 'local');
    this.storage.remove(SESSION_KEY, 'session');
    this.currentUser.set(null);
  }

  forgotPassword(email: string): Observable<string> {
    return of(email).pipe(delay(700));
  }

  deleteLocalAccountData(): void {
    this.storage.clearAll();
    this.currentUser.set(null);
  }

  private patchCurrent(patch: Partial<User>): void {
    const current = this.currentUser();
    if (!current) return;

    const accounts = this.accounts().map((account) =>
      account.id === current.id ? { ...account, ...patch } : account,
    );
    this.saveAccounts(accounts);
    this.currentUser.set({ ...current, ...patch });
  }

  private startSession(account: StoredAccount, remember: boolean): void {
    this.storage.write<Session>(SESSION_KEY, { userId: account.id, remember }, remember ? 'local' : 'session');
    this.currentUser.set(this.toUser(account));
  }

  private restoreSession(): User | null {
    const session =
      this.storage.read<Session | null>(SESSION_KEY, null, 'local') ??
      this.storage.read<Session | null>(SESSION_KEY, null, 'session');

    if (!session) return null;
    const account = this.accounts().find((item) => item.id === session.userId);
    return account ? this.toUser(account) : null;
  }

  private accounts(): StoredAccount[] {
    return this.storage.read<StoredAccount[]>(ACCOUNTS_KEY, []);
  }

  private saveAccounts(accounts: StoredAccount[]): void {
    this.storage.write(ACCOUNTS_KEY, accounts);
  }

  private seedDemoAccount(): void {
    const accounts = this.accounts();
    if (accounts.some((account) => account.email.toLowerCase() === DEMO_EMAIL)) return;

    const demo: StoredAccount = {
      id: 'demo-member',
      fullName: 'Alex Morgan',
      email: DEMO_EMAIL,
      password: DEMO_PASSWORD,
      avatar: null,
      age: 29,
      heightCm: 172,
      weightKg: 68,
      goal: 'Maintain Fitness',
      experience: 'Intermediate',
      preferredDuration: 20,
      plan: 'premium',
      joinedAt: new Date(2025, 0, 12).toISOString(),
      preferences: { emailReminders: true, weeklySummary: true },
    };

    this.saveAccounts([...accounts, demo]);
  }

  private toUser(account: StoredAccount): User {
    const { password: _password, ...user } = account;
    return user;
  }

  private createId(): string {
    return `user-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }
}
