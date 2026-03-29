import {
  DEFAULT_ALLOWED_FILE_TYPES,
  DEFAULT_ALLOWED_IMAGE_TYPES,
  DEFAULT_ALLOWED_PDF_TYPES,
  DEFAULT_ALLOWED_VIDEO_TYPES,
  DEFAULT_FILE_SIZE_LIMIT,
  DEFAULT_IMAGE_SIZE_LIMIT,
  DEFAULT_PDF_SIZE_LIMIT,
  DEFAULT_VIDEO_SIZE_LIMIT,
  type FileType,
} from '@/constants/files';

const invalidTypeMessage: Record<FileType, string> = {
  image: 'Invalid or Unsupported image type',
  video: 'Invalid or Unsupported video type',
  pdf: 'Invalid or Unsupported PDF file',
  other: 'Invalid or Unsupported file type',
};

type FileValidationConstraints = {
  type: FileType;
  max?: number;
  allowedTypes?: string[];
  sizeLimit?: number;
};

type ValidFileResult<T> =
  | {
      success: false;
      message: string;
    }
  | {
      success: true;
      input: T;
    };

/**
 * Validates file uploads by checking file count, types, and size constraints.
 * Supports validation of both single files and arrays of files with configurable limits.
 *
 * @template T - The input type, either File or File[]
 *
 * @param {T} input - The file or array of files to validate
 * @param {FileValidationConstraints} constraints - Validation configuration object
 * @param {FileType} constraints.type - Validation preset: 'image', 'video', 'pdf', or 'other'
 * @param {number} [constraints.max=5] - Maximum number of files allowed when input is an array (default: 5)
 * @param {string[]} [constraints.allowedTypes] - Optional array of allowed MIME types (e.g., ['image/jpeg', 'image/png'])
 * @param {number} [constraints.sizeLimit] - Optional maximum file size in bytes (defaults vary by type)
 *
 * @returns {ValidFileResult<T>} Validation result object
 * @returns {boolean} returns.success - Whether validation passed
 * @returns {string} [returns.message] - Error message if validation failed
 * @returns {T} [returns.input] - Original input if validation succeeded
 *
 * @example
 * // Validate a single image with defaults
 * const result = validateFile(imageFile, { type: 'image' });
 * if (result.success) {
 *   uploadFile(result.input);
 * }
 *
 * @example
 * // Validate video files
 * const result = validateFile(videoFile, { type: 'video' });
 * // Default: 50MB limit, mp4/webm/ogg/quicktime allowed
 *
 * @example
 * // Validate PDF files
 * const result = validateFile(pdfFile, { type: 'pdf' });
 * // Default: 10MB limit, application/pdf allowed
 *
 * @example
 * // Validate multiple files with custom constraints
 * const files = Array.from(input.files);
 * const result = validateFile(files, {
 *   type: 'other',
 *   max: 10,
 *   allowedTypes: ['application/pdf', 'image/png'],
 *   sizeLimit: 10 * 1024 * 1024  // 10 MB
 * });
 *
 * @example
 * // Handle validation errors
 * const result = validateFile(files, { type: 'image', max: 3 });
 * if (!result.success) {
 *   console.error(result.message);
 *   // Possible messages:
 *   // - "Maximum of 3 files accepted"
 *   // - "Invalid or Unsupported image type"
 *   // - "Exceeded size limit (Max size: 5 MB"
 * }
 *
 * @example
 * // Single file validation (max parameter is ignored)
 * const result = validateFile(singleFile, {
 *   type: 'image',
 *   max: 10  // Has no effect for single file
 * });
 *
 * @remarks
 * Default allowed types:
 * - Images: jpeg, png, webp, svg+xml, heic (5MB limit)
 * - Videos: mp4, webm, ogg, quicktime (50MB limit)
 * - PDF: application/pdf (10MB limit)
 * - Other: All image, video, PDF types plus xls, xlsx (5MB limit)
 *
 * Validation performs fail-fast checks in order:
 * 1. File count validation (only for arrays, checks if length > max)
 * 2. File type validation (all files must match allowed types)
 * 3. Size validation (all files must be within size limit)
 *
 * For arrays, ALL files must pass validation for success.
 * The max parameter only applies to File[] inputs and is ignored for single File inputs.
 */
export function validateFile<T extends File | File[]>(
  input: T,
  constraints: FileValidationConstraints,
): ValidFileResult<T> {
  const { type, max = 5, ...rest } = constraints;

  if (Array.isArray(input) && input.length > max) {
    return {
      success: false,
      message: `Maximum of ${max} files accepted`,
    };
  }

  let allowedTypes: string[];
  let sizeLimit: number;

  switch (type) {
    case 'image':
      allowedTypes =
        rest.allowedTypes && rest.allowedTypes.length > 0 ? rest.allowedTypes : DEFAULT_ALLOWED_IMAGE_TYPES;
      sizeLimit = rest.sizeLimit || DEFAULT_IMAGE_SIZE_LIMIT;
      break;
    case 'video':
      allowedTypes =
        rest.allowedTypes && rest.allowedTypes.length > 0 ? rest.allowedTypes : DEFAULT_ALLOWED_VIDEO_TYPES;
      sizeLimit = rest.sizeLimit || DEFAULT_VIDEO_SIZE_LIMIT;
      break;
    case 'pdf':
      allowedTypes = rest.allowedTypes && rest.allowedTypes.length > 0 ? rest.allowedTypes : DEFAULT_ALLOWED_PDF_TYPES;
      sizeLimit = rest.sizeLimit || DEFAULT_PDF_SIZE_LIMIT;
      break;
    case 'other':
      allowedTypes = rest.allowedTypes && rest.allowedTypes.length > 0 ? rest.allowedTypes : DEFAULT_ALLOWED_FILE_TYPES;
      sizeLimit = rest.sizeLimit || DEFAULT_FILE_SIZE_LIMIT;
      break;
    default:
      allowedTypes =
        rest.allowedTypes && rest.allowedTypes.length > 0 ? rest.allowedTypes : DEFAULT_ALLOWED_IMAGE_TYPES;
      sizeLimit = rest.sizeLimit || DEFAULT_IMAGE_SIZE_LIMIT;
  }

  function isWithinSizeLimit(inputToValidate: File | File[]) {
    if (Array.isArray(inputToValidate)) {
      return inputToValidate.every((file) => file.size <= sizeLimit);
    }
    return inputToValidate.size <= sizeLimit;
  }

  function isValidateFileType(inputToValidate: File | File[]) {
    if (Array.isArray(inputToValidate)) {
      return inputToValidate.every((file) => allowedTypes.includes(file.type));
    }
    return allowedTypes.includes(inputToValidate.type);
  }

  const sizeLimitExceededMessage = `Exceeded size limit (Max size: ${sizeLimit / (1024 * 1024)} MB`;

  if (!isValidateFileType(input)) {
    return {
      success: false,
      message: invalidTypeMessage[type],
    };
  }

  if (!isWithinSizeLimit(input)) {
    return {
      success: false,
      message: sizeLimitExceededMessage,
    };
  }

  return {
    success: true,
    input,
  };
}

export function getFileType(file: File): FileType {
  const fileType = file.type;
  if (fileType.startsWith('image')) {
    return 'image';
  }
  if (fileType.startsWith('video')) {
    return 'video';
  }
  if (fileType.includes('pdf')) {
    return 'pdf';
  }

  return 'other';
}

export function validateExtension(file: File, allowedExtensions: string[]) {
  const extension = file.name.toLowerCase().split('.').at(-1);
  if (!extension || !allowedExtensions.includes(extension)) {
    return {
      error: `Only ${allowedExtensions.join(', ')} are allowed`,
    };
  }

  return { error: null };
}
