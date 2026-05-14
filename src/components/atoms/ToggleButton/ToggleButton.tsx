import { forwardRef } from 'react';
import {
  ToggleButton as AriaToggleButton,
  type ToggleButtonProps as AriaToggleButtonProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './ToggleButton.module.css';

export type ToggleButtonSize = 'sm' | 'md' | 'lg';
export type ToggleButtonVariant = 'solid' | 'outline' | 'ghost';

export interface ToggleButtonProps extends AriaToggleButtonProps {
  size?: ToggleButtonSize;
  variant?: ToggleButtonVariant;
  isIconOnly?: boolean;
}

export const ToggleButton = forwardRef<HTMLButtonElement, ToggleButtonProps>(
  function ToggleButton(
    { size = 'md', variant = 'outline', isIconOnly, className, ...rest },
    ref,
  ) {
    return (
      <AriaToggleButton
        ref={ref}
        data-size={size}
        data-variant={variant}
        data-icon-only={isIconOnly || undefined}
        className={composeRenderPropsClassName(className, classes.root)}
        {...rest}
      />
    );
  },
);

ToggleButton.displayName = 'ToggleButton';
