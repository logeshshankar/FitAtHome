import { Injectable, computed, signal } from '@angular/core';
import { FitnessProgram, PROGRAMS } from '../data/programs.data';
import { Workout } from '../../models/workout.model';
import { StorageService } from './storage.service';
import { WorkoutService } from './workout.service';

const ACTIVE_KEY = 'active-program';

interface ActiveProgram {
  programId: string;
  startedAt: string;
}

@Injectable({ providedIn: 'root' })
export class ProgramService {
  private readonly storage: StorageService;
  private readonly workouts: WorkoutService;

  readonly all: FitnessProgram[] = PROGRAMS;
  readonly active = signal<ActiveProgram | null>(null);

  readonly activeProgram = computed<FitnessProgram | null>(() => {
    const active = this.active();
    if (!active) return null;
    return this.all.find((program) => program.id === active.programId) ?? null;
  });

  readonly activeSince = computed(() => this.active()?.startedAt ?? null);

  constructor(storage: StorageService, workouts: WorkoutService) {
    this.storage = storage;
    this.workouts = workouts;
    this.active.set(this.storage.read<ActiveProgram | null>(ACTIVE_KEY, null));
  }

  getById(id: string): FitnessProgram | undefined {
    return this.all.find((program) => program.id === id);
  }

  resolve(program: FitnessProgram): Workout[] {
    return program.workoutIds
      .map((id) => this.workouts.getById(id))
      .filter((workout): workout is Workout => workout !== undefined);
  }

  schedule(program: FitnessProgram): { week: number; workout: Workout }[] {
    const workouts = this.resolve(program);
    if (workouts.length === 0) return [];

    return Array.from({ length: program.durationWeeks }, (_, weekIndex) =>
      Array.from({ length: program.sessionsPerWeek }, (_, sessionIndex) => {
        const workoutIndex = (weekIndex * program.sessionsPerWeek + sessionIndex) % workouts.length;
        return { week: weekIndex + 1, workout: workouts[workoutIndex] };
      }),
    ).flat();
  }

  start(program: FitnessProgram): void {
    const active: ActiveProgram = {
      programId: program.id,
      startedAt: new Date().toISOString(),
    };
    this.active.set(active);
    this.storage.write(ACTIVE_KEY, active);
  }

  stop(): void {
    this.active.set(null);
    this.storage.remove(ACTIVE_KEY);
  }

  isActive(programId: string): boolean {
    return this.activeProgram()?.id === programId;
  }

  currentWeek(program: FitnessProgram): number {
    const since = this.activeSince();
    if (!since) return 1;
    const days = Math.floor((Date.now() - new Date(since).getTime()) / 86_400_000);
    return Math.min(program.durationWeeks, Math.max(1, Math.floor(days / 7) + 1));
  }

  weekSchedule(program: FitnessProgram, week: number): Workout[] {
    return this.schedule(program)
      .filter((entry) => entry.week === week)
      .map((entry) => entry.workout);
  }
}
