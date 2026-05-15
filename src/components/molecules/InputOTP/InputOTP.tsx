import { forwardRef, useCallback, useMemo, useRef, useState } from 'react';
import classes from './InputOTP.module.css';

export interface InputOTPProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  length?: number;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  onComplete?: (value: string) => void;
  isDisabled?: boolean;
}

export const InputOTP = forwardRef<HTMLDivElement, InputOTPProps>(function InputOTP(
  {
    length = 6,
    value: controlledValue,
    defaultValue = '',
    onChange,
    onComplete,
    isDisabled,
    className,
    ...rest
  },
  ref,
) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = controlledValue ?? internalValue;
  const slots = useMemo(
    () => Array.from({ length }, (_, i) => value[i] ?? ''),
    [length, value],
  );
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const setValue = useCallback(
    (next: string) => {
      const clipped = next.slice(0, length);
      if (controlledValue === undefined) setInternalValue(clipped);
      onChange?.(clipped);
      if (clipped.length === length) onComplete?.(clipped);
    },
    [controlledValue, length, onChange, onComplete],
  );

  const handleChange = (i: number, raw: string) => {
    const digits = raw.replace(/\D/g, '');
    if (digits.length === 0) {
      const next = value.slice(0, i) + value.slice(i + 1);
      setValue(next);
      return;
    }
    if (digits.length === 1) {
      const next = value.slice(0, i) + digits + value.slice(i + 1);
      setValue(next);
      if (i + 1 < length) inputsRef.current[i + 1]?.focus();
    } else {
      // paste — fill from i forward
      const next = value.slice(0, i) + digits + value.slice(i + digits.length);
      setValue(next);
      const focusIndex = Math.min(i + digits.length, length - 1);
      inputsRef.current[focusIndex]?.focus();
    }
  };

  const handleKeyDown = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !slots[i] && i > 0) {
      inputsRef.current[i - 1]?.focus();
    }
    if (e.key === 'ArrowLeft' && i > 0) inputsRef.current[i - 1]?.focus();
    if (e.key === 'ArrowRight' && i < length - 1) inputsRef.current[i + 1]?.focus();
  };

  return (
    <div
      ref={ref}
      role="group"
      aria-label="One-time code"
      data-disabled={isDisabled || undefined}
      className={[classes.root, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {slots.map((digit, i) => (
        <input
          key={i}
          ref={(el) => {
            inputsRef.current[i] = el;
          }}
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={length}
          disabled={isDisabled}
          className={classes.slot}
          value={digit}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
        />
      ))}
    </div>
  );
});

InputOTP.displayName = 'InputOTP';
