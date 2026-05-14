import { forwardRef } from 'react';
import {
  Meter as AriaMeter,
  type MeterProps as AriaMeterProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Meter.module.css';

export interface MeterProps extends AriaMeterProps {
  label?: React.ReactNode;
  showValue?: boolean;
}

export const Meter = forwardRef<HTMLDivElement, MeterProps>(function Meter(
  { label, showValue = true, className, ...rest },
  ref,
) {
  return (
    <AriaMeter
      ref={ref}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    >
      {({ percentage, valueText }) => (
        <>
          {(label || showValue) && (
            <div className={classes.labels}>
              {label ? <span>{label}</span> : <span />}
              {showValue ? <span className={classes.value}>{valueText}</span> : null}
            </div>
          )}
          <div className={classes.track}>
            <div className={classes.fill} style={{ width: `${percentage ?? 0}%` }} />
          </div>
        </>
      )}
    </AriaMeter>
  );
});

Meter.displayName = 'Meter';
