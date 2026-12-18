import { forwardRef } from 'react';
import {
  TextArea as AriaTextArea,
  type TextAreaProps as AriaTextAreaProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Textarea.module.css';

export type TextareaVariant = 'default' | 'secondary';

export interface TextareaProps extends AriaTextAreaProps {
  minRows?: number;
  variant?: TextareaVariant;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    { className, minRows = 3, rows, variant = 'default', ...rest },
    ref,
  ) {
    return (
      <AriaTextArea
        ref={ref}
        rows={rows ?? minRows}
        data-variant={variant}
        className={composeRenderPropsClassName(className, classes.root)}
        {...rest}
      />
    );
  },
);

Textarea.displayName = 'Textarea';
