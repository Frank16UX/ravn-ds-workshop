import { forwardRef } from 'react';
import {
  Checkbox as AriaCheckbox,
  type CheckboxProps as AriaCheckboxProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Checkbox.module.css';

export type CheckboxSize = 'sm' | 'md' | 'lg';

export interface CheckboxProps extends AriaCheckboxProps {
  size?: CheckboxSize;
}

export const Checkbox = forwardRef<HTMLLabelElement, CheckboxProps>(
  function Checkbox({ size = 'md', className, children, ...rest }, ref) {
    return (
      <AriaCheckbox
        ref={ref}
        data-size={size}
        className={composeRenderPropsClassName(className, classes.root)}
        {...rest}
      >
        {(renderProps) => (
          <>
            <span className={classes.control} aria-hidden="true">
              <svg
                viewBox="0 0 18 18"
                fill="none"
                stroke="currentColor"
                className={classes.icon}
              >
                {renderProps.isIndeterminate ? (
                  <path d="M4 9h10" strokeWidth="2.5" strokeLinecap="round" />
                ) : (
                  <path
                    d="M4 9.5l3 3 7-7"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}
              </svg>
            </span>
            {typeof children === 'function' ? children(renderProps) : children}
          </>
        )}
      </AriaCheckbox>
    );
  },
);

Checkbox.displayName = 'Checkbox';
