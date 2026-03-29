import { getFileType } from '@repo/lib';
import type { UploadApiOptions, UploadApiResponse } from 'cloudinary';
import { eq } from 'drizzle-orm';
import { HTTPException } from 'hono/http-exception';
import cloudinary from '@/lib/cloudinary';
import db from '@/lib/db';
import { files } from '@/lib/db/schema';

export async function uploadFile(file: File, options?: UploadApiOptions) {
  const fileType = getFileType(file);

  console.log(fileType);

  let uploadFolder: string;

  switch (fileType) {
    case 'image':
      uploadFolder = 'images';
      break;
    case 'video':
      uploadFolder = 'videos';
      break;
    case 'pdf':
      uploadFolder = 'pdfs';
      break;
    case 'other':
      uploadFolder = 'others';
      break;
    default:
      uploadFolder = 'others';
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const result = await new Promise<UploadApiResponse | undefined>((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        ...options,
        folder: uploadFolder,
        resource_type: 'auto',
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      },
    );
    uploadStream.end(buffer);
  });

  if (!result) {
    throw new HTTPException(500, { message: 'Failed to upload file' });
  }

  // don't await let it happen in background. this table is for logs, optionally to lookup details
  db.insert(files)
    .values({
      url: result.secure_url,
      unsecureUrl: result.url,
      publicId: result.public_id,
      resourceType: result.resource_type,
      format: result.format,
      width: result.width,
      height: result.height,
    })
    .catch((err) => {
      console.log('Failed to write upload details to db: ', err);
    });

  return {
    url: result.secure_url,
    unsecureUrl: result.url,
    publicId: result.public_id,
    resourceType: result.resource_type,
    format: result.format,
    bytes: result.bytes,
    width: result.width,
    height: result.height,
  };
}

export async function deleteFile(publicId: string) {
  const result = await cloudinary.uploader.destroy(publicId);

  if (result.result !== 'ok' && result.result !== 'not found') {
    throw new HTTPException(500, { message: 'Failed to delete file from Cloudinary' });
  }

  db.delete(files)
    .where(eq(files.publicId, publicId))
    .catch((err) => {
      console.log('Failed to delete file record from db:', err);
    });
}
