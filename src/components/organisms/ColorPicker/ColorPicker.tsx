import { forwardRef } from 'react';
import {
  ColorPicker as AriaColorPicker,
  type ColorPickerProps as AriaColorPickerProps,
} from 'react-aria-components';
import classes from './ColorPicker.module.css';

export interface ColorPickerProps extends Omit<AriaColorPickerProps, 'children'> {
  children?: React.ReactNode;
}

const ColorPickerRoot = forwardRef<HTMLDivElement, ColorPickerProps>(
  function ColorPicker({ children, ...rest }, ref) {
    return (
      <AriaColorPicker {...rest}>
        <div ref={ref} className={classes.root}>
          {children}
        </div>
      </AriaColorPicker>
    );
  },
);
ColorPickerRoot.displayName = 'ColorPicker';

export const ColorPicker = ColorPickerRoot;
