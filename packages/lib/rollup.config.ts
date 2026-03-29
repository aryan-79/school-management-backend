import { createLibraryConfig } from '@repo/rollup-config';
import { defineConfig } from 'rollup';

const libraryConfig = createLibraryConfig({
  entryPatterns: ['src/**/*.ts'],
  external: ['zod', 'date-fns'],
});

export default defineConfig([libraryConfig]);
