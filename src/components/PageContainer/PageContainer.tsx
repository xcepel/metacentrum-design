// Copyright 2026 Kateřina Čepelková
// SPDX-License-Identifier: Apache-2.0

import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './PageContainer.css';

export interface PageContainerProps extends HTMLAttributes<HTMLElement> {
  children?: ReactNode;
  as?: ElementType;
}

/** Full-width page area with standard padding. */
export function PageContainer({ as: Tag = 'div', className, children, ...rest }: PageContainerProps) {
  return (
    <Tag className={cx('mc-page-container', className)} {...rest}>
      {children}
    </Tag>
  );
}
