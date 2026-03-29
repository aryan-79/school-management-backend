// In your @myorg/rollup-config package

import path from 'node:path';
import resolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import typescript from '@rollup/plugin-typescript';
import { globSync } from 'glob';
import type { Plugin, RollupOptions } from 'rollup';
import postcss from 'rollup-plugin-postcss';
import { visualizer } from 'rollup-plugin-visualizer';
import preserveDirectives from 'rollup-preserve-directives';

export interface LibraryConfigOptions {
  srcDir?: string;
  outDir?: string;
  entryPatterns?: string[];
  external?: string[];
  tsconfig?: string;
  tsCompilerOptions?: Record<string, any>;
  minify?: boolean;
  sourcemap?: boolean;
  additionalPlugins?: Plugin[];
  /**
   * Enable bundle analysis
   * @default process.env.ANALYZE === 'true'
   */
  analyze?: boolean;
  /**
   * Visualizer template type
   * @default 'treemap'
   */
  analyzeTemplate?: 'sunburst' | 'treemap' | 'network' | 'raw-data' | 'list';
  /**
   * Custom filename for analysis output
   * @default 'build-stats.html'
   */
  analyzeFilename?: string;
}

/**
 * Plugin to log bundle sizes to console
 */
function bundleSizeLogger(): Plugin {
  return {
    name: 'bundle-size-logger',
    generateBundle(options, bundle) {
      console.log('\n📊 Bundle Analysis:\n');

      const sizes: Record<string, { raw: number; gzip: number }> = {};
      let totalSize = 0;

      for (const [fileName, chunk] of Object.entries(bundle)) {
        if (chunk.type === 'chunk') {
          const size = chunk.code.length;
          totalSize += size;

          sizes[fileName] = {
            raw: size,
            gzip: Math.round(size * 0.3), // Rough estimate
          };
        }
      }

      // Sort by size
      const sorted = Object.entries(sizes)
        .sort(([, a], [, b]) => b.raw - a.raw)
        .slice(0, 10); // Top 10

      console.table(
        Object.fromEntries(
          sorted.map(([file, size]) => [
            file,
            {
              'Size (KB)': (size.raw / 1024).toFixed(2),
              'Gzip (KB)': (size.gzip / 1024).toFixed(2),
            },
          ]),
        ),
      );

      console.log(`\n💾 Total: ${(totalSize / 1024).toFixed(2)} KB`);
      console.log(`📦 Estimated Gzip: ${((totalSize * 0.3) / 1024).toFixed(2)} KB\n`);

      // Warnings
      if (totalSize > 500 * 1024) {
        console.warn('!  Warning: Total bundle size exceeds 500 KB');
      }
    },
  };
}

export function createLibraryConfig(options: LibraryConfigOptions = {}) {
  const {
    srcDir = 'src',
    outDir = 'dist',
    entryPatterns = [`${srcDir}/**/*.tsx`, `${srcDir}/**/*.ts`],
    external = ['react', 'react-dom', 'react/jsx-runtime'],
    tsconfig = './tsconfig.json',
    tsCompilerOptions = {},
    minify = true,
    sourcemap = true,
    additionalPlugins = [],
    analyze = process.env.ANALYZE === 'true',
    analyzeTemplate = 'treemap',
    analyzeFilename = 'build-stats.html',
  } = options;

  const config: RollupOptions = {
    input: Object.fromEntries(
      globSync(entryPatterns, { ignore: ['**/*.test.*', '**/*.spec.*'] }).map((file) => [
        path.relative(srcDir, file.slice(0, file.length - path.extname(file).length)),
        path.resolve(process.cwd(), file),
      ]),
    ),
    external,
    output: {
      dir: outDir,
      format: 'esm',
      sourcemap,
      preserveModules: true,
    },
    plugins: [
      resolve(),
      typescript({
        tsconfig,
        declaration: true,
        declarationMap: true,
        compilerOptions: tsCompilerOptions,
      }),
      preserveDirectives(),
      bundleSizeLogger(), // Always show console output
      ...(analyze
        ? [
            visualizer({
              open: false,
              filename: analyzeFilename,
              gzipSize: true,
              brotliSize: true,
              template: analyzeTemplate,
            }),
          ]
        : []),
      ...(minify ? [terser({ ecma: 2020 })] : []),
      ...additionalPlugins,
    ],
  };

  return config;
}

export interface CssBundleConfigOptions {
  src?: string;
  output?: string;
  additionalPlugins?: Plugin[];
  extract?: boolean;
  minimize?: boolean;
  analyze?: boolean;
}

export function createCssBundleConfig(options: CssBundleConfigOptions = {}): RollupOptions {
  const {
    src = './src/styles/styles.css',
    output = 'dist/index.css',
    extract = true,
    minimize = false,
    additionalPlugins = [],
    analyze = process.env.ANALYZE === 'true',
  } = options;

  return {
    input: src,
    output: [{ file: output }],
    plugins: [
      postcss({
        extract,
        minimize,
      }),
      ...(analyze
        ? [
            {
              name: 'css-size-logger',
              generateBundle(options, bundle) {
                for (const [fileName, output] of Object.entries(bundle)) {
                  if (output.type === 'asset' && fileName.endsWith('.css')) {
                    const size = output.source.length;
                    console.log(`\n💅 CSS Bundle: ${fileName}`);
                    console.log(`   Size: ${(size / 1024).toFixed(2)} KB`);
                    console.log(`   Minified: ${minimize ? 'Yes' : 'No'}\n`);
                  }
                }
              },
            } as Plugin,
          ]
        : []),
      ...additionalPlugins,
    ],
  };
}
