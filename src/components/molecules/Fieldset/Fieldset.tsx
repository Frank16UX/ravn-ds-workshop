import { forwardRef } from 'react';
import classes from './Fieldset.module.css';

export interface FieldsetProps
  extends Omit<React.FieldsetHTMLAttributes<HTMLFieldSetElement>, 'children'> {
  legend?: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
}

export const Fieldset = forwardRef<HTMLFieldSetElement, FieldsetProps>(
  function Fieldset({ legend, description, className, children, ...rest }, ref) {
    return (
      <fieldset
        ref={ref}
        className={[classes.root, className].filter(Boolean).join(' ')}
        {...rest}
      >
        {legend ? <legend className={classes.legend}>{legend}</legend> : null}
        {description ? (
          <div className={classes.description}>{description}</div>
        ) : null}
        <div className={classes.body}>{children}</div>
      </fieldset>
    );
  },
);

Fieldset.displayName = 'Fieldset';
