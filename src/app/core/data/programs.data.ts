import { FitnessGoal } from '../../models/user.model';
import { Difficulty } from '../../models/exercise.model';
import { WORKOUT_IMAGES } from './media.data';

export interface FitnessProgram {
  id: string;
  title: string;
  tagline: string;
  description: string;
  level: Difficulty;
  goal: FitnessGoal;
  durationWeeks: number;
  sessionsPerWeek: number;
  image: string;
  focus: string[];
  equipment: string[];
  workoutIds: string[];
  highlights: string[];
}

const image = (id: string): string => WORKOUT_IMAGES[id];

export const PROGRAMS: FitnessProgram[] = [
  {
    id: 'strong-start',
    title: 'Strong Start',
    tagline: 'A gentle four-week on-ramp for brand-new home training.',
    description:
      'Three short sessions a week to teach the foundational patterns: squat, hinge, push, brace and breathe. Nothing fancy, nothing intimidating, just the basics done well.',
    level: 'Beginner',
    goal: 'Maintain Fitness',
    durationWeeks: 4,
    sessionsPerWeek: 3,
    image: image('beginner-bodyweight'),
    focus: ['Full body', 'Core', 'Mobility'],
    equipment: ['Mat'],
    workoutIds: [
      'beginner-bodyweight',
      'core-foundation',
      'full-body-ignite',
      'morning-yoga-flow',
    ],
    highlights: [
      'Every session has a beginner modification for each movement.',
      'Two rest days between strength sessions are built into the plan.',
      'Week four repeats the first week so you can feel the difference.',
    ],
  },
  {
    id: 'strength-foundations',
    title: 'Strength Foundations',
    tagline: 'Six weeks of progressive bodyweight strength.',
    description:
      'Build real pressing, squatting and hinging strength with a simple upper/lower split. Each week adds a little volume without adding equipment.',
    level: 'Intermediate',
    goal: 'Build Muscle',
    durationWeeks: 6,
    sessionsPerWeek: 4,
    image: image('strength-foundations'),
    focus: ['Upper body', 'Lower body', 'Core'],
    equipment: ['Mat', 'Sturdy chair'],
    workoutIds: [
      'strength-foundations',
      'upper-body-sculpt',
      'lower-body-strength',
      'total-body-strength',
      'core-foundation',
    ],
    highlights: [
      'Alternates upper and lower body so every area gets recovery.',
      'Core work is scheduled twice per week for transfer to every lift.',
      'The final week is a deload with quality reps only.',
    ],
  },
  {
    id: 'burn-and-build',
    title: 'Burn & Build',
    tagline: 'Four weeks of efficient, joint-friendly HIIT.',
    description:
      'Short intervals, generous rest and a strength block at the end of each week. Designed for busy schedules and small spaces.',
    level: 'Intermediate',
    goal: 'Lose Weight',
    durationWeeks: 4,
    sessionsPerWeek: 4,
    image: image('fat-burn-hiit'),
    focus: ['Cardio', 'Full body', 'Core'],
    equipment: ['Mat'],
    workoutIds: [
      'fat-burn-hiit',
      'weight-loss-starter',
      'full-body-ignite',
      'abs-and-obliques',
      'flow-and-mobility',
    ],
    highlights: [
      'Low-impact alternatives are listed for every cardio interval.',
      'One mobility session each week keeps the joints happy.',
      'Sessions range from 15 to 25 minutes.',
    ],
  },
  {
    id: 'mobility-reset',
    title: 'Mobility Reset',
    tagline: 'Three weeks to move more freely.',
    description:
      'A gentle daily-ish rhythm of flows, stretches and breathing. Ideal after long desk days, before bed, or as active recovery between strength blocks.',
    level: 'Beginner',
    goal: 'Increase Flexibility',
    durationWeeks: 3,
    sessionsPerWeek: 5,
    image: image('desk-reset-stretch'),
    focus: ['Mobility', 'Flexibility', 'Breathing'],
    equipment: ['Mat', 'Wall space'],
    workoutIds: [
      'morning-yoga-flow',
      'desk-reset-stretch',
      'flow-and-mobility',
      'core-foundation',
    ],
    highlights: [
      'Five short sessions per week, most under 20 minutes.',
      'No prior yoga experience needed.',
      'Progress by adding range, not by pushing into pain.',
    ],
  },
  {
    id: 'core-rebuild',
    title: 'Core Rebuild',
    tagline: 'Four weeks of deep core control and back care.',
    description:
      'A calm, deliberate program that teaches bracing, breathing and spinal control. Perfect if crunches leave your back unhappy.',
    level: 'Beginner',
    goal: 'Improve Overall Health',
    durationWeeks: 4,
    sessionsPerWeek: 3,
    image: image('core-foundation'),
    focus: ['Core', 'Lower back', 'Posture'],
    equipment: ['Mat'],
    workoutIds: [
      'core-foundation',
      'abs-and-obliques',
      'full-body-ignite',
      'flow-and-mobility',
    ],
    highlights: [
      'Emphasis on breathing and position over speed.',
      'Includes two restorative mobility sessions each week.',
      'Easily scaled with knee-down and shorter-hold modifications.',
    ],
  },
  {
    id: 'endurance-engine',
    title: 'Endurance Engine',
    tagline: 'Six weeks to a bigger, calmer engine.',
    description:
      'Steady cardio and interval work that builds capacity without pounding your joints. Ideal if stairs still feel harder than they should.',
    level: 'Advanced',
    goal: 'Improve Endurance',
    durationWeeks: 6,
    sessionsPerWeek: 3,
    image: image('weight-loss-starter'),
    focus: ['Cardio', 'Full body', 'Recovery'],
    equipment: ['Mat'],
    workoutIds: [
      'weight-loss-starter',
      'fat-burn-hiit',
      'full-body-ignite',
      'total-body-strength',
      'flow-and-mobility',
    ],
    highlights: [
      'Alternates steady sessions with controlled intervals.',
      'Recovery sessions are scheduled, not optional.',
      'Track your rest periods — they should get shorter by week six.',
    ],
  },
];

export const PROGRAM_LEVELS: Difficulty[] = ['Beginner', 'Intermediate', 'Advanced'];
