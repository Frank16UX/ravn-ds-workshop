import { forwardRef } from 'react';
import {
  DateRangePicker as AriaDateRangePicker,
  DateInput,
  DateSegment,
  Group,
  Button,
  Popover,
  Dialog,
  RangeCalendar,
  CalendarGrid,
  CalendarGridHeader,
  CalendarGridBody,
  CalendarCell,
  CalendarHeaderCell,
  Heading,
  type DateRangePickerProps as AriaDateRangePickerProps,
  type DateValue,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './DateRangePicker.module.css';

export interface DateRangePickerProps<T extends DateValue> extends Omit<
  AriaDateRangePickerProps<T>,
  'children'
> {
  children?: React.ReactNode;
}

function DateRangePickerInner<T extends DateValue>(
  { className, children, ...rest }: DateRangePickerProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  return (
    <AriaDateRangePicker
      ref={ref}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    >
      {children as React.ReactNode}
      <Group className={classes.input}>
        <DateInput slot="start" className={classes.dateInput}>
          {(s) => <DateSegment segment={s} className={classes.segment} />}
        </DateInput>
        <span className={classes.separator}>–</span>
        <DateInput slot="end" className={classes.dateInput}>
          {(s) => <DateSegment segment={s} className={classes.segment} />}
        </DateInput>
        <Button className={classes.trigger}>▾</Button>
      </Group>
      <Popover className={classes.popover}>
        <Dialog className={classes.dialog}>
          <RangeCalendar className={classes.calendar}>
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
          </RangeCalendar>
        </Dialog>
      </Popover>
    </AriaDateRangePicker>
  );
}

export const DateRangePicker = forwardRef(DateRangePickerInner) as <T extends DateValue>(
  props: DateRangePickerProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> },
) => React.ReactElement;
