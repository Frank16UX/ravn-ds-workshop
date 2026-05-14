import { forwardRef } from 'react';
import {
  ProgressBar as AriaProgressBar,
  type ProgressBarProps as AriaProgressBarProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Progress.module.css';

export type ProgressColor = 'accent' | 'success' | 'warning' | 'danger';

export interface ProgressProps extends AriaProgressBarProps {
  color?: ProgressColor;
  label?: React.ReactNode;
  showValue?: boolean;
}

export const Progress = forwardRef<HTMLDivElement, ProgressProps>(function Progress(
  { color = 'accent', showValue = true, label, className, ...rest },
  ref,
) {
  return (
    <AriaProgressBar
      ref={ref}
      data-color={color}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    >
      {({ percentage, valueText }) => (
        <>
          {label || showValue ? (
            <div className={classes.labels}>
              {label ? <span>{label}</span> : <span />}
              {showValue ? <span className={classes.value}>{valueText}</span> : null}
            </div>
          ) : null}
          <div className={classes.track}>
            <div
              className={classes.fill}
              style={{ width: `${percentage ?? 0}%` }}
            />
          </div>
        </>
      )}
    </AriaProgressBar>
  );
});

Progress.displayName = 'Progress';
