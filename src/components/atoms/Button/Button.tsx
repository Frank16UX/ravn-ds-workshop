import { forwardRef } from 'react';
import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Button.module.css';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'outline'
  | 'ghost'
  | 'danger'
  | 'danger-soft';

export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends AriaButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isIconOnly?: boolean;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    isIconOnly = false,
    fullWidth = false,
    className,
    ...rest
  },
  ref,
) {
  return (
    <AriaButton
      ref={ref}
      data-variant={variant}
      data-size={size}
      data-icon-only={isIconOnly || undefined}
      data-full-width={fullWidth || undefined}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    />
  );
});

Button.displayName = 'Button';
