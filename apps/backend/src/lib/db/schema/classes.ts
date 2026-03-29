import { integer, jsonb, pgTable, text, timestamp, unique, uuid, varchar } from 'drizzle-orm/pg-core';
import { teachers } from './teachers';

export const classes = pgTable(
  'classes',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    grade: varchar('grade', { length: 50 }).notNull(),
    section: varchar('section', { length: 5 }),
    academicYear: varchar('academic_year', { length: 10 }).notNull(),
    feeAmount: integer('fee_amount').notNull(),
    exams:
      jsonb('exams').$type<
        {
          term: string;
          schedule: { subject: string; date: string; time: string }[];
        }[]
      >(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp()
      .defaultNow()
      .$onUpdate(() => new Date())
      .notNull(),
  },
  (table) => [unique().on(table.grade, table.section).nullsNotDistinct()],
);

export const subjects = pgTable(
  'subjects',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    subjectName: text('subject_name').notNull(),
    classId: uuid('class_id').references(() => classes.id, {
      onDelete: 'set null',
    }),
    teacherId: uuid('teacher_id').references(() => teachers.id, {
      onDelete: 'set null',
    }),
  },
  (table) => [unique().on(table.subjectName, table.classId).nullsNotDistinct()],
);
