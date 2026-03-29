export const allowedFileTypes = ['image', 'video', 'pdf', 'other'] as const;
export type FileType = (typeof allowedFileTypes)[number];

export const DEFAULT_ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml', 'image/heic'];
export const DEFAULT_IMAGE_SIZE_LIMIT = 5 * 1024 * 1024; // 5MiB in bytes

export const DEFAULT_ALLOWED_VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/ogg', 'video/quicktime'];
export const DEFAULT_VIDEO_SIZE_LIMIT = 50 * 1024 * 1024; // 50MiB in bytes

export const DEFAULT_ALLOWED_PDF_TYPES = ['application/pdf'];
export const DEFAULT_PDF_SIZE_LIMIT = 10 * 1024 * 1024; // 10MiB in bytes

export const DEFAULT_ALLOWED_FILE_TYPES = [
  ...DEFAULT_ALLOWED_IMAGE_TYPES,
  ...DEFAULT_ALLOWED_VIDEO_TYPES,
  ...DEFAULT_ALLOWED_PDF_TYPES,
  'application/vnd.ms-excel', // .xls (old Excel format)
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx (modern Excel format)
];

export const DEFAULT_FILE_SIZE_LIMIT = 5 * 1024 * 1024; // 5MiB in bytes
