import { forwardRef } from 'react';
import {
  Slider as AriaSlider,
  SliderTrack,
  SliderThumb,
  SliderOutput,
  type SliderProps as AriaSliderProps,
} from 'react-aria-components';
import { Label } from '../../atoms/Label';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Slider.module.css';

export interface SliderProps<T extends number | number[] = number>
  extends AriaSliderProps<T> {
  label?: React.ReactNode;
  showValue?: boolean;
}

function SliderInner<T extends number | number[]>(
  { label, showValue = true, className, ...rest }: SliderProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  return (
    <AriaSlider
      ref={ref}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    >
      {(label || showValue) && (
        <div className={classes.labels}>
          {label ? <Label>{label}</Label> : <span />}
          {showValue ? <SliderOutput className={classes.output} /> : null}
        </div>
      )}
      <SliderTrack className={classes.track}>
        {({ state }) =>
          state.values.map((_, i) => (
            <SliderThumb key={i} index={i} className={classes.thumb} />
          ))
        }
      </SliderTrack>
    </AriaSlider>
  );
}

export const Slider = forwardRef(SliderInner) as <T extends number | number[]>(
  props: SliderProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> },
) => React.ReactElement;
