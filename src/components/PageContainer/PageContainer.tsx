import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import './PageContainer.css';

export interface PageContainerProps extends HTMLAttributes<HTMLElement> {
  children?: ReactNode;
  as?: ElementType;
}

/** Full-width page area with standard padding. */
export function PageContainer({ as: Tag = 'div', className, children, ...rest }: PageContainerProps) {
  return (
    <Tag className={className ? `mc-page-container ${className}` : 'mc-page-container'} {...rest}>
      {children}
    </Tag>
  );
}
