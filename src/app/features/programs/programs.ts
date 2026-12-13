import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProgramService } from '../../core/services/program.service';
import { ToastService } from '../../core/services/toast.service';
import { FitnessProgram } from '../../core/data/programs.data';
import { Difficulty } from '../../models/exercise.model';
import { Workout } from '../../models/workout.model';
import { IconComponent } from '../../shared/components/icon/icon';
import { ModalComponent } from '../../shared/components/modal/modal';

interface PlanWeek {
  week: number;
  workouts: Workout[];
}

@Component({
  selector: 'app-programs-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, IconComponent, ModalComponent],
  templateUrl: './programs.html',
  styleUrl: './programs.scss',
})
export class ProgramsPage {
  private readonly programService = inject(ProgramService);
  private readonly toast = inject(ToastService);

  readonly programs = this.programService.all;
  readonly activeProgram = this.programService.activeProgram;
  readonly levels: Array<Difficulty | 'All'> = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  readonly level = signal<Difficulty | 'All'>('All');
  readonly query = signal('');

  readonly activeWeek = computed(() => {
    const program = this.activeProgram();
    return program ? this.programService.currentWeek(program) : 0;
  });

  readonly activeFirstWorkout = computed(() => {
    const program = this.activeProgram();
    if (!program) return null;
    const week = this.activeWeek();
    const workouts = this.programService.weekSchedule(program, week);
    return workouts[0] ?? null;
  });

  readonly filtered = computed(() => {
    const query = this.query().trim().toLowerCase();
    return this.programs.filter((program) => {
      const matchesLevel = this.level() === 'All' || program.level === this.level();
      const matchesQuery =
        !query ||
        program.title.toLowerCase().includes(query) ||
        program.tagline.toLowerCase().includes(query) ||
        program.focus.some((focus) => focus.toLowerCase().includes(query)) ||
        program.goal.toLowerCase().includes(query);
      return matchesLevel && matchesQuery;
    });
  });

  readonly selected = signal<FitnessProgram | null>(null);
  readonly planOpen = signal(false);
  readonly activePlanWeek = signal(1);

  readonly selectedWeeks = computed<PlanWeek[]>(() => {
    const program = this.selected();
    if (!program) return [];
    const schedule = this.programService.schedule(program);
    return Array.from({ length: program.durationWeeks }, (_, index) => {
      const week = index + 1;
      return {
        week,
        workouts: schedule.filter((entry) => entry.week === week).map((entry) => entry.workout),
      };
    });
  });

  setLevel(level: Difficulty | 'All'): void {
    this.level.set(level);
  }

  setQuery(value: string): void {
    this.query.set(value);
  }

  openPlan(program: FitnessProgram): void {
    this.selected.set(program);
    this.activePlanWeek.set(this.programService.isActive(program.id) ? this.activeWeek() : 1);
    this.planOpen.set(true);
  }

  closePlan(): void {
    this.planOpen.set(false);
  }

  startSelected(): void {
    const program = this.selected();
    if (!program) return;
    this.programService.start(program);
    this.activePlanWeek.set(1);
    this.toast.success(`${program.title} is now your active program. Week one starts whenever you are ready.`);
  }

  stopSelected(): void {
    const program = this.selected();
    if (!program) return;
    this.programService.stop();
    this.toast.info(`${program.title} removed from your active programs.`);
  }

  isSelectedActive(): boolean {
    const program = this.selected();
    return program ? this.programService.isActive(program.id) : false;
  }

  isActive(programId: string): boolean {
    return this.programService.isActive(programId);
  }
}
