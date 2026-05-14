import { forwardRef } from 'react';
import {
  NumberField as AriaNumberField,
  type NumberFieldProps as AriaNumberFieldProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './NumberField.module.css';

export interface NumberFieldProps extends AriaNumberFieldProps {}

export const NumberField = forwardRef<HTMLDivElement, NumberFieldProps>(
  function NumberField({ className, ...rest }, ref) {
    return (
      <AriaNumberField
        ref={ref}
        className={composeRenderPropsClassName(className, classes.root)}
        {...rest}
      />
    );
  },
);

NumberField.displayName = 'NumberField';
