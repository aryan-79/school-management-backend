import type z from 'zod';
import type { paginationSchema } from './base';

export * from './admin';
export * from './auth';
export * from './classes';
export * from './students';
export * from './subjects';
export * from './teachers';
export * from './transactions';
export * from './upload';

export type PaginationInput = z.infer<typeof paginationSchema>;
