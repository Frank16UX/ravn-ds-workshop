import { forwardRef } from 'react';
import classes from './Alert.module.css';

export type AlertColor = 'info' | 'success' | 'warning' | 'danger';
export type AlertVariant = 'solid' | 'soft' | 'outline';

export interface AlertProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  color?: AlertColor;
  variant?: AlertVariant;
  title?: React.ReactNode;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

const DefaultIcons: Record<AlertColor, React.ReactNode> = {
  info: (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 5a1.3 1.3 0 110 2.5 1.3 1.3 0 010-2.5zm1 11h-2v-7h2v7z" />
    </svg>
  ),
  success: (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm-1 14.5l-4-4 1.4-1.4 2.6 2.6 5.6-5.6L18 9.5l-7 7z" />
    </svg>
  ),
  warning: (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M12 2L1 21h22L12 2zm0 6l8 14H4l8-14zm-1 4v5h2v-5h-2zm0 7v2h2v-2h-2z" />
    </svg>
  ),
  danger: (
    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
      <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 5h0 0a1.3 1.3 0 110 0zm-1 3h2v7h-2v-7zm0 8h2v2h-2v-2z" />
    </svg>
  ),
};

export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  {
    color = 'info',
    variant = 'soft',
    title,
    icon,
    action,
    className,
    children,
    ...rest
  },
  ref,
) {
  return (
    <div
      ref={ref}
      role="alert"
      data-color={color}
      data-variant={variant}
      className={[classes.root, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className={classes.icon} aria-hidden="true">
        {icon ?? DefaultIcons[color]}
      </span>
      <div className={classes.content}>
        {title ? <div className={classes.title}>{title}</div> : null}
        {children ? <div className={classes.body}>{children}</div> : null}
      </div>
      {action ? <div className={classes.action}>{action}</div> : null}
    </div>
  );
});

Alert.displayName = 'Alert';
