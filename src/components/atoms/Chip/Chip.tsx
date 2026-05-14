import { forwardRef } from 'react';
import classes from './Chip.module.css';

export type ChipColor =
  | 'default'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger';
export type ChipVariant = 'solid' | 'soft' | 'outline';
export type ChipSize = 'sm' | 'md' | 'lg';

export interface ChipProps extends React.HTMLAttributes<HTMLSpanElement> {
  color?: ChipColor;
  variant?: ChipVariant;
  size?: ChipSize;
  startContent?: React.ReactNode;
  endContent?: React.ReactNode;
  children: React.ReactNode;
}

export const Chip = forwardRef<HTMLSpanElement, ChipProps>(function Chip(
  {
    color = 'default',
    variant = 'solid',
    size = 'md',
    startContent,
    endContent,
    className,
    children,
    ...rest
  },
  ref,
) {
  return (
    <span
      ref={ref}
      data-color={color}
      data-variant={variant}
      data-size={size}
      className={[classes.root, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {startContent ? <span className={classes.adornment}>{startContent}</span> : null}
      <span className={classes.label}>{children}</span>
      {endContent ? <span className={classes.adornment}>{endContent}</span> : null}
    </span>
  );
});

Chip.displayName = 'Chip';
