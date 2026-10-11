import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    foundation: 'src/foundation.ts',
    'tokens/mantine-theme': 'src/tokens/generated/mantine-theme.ts',
  },
  format: ['esm'],
  dts: true,
  // Keep dist: wiping it breaks running apps mid-build
  clean: false,
  sourcemap: true,
  external: ['react', 'react-dom'],
  loader: { '.png': 'dataurl', '.svg': 'dataurl' },
});
