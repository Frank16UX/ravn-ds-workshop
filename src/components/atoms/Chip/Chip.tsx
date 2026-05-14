import { type ReactNode, type HTMLAttributes } from 'react';
import styles from './Chip.module.css';

export type ChipVariant = 'primary' | 'secondary' | 'tertiary' | 'soft';
export type ChipType = 'default' | 'accent' | 'success' | 'warning' | 'danger';
export type ChipSize = 'sm' | 'md' | 'lg';

export interface ChipProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'prefix'> {
  variant?: ChipVariant;
  type?: ChipType;
  size?: ChipSize;
  prefix?: ReactNode;
  suffix?: ReactNode;
  children?: ReactNode;
}

const sizeClass: Record<ChipSize, string> = {
  sm: styles['chip--sm'] ?? '',
  md: styles['chip--md'] ?? '',
  lg: styles['chip--lg'] ?? '',
};

export function Chip({
  variant = 'primary',
  type = 'default',
  size = 'md',
  prefix,
  suffix,
  children,
  className,
  ...rest
}: ChipProps) {
  const classes = [styles.chip, sizeClass[size], className].filter(Boolean).join(' ');

  return (
    <span
      {...rest}
      className={classes}
      data-variant={variant}
      data-type={type}
    >
      {prefix && <span className={styles.chip__affix}>{prefix}</span>}
      {children && <span className={styles.chip__label}>{children}</span>}
      {suffix && <span className={styles.chip__affix}>{suffix}</span>}
    </span>
  );
}
