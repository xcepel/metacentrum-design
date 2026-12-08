// Copyright 2026 Kateřina Čepelková
// SPDX-License-Identifier: Apache-2.0

import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './Card.css';

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: ReactNode;
  /** Right of the title. */
  actions?: ReactNode;
  /** none: e.g. a table filling the card. */
  padding?: 'none' | 'md';
  as?: ElementType;
}

export function Card({ title, actions, padding = 'md', as: Tag = 'section', className, children, ...rest }: CardProps) {
  const classes = cx('mc-card', padding === 'none' && 'mc-card--flush', className);
  return (
    <Tag className={classes} {...rest}>
      {(title || actions) && (
        <div className="mc-card__header">
          {title && <h2 className="mc-card__title">{title}</h2>}
          {actions && <div className="mc-card__actions">{actions}</div>}
        </div>
      )}
      {children}
    </Tag>
  );
}
