import { fileDeleteSchema, fileUploadSchema } from '@repo/lib';
import type { UploadApiOptions } from 'cloudinary';
import { Hono } from 'hono';
import { deleteFileSpecs, fileUploadSpecs } from '@/docs/upload-docs';
import { env } from '@/lib/utils/env';
import { createSuccessResponse } from '@/lib/utils/response';
import { validator } from '@/lib/utils/validator';
import { deleteFile, uploadFile } from '@/services/uploads';

const app = new Hono().basePath('/api/uploads');

app.post('/', fileUploadSpecs, validator('form', fileUploadSchema), async (c) => {
  const { file, variant } = c.req.valid('form');

  const options = {
    format: variant.type === 'image' ? variant.format : 'auto',
    transformation: {
      height: variant.type === 'image' ? variant.height : undefined,
      width: variant.type === 'image' ? variant.width : undefined,
      quality: 'auto:best',
      radius: variant.type === 'image' && variant.avatar && 'max',
      aspect_ratio: variant.type === 'image' && variant.avatar && 1,
      crop: variant.type === 'image' ? 'fill' : variant.type === 'video' ? 'pad' : undefined,
      gravity: variant.type === 'image' && variant.avatar && 'face:center',
    },
  } satisfies UploadApiOptions;

  const result = await uploadFile(file, options);

  return c.json(
    createSuccessResponse(
      {
        url: env.NODE_ENV === 'production' ? result.url : result.unsecureUrl,
        publicId: result.publicId,
        fileName: file.name,
      },
      'File uploaded successfully',
    ),
    201,
  );
});

app.delete('/', deleteFileSpecs, validator('json', fileDeleteSchema), async (c) => {
  const { publicId } = c.req.valid('json');
  await deleteFile(publicId);
  return c.json(
    createSuccessResponse(
      {
        result: 'ok',
      },
      'File deleted successfully',
    ),
  );
});

export default app;
