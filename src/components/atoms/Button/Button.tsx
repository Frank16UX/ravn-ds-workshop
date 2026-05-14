import { type ReactNode } from 'react';
import { Button as AriaButton, type ButtonProps as AriaButtonProps } from 'react-aria-components';
import styles from './Button.module.css';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'outline'
  | 'ghost'
  | 'danger'
  | 'dangerSoft';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type ButtonRadius = 'none' | 'sm' | 'md' | 'lg' | 'full';

export interface ButtonProps extends Omit<AriaButtonProps, 'className' | 'style'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  radius?: ButtonRadius;
  isIconOnly?: boolean;
  startContent?: ReactNode;
  endContent?: ReactNode;
  children?: ReactNode;
}

const sizeClass: Record<ButtonSize, string> = {
  sm: styles['button--sm'] ?? '',
  md: styles['button--md'] ?? '',
  lg: styles['button--lg'] ?? '',
};

export function Button({
  variant = 'primary',
  size = 'md',
  radius = 'full',
  isIconOnly = false,
  startContent,
  endContent,
  children,
  ...props
}: ButtonProps) {
  const className = [
    styles.button,
    sizeClass[size],
    isIconOnly ? styles['button--icon-only'] : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <AriaButton
      {...props}
      className={className}
      data-variant={variant}
      data-radius={radius}
    >
      {startContent && <span className={styles.button__start}>{startContent}</span>}
      {children && <span className={styles.button__label}>{children}</span>}
      {endContent && <span className={styles.button__end}>{endContent}</span>}
    </AriaButton>
  );
}
