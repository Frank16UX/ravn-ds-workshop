import { forwardRef } from 'react';
import {
  ComboBox as AriaComboBox,
  type ComboBoxProps as AriaComboBoxProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './ComboBox.module.css';

export interface ComboBoxProps<T extends object>
  extends Omit<AriaComboBoxProps<T>, 'children'> {
  children?: React.ReactNode;
}

function ComboBoxInner<T extends object>(
  { className, children, ...rest }: ComboBoxProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  return (
    <AriaComboBox
      ref={ref}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    >
      {children}
    </AriaComboBox>
  );
}

export const ComboBox = forwardRef(ComboBoxInner) as <T extends object>(
  props: ComboBoxProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> },
) => React.ReactElement;
