import { forwardRef } from 'react';
import {
  CheckboxGroup as AriaCheckboxGroup,
  type CheckboxGroupProps as AriaCheckboxGroupProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './CheckboxGroup.module.css';

export interface CheckboxGroupProps extends AriaCheckboxGroupProps {
  orientation?: 'horizontal' | 'vertical';
}

export const CheckboxGroup = forwardRef<HTMLDivElement, CheckboxGroupProps>(
  function CheckboxGroup(
    { orientation = 'vertical', className, ...rest },
    ref,
  ) {
    return (
      <AriaCheckboxGroup
        ref={ref}
        data-orientation={orientation}
        className={composeRenderPropsClassName(className, classes.root)}
        {...rest}
      />
    );
  },
);

CheckboxGroup.displayName = 'CheckboxGroup';
