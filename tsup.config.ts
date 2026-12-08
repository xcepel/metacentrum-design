// Copyright 2026 Kateřina Čepelková
// SPDX-License-Identifier: Apache-2.0

import { defineConfig } from 'tsup';

const loader = { '.png': 'dataurl', '.svg': 'dataurl' } as const;

export default defineConfig([
  {
    entry: {
      index: 'src/index.ts',
      foundation: 'src/foundation.ts',
      elements: 'src/elements/index.ts',
      'tokens/mantine-theme': 'src/tokens/generated/mantine-theme.ts',
    },
    format: ['esm'],
    dts: true,
    // Keep dist: wiping it breaks running apps mid-build
    clean: false,
    sourcemap: true,
    external: ['react', 'react-dom'],
    loader,
  },
  {
    // Self-contained, for sites without a bundler
    entry: { 'mc-elements': 'src/elements/index.ts' },
    format: ['esm'],
    clean: false,
    minify: true,
    sourcemap: true,
    noExternal: [/.*/],
    loader,
  },
]);
