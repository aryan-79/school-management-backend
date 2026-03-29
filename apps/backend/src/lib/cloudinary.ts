import { v2 as cloudinary } from 'cloudinary';
import { env } from '@/lib/utils/env';

cloudinary.config({
  cloud_name: env.CLOUDINARY_CLOUD_NAME,
  api_key: env.CLOUDINARY_API_KEY,
  api_secret: env.CLOUDINARY_API_SECRET,
  secure: env.NODE_ENV === 'production',
});

export default cloudinary;
