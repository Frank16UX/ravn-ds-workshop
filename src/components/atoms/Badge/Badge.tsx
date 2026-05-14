import { forwardRef } from 'react';
import classes from './Badge.module.css';

export type BadgeColor =
  | 'default'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger';
export type BadgeVariant = 'solid' | 'dot';
export type BadgePlacement =
  | 'top-right'
  | 'top-left'
  | 'bottom-right'
  | 'bottom-left';

export interface BadgeProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'content'> {
  color?: BadgeColor;
  variant?: BadgeVariant;
  placement?: BadgePlacement;
  content?: React.ReactNode;
  /** Hide the badge while keeping layout stable. */
  isInvisible?: boolean;
  children?: React.ReactNode;
}

export const Badge = forwardRef<HTMLDivElement, BadgeProps>(function Badge(
  {
    color = 'accent',
    variant = 'solid',
    placement = 'top-right',
    content,
    isInvisible,
    className,
    children,
    ...rest
  },
  ref,
) {
  return (
    <div
      ref={ref}
      className={[classes.wrapper, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
      <span
        data-color={color}
        data-variant={variant}
        data-placement={placement}
        data-invisible={isInvisible || undefined}
        className={classes.badge}
      >
        {variant === 'solid' ? content : null}
      </span>
    </div>
  );
});

Badge.displayName = 'Badge';
