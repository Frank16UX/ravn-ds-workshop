import { forwardRef } from 'react';
import {
  DateField as AriaDateField,
  DateInput,
  DateSegment,
  type DateFieldProps as AriaDateFieldProps,
  type DateValue,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './DateField.module.css';

export interface DateFieldProps<T extends DateValue>
  extends AriaDateFieldProps<T> {}

function DateFieldInner<T extends DateValue>(
  { className, children, ...rest }: DateFieldProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  return (
    <AriaDateField
      ref={ref}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    >
      {children as React.ReactNode}
      <DateInput className={classes.input}>
        {(segment) => <DateSegment segment={segment} className={classes.segment} />}
      </DateInput>
    </AriaDateField>
  );
}

export const DateField = forwardRef(DateFieldInner) as <T extends DateValue>(
  props: DateFieldProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> },
) => React.ReactElement;
