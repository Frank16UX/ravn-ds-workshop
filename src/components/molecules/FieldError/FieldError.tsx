import { forwardRef } from 'react';
import {
  FieldError as AriaFieldError,
  type FieldErrorProps as AriaFieldErrorProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './FieldError.module.css';

export interface FieldErrorProps extends AriaFieldErrorProps {}

export const FieldError = forwardRef<HTMLElement, FieldErrorProps>(
  function FieldError({ className, ...rest }, ref) {
    return (
      <AriaFieldError
        ref={ref as React.Ref<HTMLDivElement>}
        className={composeRenderPropsClassName(className, classes.root)}
        {...rest}
      />
    );
  },
);

FieldError.displayName = 'FieldError';
