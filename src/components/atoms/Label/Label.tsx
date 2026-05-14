import { forwardRef } from 'react';
import {
  Label as AriaLabel,
  type LabelProps as AriaLabelProps,
} from 'react-aria-components';
import classes from './Label.module.css';

export interface LabelProps extends AriaLabelProps {}

export const Label = forwardRef<HTMLLabelElement, LabelProps>(function Label(
  { className, ...rest },
  ref,
) {
  return (
    <AriaLabel
      ref={ref}
      className={[classes.root, className].filter(Boolean).join(' ')}
      {...rest}
    />
  );
});

Label.displayName = 'Label';
