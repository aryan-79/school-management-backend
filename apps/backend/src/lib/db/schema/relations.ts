import { relations } from 'drizzle-orm';
import { users } from './auth-schema';
import { classes, subjects } from './classes';
import { representatives } from './representatives';
import { grades, scholarships, students } from './students';
import { teachers } from './teachers';
import { transactions } from './transactions';

export const userRelations = relations(users, ({ one, many }) => ({
  student: one(students),
  teacher: one(teachers),
  transactions: many(transactions),
}));

/*NOTE: fields and references are required for child table (i.e table with the foreign key)*/
export const studentRelations = relations(students, ({ one, many }) => ({
  user: one(users, {
    fields: [students.userId],
    references: [users.id],
  }),
  grades: many(grades), //NOTE: grades table must have a foreign key pointing to students table for this relation to be valid
  class: one(classes, {
    fields: [students.classId],
    references: [classes.id],
  }),
  scholarships: many(scholarships),
}));

export const gradeRelations = relations(grades, ({ one }) => ({
  student: one(students, {
    fields: [grades.studentId],
    references: [students.id],
  }),
}));

export const teachersRelations = relations(teachers, ({ one, many }) => ({
  subjects: many(subjects),
  user: one(users, {
    fields: [teachers.userId],
    references: [users.id],
  }),
}));

export const representativesRelations = relations(representatives, ({ one }) => ({
  class: one(classes, {
    fields: [representatives.classId],
    references: [classes.id],
  }),
  classRepresentative: one(students, {
    fields: [representatives.classRepresentativeId],
    references: [students.id],
  }),
  coordinator: one(teachers, {
    fields: [representatives.coordinatorId],
    references: [teachers.id],
  }),
}));

export const classesRelations = relations(classes, ({ one, many }) => ({
  representatives: one(representatives),
  subjects: many(subjects),
}));

export const subjectsRelations = relations(subjects, ({ one }) => ({
  class: one(classes, {
    fields: [subjects.classId],
    references: [classes.id],
  }),
  teacher: one(teachers, {
    fields: [subjects.teacherId],
    references: [teachers.id],
  }),
}));

export const transactionsRelations = relations(transactions, ({ one }) => ({
  user: one(users, {
    fields: [transactions.party],
    references: [users.id],
  }),
}));

export const scholarshipRelations = relations(scholarships, ({ one }) => ({
  student: one(students, {
    fields: [scholarships.studentId],
    references: [students.id],
  }),
}));
