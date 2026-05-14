import { forwardRef } from 'react';
import {
  ColorField as AriaColorField,
  type ColorFieldProps as AriaColorFieldProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './ColorField.module.css';

export interface ColorFieldProps extends AriaColorFieldProps {}

export const ColorField = forwardRef<HTMLDivElement, ColorFieldProps>(
  function ColorField({ className, ...rest }, ref) {
    return (
      <AriaColorField
        ref={ref}
        className={composeRenderPropsClassName(className, classes.root)}
        {...rest}
      />
    );
  },
);

ColorField.displayName = 'ColorField';
