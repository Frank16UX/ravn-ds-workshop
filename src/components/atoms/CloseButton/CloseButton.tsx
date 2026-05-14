import { forwardRef } from 'react';
import {
  Button as AriaButton,
  type ButtonProps as AriaButtonProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './CloseButton.module.css';

export interface CloseButtonProps extends AriaButtonProps {
  size?: 'sm' | 'md' | 'lg';
}

export const CloseButton = forwardRef<HTMLButtonElement, CloseButtonProps>(
  function CloseButton({ size = 'md', className, ...rest }, ref) {
    return (
      <AriaButton
        ref={ref}
        data-size={size}
        aria-label={rest['aria-label'] ?? 'Close'}
        className={composeRenderPropsClassName(className, classes.root)}
        {...rest}
      >
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M4 4l8 8M12 4l-8 8" strokeLinecap="round" />
        </svg>
      </AriaButton>
    );
  },
);

CloseButton.displayName = 'CloseButton';
