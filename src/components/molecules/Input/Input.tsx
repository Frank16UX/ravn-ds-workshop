import { forwardRef } from 'react';
import {
  Input as AriaInput,
  type InputProps as AriaInputProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Input.module.css';

export type InputSize = 'sm' | 'md' | 'lg';
export type InputVariant = 'default' | 'secondary';

export interface InputProps extends AriaInputProps {
  inputSize?: InputSize;
  variant?: InputVariant;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { inputSize = 'md', variant = 'default', className, ...rest },
  ref,
) {
  return (
    <AriaInput
      ref={ref}
      data-size={inputSize}
      data-variant={variant}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    />
  );
});

Input.displayName = 'Input';
