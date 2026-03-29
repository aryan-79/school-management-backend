import { integer, jsonb, pgTable, text, timestamp, uuid, varchar } from 'drizzle-orm/pg-core';
import { users } from './auth-schema';
import { classes } from './classes';

export const students = pgTable('students', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: text('user_id')
    .notNull()
    .references(() => users.id, {
      onDelete: 'cascade',
    }),
  classId: uuid('class_id')
    .notNull()
    .references(() => classes.id, {
      onDelete: 'no action',
    }),
  rollNumber: varchar('roll_number', { length: 100 }).notNull().unique(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at')
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export const scholarships = pgTable('scholarships', {
  id: uuid('id').primaryKey().defaultRandom(),
  scholarship: integer('scholarship'),
  scholarshipExpires: timestamp('scholarship_exires'),
  studentId: uuid('student_id').references(() => students.id, {
    onDelete: 'set null',
  }),
});

//NOTE: Marks of students in each academic year
export const grades = pgTable('grades', {
  id: uuid('id').primaryKey().defaultRandom(),
  studentId: uuid('student_id')
    .notNull()
    .references(() => students.id, {
      onDelete: 'cascade',
    }),
  academicYear: varchar('academic_year', { length: 10 }).notNull(),
  scores:
    jsonb('scores').$type<
      {
        term: string;
        result: { subject: string; score: number }[];
      }[]
    >(),
});
