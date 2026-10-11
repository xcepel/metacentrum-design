import type { KeyboardEvent, MouseEvent, ReactNode } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableHeader,
  TableRow,
  TableToolbar,
  TableToolbarContent,
  TableToolbarSearch,
} from '@carbon/react';
import { Pagination, type PaginationProps } from '../Pagination';
import { EmptyState, ErrorState, LoadingState } from '../States';
import './DataTable.css';

export type SortDirection = 'asc' | 'desc';

export interface DataTableSort {
  key: string;
  direction: SortDirection;
}

export interface DataTableColumn<T> {
  /** Unique; also the sort key passed to onSortChange. */
  key: string;
  header: ReactNode;
  /** Defaults to row[key]. */
  render?: (row: T) => ReactNode;
  sortable?: boolean;
  /** Direction of the first click. Defaults to asc. */
  firstSortDirection?: SortDirection;
  /** e.g. '8rem' or '20%'. */
  width?: string;
  align?: 'start' | 'center' | 'end';
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T, index: number) => string | number;
  /** Gets the event, so ctrl/middle-click can open a new tab. Rows also open on Enter. */
  onRowClick?: (row: T, event: MouseEvent | KeyboardEvent) => void;

  /** Controlled: the app sorts (usually on the server). */
  sort?: DataTableSort;
  onSortChange?: (sort: DataTableSort) => void;

  /** Shows a search box in the toolbar. Debounce in the app if needed. */
  search?: { value: string; onChange: (value: string) => void; placeholder?: string; /** For screen readers. */ label?: string };
  /** Extra toolbar content, e.g. filters. */
  toolbar?: ReactNode;

  /** With rows, keeps them dimmed; without, shows a spinner. */
  loading?: boolean;
  loadingLabel?: ReactNode;
  /** Shown instead of the rows. */
  error?: { title: string; description?: ReactNode; action?: ReactNode };
  emptyTitle?: ReactNode;
  emptyDescription?: ReactNode;

  pagination?: PaginationProps;
  /** Scrolls rows under a sticky header, e.g. '70vh'. */
  maxHeight?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const CARBON_SORT = { asc: 'ASC', desc: 'DESC' } as const;

export function DataTable<T>({
  columns,
  rows,
  rowKey,
  onRowClick,
  sort,
  onSortChange,
  search,
  toolbar,
  loading,
  loadingLabel,
  error,
  emptyTitle = 'No records',
  emptyDescription,
  pagination,
  maxHeight,
  size = 'md',
  className,
}: DataTableProps<T>) {
  const toggleSort = (col: DataTableColumn<T>) =>
    onSortChange?.({
      key: col.key,
      direction:
        sort?.key === col.key
          ? sort.direction === 'asc'
            ? 'desc'
            : 'asc'
          : (col.firstSortDirection ?? 'asc'),
    });

  const fullRow = (content: ReactNode) => (
    <TableRow className="mc-data-table__state-row">
      <TableCell colSpan={columns.length}>{content}</TableCell>
    </TableRow>
  );

  const refreshing = loading && rows.length > 0 && !error;

  let body: ReactNode;
  if (loading && !refreshing) body = fullRow(<LoadingState label={loadingLabel} />);
  else if (error) body = fullRow(<ErrorState {...error} />);
  else if (rows.length === 0) body = fullRow(<EmptyState title={emptyTitle} description={emptyDescription} />);
  else
    body = rows.map((row, index) => (
      <TableRow
        key={rowKey(row, index)}
        className={onRowClick ? 'mc-data-table__row--clickable' : undefined}
        {...(onRowClick && {
          tabIndex: 0,
          onClick: (e: MouseEvent) => onRowClick(row, e),
          onAuxClick: (e: MouseEvent) => e.button === 1 && onRowClick(row, e),
          onKeyDown: (e: KeyboardEvent) => e.key === 'Enter' && onRowClick(row, e),
        })}
      >
        {columns.map((col) => (
          <TableCell key={col.key} className={col.align && col.align !== 'start' ? `mc-data-table__cell--${col.align}` : undefined}>
            {col.render ? col.render(row) : (row[col.key as keyof T] as ReactNode)}
          </TableCell>
        ))}
      </TableRow>
    ));

  return (
    <div
      className={['mc-data-table', refreshing && 'mc-data-table--refreshing', className].filter(Boolean).join(' ')}
      aria-busy={loading || undefined}
    >
      <TableContainer
        className={maxHeight ? 'mc-data-table__scroll' : undefined}
        style={maxHeight ? { maxBlockSize: maxHeight } : undefined}
      >
        {(search || toolbar) && (
          <TableToolbar>
            <TableToolbarContent>
              {search && (
                <TableToolbarSearch
                  persistent
                  defaultValue={search.value}
                  placeholder={search.placeholder}
                  labelText={search.label ?? search.placeholder ?? 'Search'}
                  onChange={(_, value) => search.onChange(value ?? '')}
                />
              )}
              {toolbar}
            </TableToolbarContent>
          </TableToolbar>
        )}
        <Table size={size} isSortable={columns.some((c) => c.sortable)}>
          <TableHead>
            <TableRow>
              {columns.map((col) => (
                <TableHeader
                  key={col.key}
                  style={col.width ? { inlineSize: col.width } : undefined}
                  className={col.align && col.align !== 'start' ? `mc-data-table__cell--${col.align}` : undefined}
                  {...(col.sortable && onSortChange
                    ? {
                        isSortable: true,
                        isSortHeader: sort?.key === col.key,
                        sortDirection: sort?.key === col.key ? CARBON_SORT[sort.direction] : 'NONE',
                        onClick: () => toggleSort(col),
                      }
                    : {})}
                >
                  {col.header}
                </TableHeader>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>{body}</TableBody>
        </Table>
      </TableContainer>
      {pagination && pagination.totalItems > 0 && <Pagination {...pagination} />}
    </div>
  );
}
