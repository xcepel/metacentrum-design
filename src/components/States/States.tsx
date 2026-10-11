import type { ReactNode } from 'react';
import { DataBase } from '@carbon/icons-react';
import { InlineNotification, Loading } from '@carbon/react';
import './States.css';

const cls = (base: string, className?: string) => (className ? `${base} ${className}` : base);

export interface LoadingStateProps {
  /** Shown under the spinner, e.g. "Loading jobs…". */
  label?: ReactNode;
  className?: string;
}

export function LoadingState({ label, className }: LoadingStateProps) {
  return (
    <div className={cls('mc-state', className)} role="status" aria-live="polite">
      <Loading withOverlay={false} small description={typeof label === 'string' ? label : 'Loading'} />
      {label && <p className="mc-state__description">{label}</p>}
    </div>
  );
}

export interface EmptyStateProps {
  title: ReactNode;
  description?: ReactNode;
  /** Defaults to a database icon. */
  icon?: ReactNode;
  /** e.g. a button to create the first item. */
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ title, description, icon, action, className }: EmptyStateProps) {
  return (
    <div className={cls('mc-state', className)}>
      <span className="mc-state__icon" aria-hidden="true">
        {icon ?? <DataBase size={32} />}
      </span>
      <p className="mc-state__title">{title}</p>
      {description && <p className="mc-state__description">{description}</p>}
      {action && <div className="mc-state__action">{action}</div>}
    </div>
  );
}

export interface ErrorStateProps {
  /** Plain text, Carbon only takes a string. */
  title: string;
  /** e.g. the error message. */
  description?: ReactNode;
  /** e.g. a retry button. */
  action?: ReactNode;
  className?: string;
}

export function ErrorState({ title, description, action, className }: ErrorStateProps) {
  return (
    <InlineNotification
      className={cls('mc-error-state', className)}
      kind="error"
      lowContrast
      hideCloseButton
      title={title}
    >
      {description && <div className="cds--inline-notification__subtitle">{description}</div>}
      {action && <div className="mc-state__action">{action}</div>}
    </InlineNotification>
  );
}
