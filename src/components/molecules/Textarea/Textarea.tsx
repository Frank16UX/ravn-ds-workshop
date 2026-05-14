import { forwardRef } from 'react';
import {
  TextArea as AriaTextArea,
  type TextAreaProps as AriaTextAreaProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Textarea.module.css';

export interface TextareaProps extends AriaTextAreaProps {
  minRows?: number;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ className, minRows = 3, rows, ...rest }, ref) {
    return (
      <AriaTextArea
        ref={ref}
        rows={rows ?? minRows}
        className={composeRenderPropsClassName(className, classes.root)}
        {...rest}
      />
    );
  },
);

Textarea.displayName = 'Textarea';
