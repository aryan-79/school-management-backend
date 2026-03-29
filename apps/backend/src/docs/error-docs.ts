import { FORBIDDEN_MESSAGE, UNAUTHORIZED_MESSAGE } from '@/lib/constants/messages';
import { responseSpec } from '@/lib/utils/open-api';

export const errorSpecs = {
  400: responseSpec('error', {
    description: 'Invalid data received',
  }),
  401: responseSpec('error', {
    description: UNAUTHORIZED_MESSAGE,
  }),
  403: responseSpec('error', {
    description: FORBIDDEN_MESSAGE,
  }),
  500: responseSpec('error', {
    description: 'Internal Server Error',
  }),
};
