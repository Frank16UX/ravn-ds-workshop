import { forwardRef } from 'react';
import {
  Input as AriaInput,
  type InputProps as AriaInputProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Input.module.css';

export type InputSize = 'sm' | 'md' | 'lg';

export interface InputProps extends AriaInputProps {
  inputSize?: InputSize;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { inputSize = 'md', className, ...rest },
  ref,
) {
  return (
    <AriaInput
      ref={ref}
      data-size={inputSize}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    />
  );
});

Input.displayName = 'Input';
