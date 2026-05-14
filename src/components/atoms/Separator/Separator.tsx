import { forwardRef } from 'react';
import classes from './Separator.module.css';

export type SeparatorOrientation = 'horizontal' | 'vertical';
export type SeparatorTone = 'default' | 'secondary' | 'tertiary';

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: SeparatorOrientation;
  tone?: SeparatorTone;
}

export const Separator = forwardRef<HTMLDivElement, SeparatorProps>(
  function Separator(
    { orientation = 'horizontal', tone = 'default', className, ...rest },
    ref,
  ) {
    return (
      <div
        ref={ref}
        role="separator"
        aria-orientation={orientation}
        data-orientation={orientation}
        data-tone={tone}
        className={[classes.root, className].filter(Boolean).join(' ')}
        {...rest}
      />
    );
  },
);

Separator.displayName = 'Separator';
