import { pgTable, uuid } from 'drizzle-orm/pg-core';
import { classes } from './classes';
import { students } from './students';
import { teachers } from './teachers';

export const representatives = pgTable('representatives', {
  id: uuid('id').primaryKey().defaultRandom(),
  classId: uuid('class_id')
    .notNull()
    .unique()
    .references(() => classes.id, {
      onDelete: 'cascade',
    }),
  classRepresentativeId: uuid('class_representative_id').references(() => students.id, {
    onDelete: 'set null',
  }),
  coordinatorId: uuid('coordinator_id').references(() => teachers.id, {
    onDelete: 'set null',
  }),
});
