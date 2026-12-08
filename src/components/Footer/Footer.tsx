// Copyright 2026 Kateřina Čepelková
// SPDX-License-Identifier: Apache-2.0

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import '../../elements/Footer/mc-footer';
import type { FooterLogo, McFooter } from '../../elements/Footer/mc-footer';

export type { FooterLogo };

export interface FooterProps {
  /** First row - a short description of the app. */
  info?: ReactNode;
  /** Defaults to MetaCentrum, CESNET and e-INFRA CZ. */
  logos?: FooterLogo[];
  /** e.g. "© 2026 CESNET" */
  copyright?: ReactNode;
}

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'mc-footer': import('react').DetailedHTMLProps<
        import('react').HTMLAttributes<McFooter> & { info?: string; copyright?: string },
        McFooter
      >;
    }
  }
}

export function Footer({ info, logos, copyright }: FooterProps) {
  const ref = useRef<McFooter>(null);

  // Property: React 18 would stringify an array into an attribute
  useLayoutEffect(() => {
    if (ref.current) ref.current.logos = logos;
  }, [logos]);

  return (
    <mc-footer ref={ref}>
      {info && <div slot="info">{info}</div>}
      {copyright && <span slot="copyright">{copyright}</span>}
    </mc-footer>
  );
}
