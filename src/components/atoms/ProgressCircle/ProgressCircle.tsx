import { forwardRef } from 'react';
import {
  ProgressBar as AriaProgressBar,
  type ProgressBarProps as AriaProgressBarProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './ProgressCircle.module.css';

export type ProgressCircleColor = 'accent' | 'success' | 'warning' | 'danger';
export type ProgressCircleSize = 'sm' | 'md' | 'lg';

export interface ProgressCircleProps extends AriaProgressBarProps {
  color?: ProgressCircleColor;
  size?: ProgressCircleSize;
  showValue?: boolean;
}

const SIZE_MAP: Record<ProgressCircleSize, number> = { sm: 32, md: 48, lg: 64 };

export const ProgressCircle = forwardRef<HTMLDivElement, ProgressCircleProps>(
  function ProgressCircle(
    { color = 'accent', size = 'md', showValue = false, className, ...rest },
    ref,
  ) {
    const px = SIZE_MAP[size];
    const stroke = size === 'sm' ? 3 : size === 'lg' ? 6 : 4;
    const r = (px - stroke) / 2;
    const c = 2 * Math.PI * r;
    return (
      <AriaProgressBar
        ref={ref}
        data-color={color}
        data-size={size}
        className={composeRenderPropsClassName(className, classes.root)}
        {...rest}
      >
        {({ percentage, isIndeterminate }) => {
          const offset = c - ((percentage ?? 0) / 100) * c;
          return (
            <>
              <svg
                width={px}
                height={px}
                viewBox={`0 0 ${px} ${px}`}
                className={classes.svg}
                data-indeterminate={isIndeterminate || undefined}
              >
                <circle
                  cx={px / 2}
                  cy={px / 2}
                  r={r}
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.2"
                  strokeWidth={stroke}
                />
                <circle
                  cx={px / 2}
                  cy={px / 2}
                  r={r}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={stroke}
                  strokeDasharray={c}
                  strokeDashoffset={isIndeterminate ? c * 0.7 : offset}
                  strokeLinecap="round"
                  transform={`rotate(-90 ${px / 2} ${px / 2})`}
                />
              </svg>
              {showValue && !isIndeterminate ? (
                <span className={classes.value}>{Math.round(percentage ?? 0)}%</span>
              ) : null}
            </>
          );
        }}
      </AriaProgressBar>
    );
  },
);

ProgressCircle.displayName = 'ProgressCircle';
