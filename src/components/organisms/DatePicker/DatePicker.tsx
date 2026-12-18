import { forwardRef } from 'react';
import {
  DatePicker as AriaDatePicker,
  DateInput,
  DateSegment,
  Group,
  Button,
  Popover,
  Dialog,
  Calendar,
  CalendarGrid,
  CalendarGridHeader,
  CalendarGridBody,
  CalendarCell,
  CalendarHeaderCell,
  Heading,
  type DatePickerProps as AriaDatePickerProps,
  type DateValue,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './DatePicker.module.css';

export interface DatePickerProps<T extends DateValue> extends Omit<
  AriaDatePickerProps<T>,
  'children'
> {
  children?: React.ReactNode;
}

function DatePickerInner<T extends DateValue>(
  { className, children, ...rest }: DatePickerProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  return (
    <AriaDatePicker
      ref={ref}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    >
      {children as React.ReactNode}
      <Group className={classes.input}>
        <DateInput className={classes.dateInput}>
          {(segment) => <DateSegment segment={segment} className={classes.segment} />}
        </DateInput>
        <Button className={classes.trigger}>▾</Button>
      </Group>
      <Popover className={classes.popover}>
        <Dialog className={classes.dialog}>
          <Calendar className={classes.calendar}>
            <header className={classes.calendarHeader}>
              <Button slot="previous" className={classes.navButton}>
                ‹
              </Button>
              <Heading className={classes.heading} />
              <Button slot="next" className={classes.navButton}>
                ›
              </Button>
            </header>
            <CalendarGrid className={classes.grid}>
              <CalendarGridHeader>
                {(day) => (
                  <CalendarHeaderCell className={classes.weekday}>{day}</CalendarHeaderCell>
                )}
              </CalendarGridHeader>
              <CalendarGridBody>
                {(date) => <CalendarCell date={date} className={classes.cell} />}
              </CalendarGridBody>
            </CalendarGrid>
          </Calendar>
        </Dialog>
      </Popover>
    </AriaDatePicker>
  );
}

export const DatePicker = forwardRef(DatePickerInner) as <T extends DateValue>(
  props: DatePickerProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> },
) => React.ReactElement;
