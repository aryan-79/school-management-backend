import { resolver } from 'hono-openapi';
import z from 'zod';

type ResponseFormat = 'success' | 'error';

type SuccessResponseInput = {
  description: string;
  schema: z.ZodType;
};

type ErrorResponseInput = {
  description: string;
};

export function responseSpec<Format extends ResponseFormat>(
  format: Format,
  body: Format extends 'success' ? SuccessResponseInput : ErrorResponseInput,
) {
  if (format === 'success') {
    const successBody = body as SuccessResponseInput;
    return successResponseContent(successBody.description, successBody.schema);
  }

  return errorResponseContent(body.description);
}

/**
 * @description Creates standardized success response schema
 * @example
 * {
 *   "success": true,
 *   "message": "User created",
 *   "data": { "id": "uuid" }
 * }
 */
function successResponseContent<T extends z.ZodType>(description: string, schema: T) {
  return {
    description,
    content: {
      'application/json': {
        schema: resolver(
          z.object({
            success: z.boolean().default(true),
            message: z.literal(description),
            data: schema,
          }),
        ),
      },
    },
  };
}

/**
 * @description Creates standardized error response schema
 * @example
 * {
 *   "success": false,
 *   "message": "Unauthorized"
 * }
 */
function errorResponseContent(description: string) {
  return {
    description,
    content: {
      'application/json': {
        schema: resolver(
          z.object({
            success: z.boolean().default(false),
            message: z.literal(description),
          }),
        ),
      },
    },
  };
}
