import { forwardRef } from 'react';
import {
  ColorArea as AriaColorArea,
  ColorThumb,
  type ColorAreaProps as AriaColorAreaProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './ColorArea.module.css';

export interface ColorAreaProps extends AriaColorAreaProps {}

export const ColorArea = forwardRef<HTMLDivElement, ColorAreaProps>(function ColorArea(
  { className, ...rest },
  ref,
) {
  return (
    <AriaColorArea
      ref={ref}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    >
      <ColorThumb className={classes.thumb} />
    </AriaColorArea>
  );
});

ColorArea.displayName = 'ColorArea';
