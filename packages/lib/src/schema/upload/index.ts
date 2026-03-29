import z from 'zod';

const fileVariantSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('image'),
    format: z.enum(['png', 'jpg', 'jpeg', 'webp']),
    height: z
      .number()
      .optional()
      .refine(
        (ctx) => {
          if (ctx === undefined || ctx > 0) {
            return true;
          }
          return false;
        },
        {
          error: 'Height must be a positive number if explicit height is provided',
        },
      ),

    width: z
      .number()
      .optional()
      .refine(
        (ctx) => {
          if (ctx === undefined || ctx > 0) {
            return true;
          }
          return false;
        },
        {
          error: 'Width must be a positive number if explicit height is provided',
        },
      ),
    avatar: z.boolean().optional(),
  }),
  z.object({
    type: z.literal('video'),
    height: z
      .number()
      .optional()
      .refine(
        (ctx) => {
          if (ctx === undefined || ctx > 0) {
            return true;
          }
          return false;
        },
        {
          error: 'Height must be a positive number if explicit height is provided',
        },
      ),

    width: z
      .number()
      .optional()
      .refine(
        (ctx) => {
          if (ctx === undefined || ctx > 0) {
            return true;
          }
          return false;
        },
        {
          error: 'Width must be a positive number if explicit height is provided',
        },
      ),
  }),
  z.object({
    type: z.literal('raw'),
  }),
]);

export const fileUploadSchema = z.object({
  file: z.file(),
  variant: z
    .json()
    .refine((ctx) => {
      const stringified = ctx?.toString();
      if (!stringified) {
        return false;
      }
      return fileVariantSchema.safeParse(JSON.parse(stringified)).success;
    })
    .transform((ctx) => {
      // biome-ignore lint/style/noNonNullAssertion: ctx should exist
      return fileVariantSchema.parse(JSON.parse(ctx!.toString()));
    }),
});

export const fileDeleteSchema = z.object({
  publicId: z.string().min(1, 'Image public id is required'),
});

export const fileUploadResponseSchema = z.object({
  url: z.url(),
  publicId: z.string(),
  fileName: z.string(),
});

export const fileDeleteResponseSchema = z.object({
  result: z.string().default('ok'),
});

export type FileUploadInput = z.infer<typeof fileUploadSchema>;
export type FileDeleteInput = z.infer<typeof fileDeleteSchema>;
export type FileUploadResponse = z.infer<typeof fileUploadResponseSchema>;
export type FileDeleteResponse = z.infer<typeof fileDeleteResponseSchema>;
