import { forwardRef, useMemo } from 'react';
import classes from './CalendarYearPicker.module.css';

export interface CalendarYearPickerProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  'onChange'
> {
  value?: number;
  defaultValue?: number;
  onChange?: (year: number) => void;
  minYear?: number;
  maxYear?: number;
  columns?: number;
}

export const CalendarYearPicker = forwardRef<HTMLDivElement, CalendarYearPickerProps>(
  function CalendarYearPicker(
    {
      value,
      defaultValue,
      onChange,
      minYear = new Date().getFullYear() - 6,
      maxYear = new Date().getFullYear() + 5,
      columns = 3,
      className,
      ...rest
    },
    ref,
  ) {
    const current = value ?? defaultValue ?? new Date().getFullYear();
    const years = useMemo(() => {
      const out: number[] = [];
      for (let y = minYear; y <= maxYear; y++) out.push(y);
      return out;
    }, [minYear, maxYear]);

    return (
      <div
        ref={ref}
        role="grid"
        aria-label="Year picker"
        className={[classes.root, className].filter(Boolean).join(' ')}
        style={{
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          ...((rest.style as React.CSSProperties) ?? {}),
        }}
        {...rest}
      >
        {years.map((y) => (
          <button
            key={y}
            type="button"
            role="gridcell"
            aria-selected={y === current}
            data-selected={y === current || undefined}
            className={classes.cell}
            onClick={() => onChange?.(y)}
          >
            {y}
          </button>
        ))}
      </div>
    );
  },
);

CalendarYearPicker.displayName = 'CalendarYearPicker';
