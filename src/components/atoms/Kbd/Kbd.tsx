import { forwardRef } from 'react';
import classes from './Kbd.module.css';

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

export const Kbd = forwardRef<HTMLElement, KbdProps>(function Kbd(
  { className, children, ...rest },
  ref,
) {
  return (
    <kbd
      ref={ref}
      className={[classes.root, className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </kbd>
  );
});

Kbd.displayName = 'Kbd';
