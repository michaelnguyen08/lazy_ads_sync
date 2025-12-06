import { defineConfig } from 'tsdown';
import fs from 'node:fs';
import path from 'node:path';

export default defineConfig([
  {
    entry: ['src/**/*.ts', '!src/index.ts'],
    noExternal: ['apps-script-oauth2'],
    format: 'cjs',
    outputOptions: {
      dir: 'dist/cjs',
      entryFileNames: '[name].js',
      exports: 'named',
    },
    dts: false,
    treeshake: false,
    inputOptions: {
      onwarn: (warning, rollupWarn) => {
        if (warning.code === 'EVAL' && warning.id?.includes('apps-script-oauth2')) {
          return;
        }
        rollupWarn(warning);
      },
    },
    hooks: {
      'build:done': async () => {
        const distDir = path.resolve(__dirname, 'dist/cjs');
        const targetDir = path.resolve(__dirname, '../../.appsscript/server');
        fs.rmSync(targetDir, { recursive: true, force: true });
        fs.mkdirSync(targetDir, { recursive: true });
        fs.readdirSync(distDir).forEach((file) => {
          const srcPath = path.join(distDir, file);
          const destPath = path.join(targetDir, file);
          fs.copyFileSync(srcPath, destPath);
        });
      },
    },
  },
  {
    entry: 'src/index.ts',
    outDir: 'dist/esm',
    format: 'esm',
    exports: {
      devExports: true,
    },
  },
]);
