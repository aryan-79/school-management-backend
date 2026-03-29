// biome-ignore lint/style/useImportType: this will be used as value
import z from 'zod';
import { baseUserSchema } from '../base';

export const getAdminDetailsSchema = baseUserSchema;

export type AdminDetails = z.infer<typeof getAdminDetailsSchema>;
