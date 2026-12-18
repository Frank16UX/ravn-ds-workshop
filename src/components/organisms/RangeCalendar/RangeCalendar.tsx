import { forwardRef } from 'react';
import {
  RangeCalendar as AriaRangeCalendar,
  CalendarGrid,
  CalendarGridHeader,
  CalendarGridBody,
  CalendarCell,
  CalendarHeaderCell,
  Heading,
  Button,
  type RangeCalendarProps as AriaRangeCalendarProps,
  type DateValue,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './RangeCalendar.module.css';

export interface RangeCalendarProps<T extends DateValue> extends AriaRangeCalendarProps<T> {}

function RangeCalendarInner<T extends DateValue>(
  { className, ...rest }: RangeCalendarProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  return (
    <AriaRangeCalendar
      ref={ref}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    >
      <header className={classes.header}>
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
          {(day) => <CalendarHeaderCell className={classes.weekday}>{day}</CalendarHeaderCell>}
        </CalendarGridHeader>
        <CalendarGridBody>
          {(date) => <CalendarCell date={date} className={classes.cell} />}
        </CalendarGridBody>
      </CalendarGrid>
    </AriaRangeCalendar>
  );
}

export const RangeCalendar = forwardRef(RangeCalendarInner) as <T extends DateValue>(
  props: RangeCalendarProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> },
) => React.ReactElement;
