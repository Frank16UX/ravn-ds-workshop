import { forwardRef } from 'react';
import {
  ColorSlider as AriaColorSlider,
  SliderTrack,
  ColorThumb,
  type ColorSliderProps as AriaColorSliderProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './ColorSlider.module.css';

export interface ColorSliderProps extends AriaColorSliderProps {}

export const ColorSlider = forwardRef<HTMLDivElement, ColorSliderProps>(
  function ColorSlider({ className, orientation = 'horizontal', ...rest }, ref) {
    return (
      <AriaColorSlider
        ref={ref}
        orientation={orientation}
        data-orientation={orientation}
        className={composeRenderPropsClassName(className, classes.root)}
        {...rest}
      >
        <SliderTrack className={classes.track}>
          <ColorThumb className={classes.thumb} />
        </SliderTrack>
      </AriaColorSlider>
    );
  },
);

ColorSlider.displayName = 'ColorSlider';
