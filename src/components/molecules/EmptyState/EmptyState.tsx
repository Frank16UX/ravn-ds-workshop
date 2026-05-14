import { forwardRef } from 'react';
import classes from './EmptyState.module.css';

export interface EmptyStateProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(
  function EmptyState(
    { title, description, icon, action, className, children, ...rest },
    ref,
  ) {
    return (
      <div
        ref={ref}
        className={[classes.root, className].filter(Boolean).join(' ')}
        {...rest}
      >
        {icon ? <div className={classes.icon}>{icon}</div> : null}
        {title ? <div className={classes.title}>{title}</div> : null}
        {description ? (
          <div className={classes.description}>{description}</div>
        ) : null}
        {children}
        {action ? <div className={classes.action}>{action}</div> : null}
      </div>
    );
  },
);

EmptyState.displayName = 'EmptyState';
