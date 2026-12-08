// Copyright 2026 Kateřina Čepelková
// SPDX-License-Identifier: Apache-2.0

import { forwardRef, type ButtonHTMLAttributes, type ElementType, type ReactElement, type ReactNode, type Ref } from 'react';
import { Button as CarbonButton, Loading } from '@carbon/react';
import { cx } from '../../utils/cx';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** primary: main action. secondary: outlined. ghost: text. danger: destructive. */
  variant?: ButtonVariant;
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
  /** Spinner; disables the button. */
  loading?: boolean;
  fullWidth?: boolean;
  type?: 'button' | 'submit' | 'reset';
  /** Renders a link styled as a button. */
  href?: string;
  target?: string;
  rel?: string;
  /** Router link, as in Header. */
  linkAs?: ElementType;
}

const KIND = { primary: 'primary', secondary: 'tertiary', ghost: 'ghost', danger: 'danger' } as const;

const ButtonImpl = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    icon,
    loading,
    fullWidth,
    type = 'button',
    href,
    target,
    rel,
    linkAs,
    disabled,
    className,
    children,
    ...rest
  },
  ref,
) {
  const classes = cx('mc-btn', fullWidth && 'mc-btn--full-width', className);
  const link = href
    ? {
        href,
        target,
        rel: rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined),
        ...(linkAs && { as: linkAs }),
      }
    : { type };

  return (
    <CarbonButton
      ref={ref}
      {...rest}
      {...link}
      kind={KIND[variant]}
      size={size}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      {loading ? (
        <Loading className="mc-btn__icon" small withOverlay={false} />
      ) : (
        icon && <span className="mc-btn__icon">{icon}</span>
      )}
      {children}
    </CarbonButton>
  );
});

/** Plain type: React 19's forwardRef type breaks React 18 apps. */
export const Button = ButtonImpl as unknown as (
  props: ButtonProps & { ref?: Ref<HTMLButtonElement | HTMLAnchorElement> },
) => ReactElement<any, any>;
