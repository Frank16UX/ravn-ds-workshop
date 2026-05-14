import { forwardRef } from 'react';
import {
  TextField as AriaTextField,
  type TextFieldProps as AriaTextFieldProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './TextField.module.css';

export interface TextFieldProps extends AriaTextFieldProps {}

export const TextField = forwardRef<HTMLDivElement, TextFieldProps>(
  function TextField({ className, ...rest }, ref) {
    return (
      <AriaTextField
        ref={ref}
        className={composeRenderPropsClassName(className, classes.root)}
        {...rest}
      />
    );
  },
);

TextField.displayName = 'TextField';
