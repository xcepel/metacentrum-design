// Copyright 2026 Kateřina Čepelková
// SPDX-License-Identifier: Apache-2.0

import { nothing, svg } from 'lit';

/** CESNET dot code of the first letter, as in the logos: 7-bit ASCII, 1 = upper dot */
export function appDots(name: string) {
  const letter = name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().charAt(0).toLowerCase();
  const code = letter.charCodeAt(0);
  if (!(code > 32 && code < 128)) return nothing;
  const bits = code.toString(2).padStart(7, '0');
  return svg`<svg class="mc-header__app-dots" part="app-dots" viewBox="0 0 105.3 19.8" aria-hidden="true" focusable="false">${[
    ...bits,
  ].map((bit, i) => svg`<rect x=${i * 15.9} y=${bit === '1' ? 0 : 9.9} width="9.9" height="9.9" />`)}</svg>`;
}
