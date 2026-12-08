// Copyright 2026 Kateřina Čepelková
// SPDX-License-Identifier: Apache-2.0

// Emits foundation.css (Carbon reset + tokens). Import it in a low-priority layer:
//   @layer carbon, <your layers>;
//   @import "@metacentrum/design-system/foundation.css" layer(carbon);
import './styles/generated/carbon-foundation.css';

export {};
