import { fileDeleteResponseSchema, fileUploadResponseSchema } from '@repo/lib';
import { describeRoute } from 'hono-openapi';
import { responseSpec } from '@/lib/utils/open-api';

const tags = ['File Uploads'];

export const fileUploadSpecs = describeRoute({
  tags,
  description: 'Upload a file to cloudinary',
  responses: {
    201: responseSpec('success', {
      description: 'File uploaded successfully',
      schema: fileUploadResponseSchema,
    }),
    400: responseSpec('error', {
      description: 'Invalid data received',
    }),
    500: responseSpec('error', {
      description: 'Failed to upload file',
    }),
  },
});

export const deleteFileSpecs = describeRoute({
  tags,
  description: 'Delete a file from cloudinary with public id',
  responses: {
    200: responseSpec('success', {
      description: 'File deleted successfully',
      schema: fileDeleteResponseSchema,
    }),
    500: responseSpec('error', {
      description: 'Failed to delete file',
    }),
  },
});
