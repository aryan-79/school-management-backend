import type { TeacherRegisterValues } from '@repo/lib';
import { integer, jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';
import { users } from './auth-schema';

export const teachers = pgTable('teachers', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: text('user_id')
    .notNull()
    .references(() => users.id, {
      onDelete: 'cascade',
    }),
  position: text('position').notNull(),
  salary: integer('salary').notNull(),
  qualifications: text('qualifications').notNull(),
  experiences: jsonb('experiences').$type<TeacherRegisterValues['experiences']>(),
  createdAt: timestamp().defaultNow().notNull(),
  updatedAt: timestamp()
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});
