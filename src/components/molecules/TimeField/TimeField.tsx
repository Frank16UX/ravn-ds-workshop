import { forwardRef } from 'react';
import {
  TimeField as AriaTimeField,
  DateInput,
  DateSegment,
  type TimeFieldProps as AriaTimeFieldProps,
  type TimeValue,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './TimeField.module.css';

export interface TimeFieldProps<T extends TimeValue>
  extends AriaTimeFieldProps<T> {}

function TimeFieldInner<T extends TimeValue>(
  { className, children, ...rest }: TimeFieldProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  return (
    <AriaTimeField
      ref={ref}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    >
      {children as React.ReactNode}
      <DateInput className={classes.input}>
        {(segment) => <DateSegment segment={segment} className={classes.segment} />}
      </DateInput>
    </AriaTimeField>
  );
}

export const TimeField = forwardRef(TimeFieldInner) as <T extends TimeValue>(
  props: TimeFieldProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> },
) => React.ReactElement;
