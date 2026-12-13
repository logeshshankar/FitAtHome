import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/guards/auth.guard';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout';
import { MainLayoutComponent } from './layouts/main-layout/main-layout';

export const routes: Routes = [
  {
    path: 'login',
    component: AuthLayoutComponent,
    canActivate: [guestGuard],
    children: [
      {
        path: '',
        title: 'Log in · FitAtHome',
        loadComponent: () => import('./features/authentication/login/login').then((m) => m.LoginPage),
      },
    ],
  },
  {
    path: 'register',
    component: AuthLayoutComponent,
    canActivate: [guestGuard],
    children: [
      {
        path: '',
        title: 'Create your account · FitAtHome',
        loadComponent: () =>
          import('./features/authentication/register/register').then((m) => m.RegisterPage),
      },
    ],
  },
  {
    path: 'workout-player/:id',
    title: 'Guided workout · FitAtHome',
    loadComponent: () =>
      import('./features/workout-player/workout-player').then((m) => m.WorkoutPlayerPage),
  },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        title: 'FitAtHome — Your Fitness. Your Space. Your Strength.',
        loadComponent: () => import('./features/home/home').then((m) => m.HomePage),
      },
      {
        path: 'daily-pose',
        title: 'Daily Workout Pose · FitAtHome',
        loadComponent: () =>
          import('./features/daily-pose/daily-pose').then((m) => m.DailyPosePage),
      },
      {
        path: 'daily-pose/:id',
        title: 'Pose details · FitAtHome',
        loadComponent: () =>
          import('./features/daily-pose/pose-details/pose-details').then((m) => m.PoseDetailsPage),
      },
      {
        path: 'workouts',
        title: 'Workout Library · FitAtHome',
        loadComponent: () =>
          import('./features/workout-library/workout-library').then((m) => m.WorkoutLibraryPage),
      },
      {
        path: 'workouts/:id',
        title: 'Workout details · FitAtHome',
        loadComponent: () =>
          import('./features/workout-details/workout-details').then((m) => m.WorkoutDetailsPage),
      },
      {
        path: 'programs',
        title: 'Workout Programs · FitAtHome',
        loadComponent: () => import('./features/programs/programs').then((m) => m.ProgramsPage),
      },
      {
        path: 'challenges',
        title: 'Daily Fitness Challenges · FitAtHome',
        loadComponent: () => import('./features/challenges/challenges').then((m) => m.ChallengesPage),
      },
      {
        path: 'dashboard',
        title: 'Your Dashboard · FitAtHome',
        canActivate: [authGuard],
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.DashboardPage),
      },
      {
        path: 'profile',
        title: 'Your Profile · FitAtHome',
        canActivate: [authGuard],
        loadComponent: () => import('./features/profile/profile').then((m) => m.ProfilePage),
      },
      {
        path: 'fitness-goals',
        title: 'Fitness Goals · FitAtHome',
        canActivate: [authGuard],
        loadComponent: () =>
          import('./features/fitness-goals/fitness-goals').then((m) => m.FitnessGoalsPage),
      },
      {
        path: 'membership',
        title: 'Membership Plans · FitAtHome',
        loadComponent: () =>
          import('./features/membership/membership').then((m) => m.MembershipPage),
      },
      {
        path: 'about',
        title: 'About Us · FitAtHome',
        loadComponent: () => import('./features/about/about').then((m) => m.AboutPage),
      },
      {
        path: '**',
        title: 'Page not found · FitAtHome',
        loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFoundPage),
      },
    ],
  },
];
