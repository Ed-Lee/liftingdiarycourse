import {
  pgTable,
  pgEnum,
  serial,
  varchar,
  integer,
  numeric,
  text,
  boolean,
  timestamp,
} from 'drizzle-orm/pg-core';

export const categoryEnum = pgEnum('category', [
  'compound',
  'isolation',
  'cardio',
  'stretching',
]);

export const weightUnitEnum = pgEnum('weight_unit', ['kg', 'lbs']);

export const muscleGroups = pgTable('muscle_groups', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 100 }).unique().notNull(),
});

export const exercises = pgTable('exercises', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 200 }).unique().notNull(),
  muscleGroupId: integer('muscle_group_id').references(() => muscleGroups.id),
  category: categoryEnum('category').notNull(),
  description: text('description'),
});

export const workouts = pgTable('workouts', {
  id: serial('id').primaryKey(),
  userId: varchar('user_id', { length: 255 }).notNull(),
  title: varchar('title', { length: 200 }),
  notes: text('notes'),
  startedAt: timestamp('started_at').notNull(),
  finishedAt: timestamp('finished_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const workoutExercises = pgTable('workout_exercises', {
  id: serial('id').primaryKey(),
  workoutId: integer('workout_id')
    .notNull()
    .references(() => workouts.id, { onDelete: 'cascade' }),
  exerciseId: integer('exercise_id')
    .notNull()
    .references(() => exercises.id),
  order: integer('order').notNull(),
  notes: text('notes'),
});

export const sets = pgTable('sets', {
  id: serial('id').primaryKey(),
  workoutExerciseId: integer('workout_exercise_id')
    .notNull()
    .references(() => workoutExercises.id, { onDelete: 'cascade' }),
  setNumber: integer('set_number').notNull(),
  reps: integer('reps'),
  weight: numeric('weight', { precision: 6, scale: 2 }),
  weightUnit: weightUnitEnum('weight_unit').default('kg').notNull(),
  durationSeconds: integer('duration_seconds'),
  distanceMeters: numeric('distance_meters', { precision: 8, scale: 2 }),
  rpe: integer('rpe'),
  isWarmup: boolean('is_warmup').default(false).notNull(),
  completedAt: timestamp('completed_at').defaultNow().notNull(),
});

// Inferred TypeScript types
export type MuscleGroup = typeof muscleGroups.$inferSelect;
export type NewMuscleGroup = typeof muscleGroups.$inferInsert;

export type Exercise = typeof exercises.$inferSelect;
export type NewExercise = typeof exercises.$inferInsert;

export type Workout = typeof workouts.$inferSelect;
export type NewWorkout = typeof workouts.$inferInsert;

export type WorkoutExercise = typeof workoutExercises.$inferSelect;
export type NewWorkoutExercise = typeof workoutExercises.$inferInsert;

export type Set = typeof sets.$inferSelect;
export type NewSet = typeof sets.$inferInsert;
