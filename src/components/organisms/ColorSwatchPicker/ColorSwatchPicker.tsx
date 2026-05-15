import { forwardRef } from 'react';
import {
  ColorSwatchPicker as AriaColorSwatchPicker,
  ColorSwatchPickerItem,
  ColorSwatch,
  type ColorSwatchPickerProps as AriaColorSwatchPickerProps,
  type ColorSwatchPickerItemProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './ColorSwatchPicker.module.css';

export interface ColorSwatchPickerProps extends AriaColorSwatchPickerProps {}

const ColorSwatchPickerRoot = forwardRef<HTMLDivElement, ColorSwatchPickerProps>(
  function ColorSwatchPicker({ className, ...rest }, ref) {
    return (
      <AriaColorSwatchPicker
        ref={ref}
        className={composeRenderPropsClassName(className, classes.root)}
        {...rest}
      />
    );
  },
);
ColorSwatchPickerRoot.displayName = 'ColorSwatchPicker';

export const ColorSwatchPickerItemComponent = forwardRef<
  HTMLDivElement,
  ColorSwatchPickerItemProps
>(function ColorSwatchPickerItemComponent({ className, ...rest }, ref) {
  return (
    <ColorSwatchPickerItem
      ref={ref}
      className={composeRenderPropsClassName(className, classes.item)}
      {...rest}
    >
      <ColorSwatch className={classes.swatch} />
    </ColorSwatchPickerItem>
  );
});
ColorSwatchPickerItemComponent.displayName = 'ColorSwatchPicker.Item';

export const ColorSwatchPicker = Object.assign(ColorSwatchPickerRoot, {
  Item: ColorSwatchPickerItemComponent,
});
