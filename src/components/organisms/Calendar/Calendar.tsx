import { forwardRef } from 'react';
import {
  Calendar as AriaCalendar,
  CalendarGrid,
  CalendarGridHeader,
  CalendarGridBody,
  CalendarCell,
  CalendarHeaderCell,
  Heading,
  Button,
  type CalendarProps as AriaCalendarProps,
  type DateValue,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Calendar.module.css';

export interface CalendarProps<T extends DateValue> extends AriaCalendarProps<T> {}

function CalendarInner<T extends DateValue>(
  { className, ...rest }: CalendarProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  return (
    <AriaCalendar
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
    </AriaCalendar>
  );
}

export const Calendar = forwardRef(CalendarInner) as <T extends DateValue>(
  props: CalendarProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> },
) => React.ReactElement;
