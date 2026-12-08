// Copyright 2026 Kateřina Čepelková
// SPDX-License-Identifier: Apache-2.0

import type { ElementType, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './PageHeader.css';

export interface PageHeaderBreadcrumb {
  label: ReactNode;
  /** Omit on the current page. */
  href?: string;
}

export interface PageHeaderProps {
  title: ReactNode;
  icon?: ReactNode;
  breadcrumbs?: PageHeaderBreadcrumb[];
  /** Right of the title. */
  actions?: ReactNode;
  /** Below the title, e.g. a status tag. */
  children?: ReactNode;
  /** Router link, as in Header. */
  linkAs?: ElementType;
  className?: string;
}

/** Breadcrumbs, title and actions. First child of PageContainer. */
export function PageHeader({
  title,
  icon,
  breadcrumbs,
  actions,
  children,
  linkAs: Link = 'a',
  className,
}: PageHeaderProps) {
  return (
    <header className={cx('mc-page-header', className)}>
      {breadcrumbs && breadcrumbs.length > 0 && (
        <nav aria-label="Breadcrumb">
          <ol className="mc-page-header__breadcrumbs">
            {breadcrumbs.map((crumb, i) => (
              <li key={i} className="mc-page-header__breadcrumb">
                {crumb.href ? (
                  <Link className="mc-page-header__breadcrumb-link" href={crumb.href}>
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current={i === breadcrumbs.length - 1 ? 'page' : undefined}>{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}

      <div className="mc-page-header__row">
        <h1 className="mc-page-header__title">
          {icon && <span className="mc-page-header__icon">{icon}</span>}
          {title}
        </h1>
        {actions && <div className="mc-page-header__actions">{actions}</div>}
      </div>

      {children && <div className="mc-page-header__content">{children}</div>}
    </header>
  );
}
