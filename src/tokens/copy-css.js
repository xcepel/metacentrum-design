// Copyright 2026 Kateřina Čepelková
// SPDX-License-Identifier: Apache-2.0

// Copies the generated token CSS into dist/tokens/.
// Plain Node instead of mkdir/cp, so `npm run build` (and installs from git) work on Windows too.
import { copyFileSync, mkdirSync, readdirSync } from 'node:fs';

const from = 'src/tokens/generated';
const to = 'dist/tokens';

mkdirSync(to, { recursive: true });
for (const file of readdirSync(from)) {
  if (file.endsWith('.css')) copyFileSync(`${from}/${file}`, `${to}/${file}`);
}
