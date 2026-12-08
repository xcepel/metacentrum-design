// Copyright 2026 Kateřina Čepelková
// SPDX-License-Identifier: Apache-2.0

export const cx = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(' ');
