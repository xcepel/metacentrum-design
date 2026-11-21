import type { ReactNode } from 'react';
import { DataBase } from '@carbon/icons-react';
import { InlineNotification, Loading } from '@carbon/react';
import './States.css';

const cls = (base: string, className?: string) => (className ? `${base} ${className}` : base);

export interface LoadingStateProps {
  /** Under the spinner. */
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

export type AlertKind = 'error' | 'warning' | 'success' | 'info';

export interface AlertProps {
  /** error: red, warning: yellow (never orange, that is the brand), success: green, info: blue. */
  kind?: AlertKind;
  /** Plain text only. */
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  /** Shows a close button. */
  onClose?: () => void;
  /** Defaults to alert for error, status otherwise. */
  role?: 'alert' | 'status';
  className?: string;
}

export function Alert({ kind = 'info', title, description, action, onClose, role, className }: AlertProps) {
  return (
    <InlineNotification
      className={cls('mc-alert', className)}
      kind={kind}
      lowContrast
      hideCloseButton={!onClose}
      onClose={() => {
        onClose?.();
        // We render it; the app decides when to remove it.
        return false;
      }}
      role={role ?? (kind === 'error' ? 'alert' : 'status')}
      title={title}
    >
      {description && <div className="cds--inline-notification__subtitle">{description}</div>}
      {action && <div className="mc-alert__action">{action}</div>}
    </InlineNotification>
  );
}

export interface ErrorStateProps {
  /** Plain text only. */
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function ErrorState({ className, ...rest }: ErrorStateProps) {
  return <Alert kind="error" className={cls('mc-error-state', className)} {...rest} />;
}
