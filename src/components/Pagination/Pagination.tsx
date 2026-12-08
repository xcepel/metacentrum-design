// Copyright 2026 Kateřina Čepelková
// SPDX-License-Identifier: Apache-2.0

import { Pagination as CarbonPagination, type PaginationProps as CarbonPaginationProps } from '@carbon/react';
import './Pagination.css';

export const DEFAULT_PAGE_SIZES = [10, 25, 50, 100];

/** Translations; defaults are English. */
export type PaginationLabels = Pick<
  CarbonPaginationProps,
  | 'itemsPerPageText'
  | 'itemRangeText'
  | 'pageRangeText'
  | 'backwardText'
  | 'forwardText'
  | 'pageSelectLabelText'
  | 'pageText'
>;

export interface PaginationProps {
  /** 1-based. */
  page: number;
  pageSize: number;
  totalItems: number;
  /** Page resets to 1 on size change. */
  onChange: (state: { page: number; pageSize: number }) => void;
  /** One size hides the page size picker. */
  pageSizes?: number[];
  labels?: PaginationLabels;
  disabled?: boolean;
  className?: string;
}

export function Pagination({
  page,
  pageSize,
  totalItems,
  onChange,
  pageSizes = DEFAULT_PAGE_SIZES,
  labels,
  disabled,
  className,
}: PaginationProps) {
  return (
    <CarbonPagination
      className={['mc-pagination', pageSizes.length === 1 && 'mc-pagination--fixed-size', className]
        .filter(Boolean)
        .join(' ')}
      page={page}
      pageSize={pageSize}
      pageSizes={pageSizes.includes(pageSize) ? pageSizes : [...pageSizes, pageSize].sort((a, b) => a - b)}
      totalItems={totalItems}
      disabled={disabled}
      onChange={({ page: next, pageSize: nextSize }) =>
        onChange({ page: nextSize !== pageSize ? 1 : next, pageSize: nextSize })
      }
      {...labels}
    />
  );
}
