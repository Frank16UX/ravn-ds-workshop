import { forwardRef } from 'react';
import {
  Form as AriaForm,
  type FormProps as AriaFormProps,
} from 'react-aria-components';
import classes from './Form.module.css';

export interface FormProps extends AriaFormProps {}

export const Form = forwardRef<HTMLFormElement, FormProps>(function Form(
  { className, ...rest },
  ref,
) {
  return (
    <AriaForm
      ref={ref}
      className={[classes.root, className].filter(Boolean).join(' ')}
      {...rest}
    />
  );
});

Form.displayName = 'Form';
