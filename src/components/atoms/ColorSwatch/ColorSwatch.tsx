import { forwardRef } from 'react';
import {
  ColorSwatch as AriaColorSwatch,
  type ColorSwatchProps as AriaColorSwatchProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './ColorSwatch.module.css';

export type ColorSwatchSize = 'sm' | 'md' | 'lg';

export interface ColorSwatchProps extends AriaColorSwatchProps {
  size?: ColorSwatchSize;
}

export const ColorSwatch = forwardRef<HTMLDivElement, ColorSwatchProps>(
  function ColorSwatch({ size = 'md', className, ...rest }, ref) {
    return (
      <AriaColorSwatch
        ref={ref}
        data-size={size}
        className={composeRenderPropsClassName(className, classes.root)}
        {...rest}
      />
    );
  },
);

ColorSwatch.displayName = 'ColorSwatch';
