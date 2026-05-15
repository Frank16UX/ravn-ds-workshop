import { forwardRef } from 'react';
import {
  ToggleButtonGroup as AriaToggleButtonGroup,
  type ToggleButtonGroupProps as AriaToggleButtonGroupProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './ToggleButtonGroup.module.css';

export interface ToggleButtonGroupProps extends AriaToggleButtonGroupProps {
  orientation?: 'horizontal' | 'vertical';
  attached?: boolean;
}

export const ToggleButtonGroup = forwardRef<HTMLDivElement, ToggleButtonGroupProps>(
  function ToggleButtonGroup(
    { orientation = 'horizontal', attached, className, ...rest },
    ref,
  ) {
    return (
      <AriaToggleButtonGroup
        ref={ref}
        data-orientation={orientation}
        data-attached={attached || undefined}
        className={composeRenderPropsClassName(className, classes.root)}
        {...rest}
      />
    );
  },
);

ToggleButtonGroup.displayName = 'ToggleButtonGroup';
