import { integer, pgEnum, pgTable, text, timestamp } from 'drizzle-orm/pg-core';

export const resourceTypeEnum = pgEnum('resource_type', ['image', 'video', 'raw', 'auto']);

export const files = pgTable('files', {
  publicId: text('public_id').primaryKey().notNull(),
  url: text('url').notNull(),
  unsecureUrl: text('unsecure_url').notNull(),
  resourceType: resourceTypeEnum(),
  format: text('format'),
  width: integer('width'),
  height: integer('height'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
