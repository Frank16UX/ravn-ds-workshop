import { forwardRef } from 'react';
import {
  Radio as AriaRadio,
  RadioGroup as AriaRadioGroup,
  type RadioProps as AriaRadioProps,
  type RadioGroupProps as AriaRadioGroupProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Radio.module.css';

export type RadioSize = 'sm' | 'md' | 'lg';

export interface RadioProps extends AriaRadioProps {
  size?: RadioSize;
}

export const Radio = forwardRef<HTMLLabelElement, RadioProps>(function Radio(
  { size = 'md', className, children, ...rest },
  ref,
) {
  return (
    <AriaRadio
      ref={ref}
      data-size={size}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    >
      {(renderProps) => (
        <>
          <span className={classes.control} aria-hidden="true">
            <span className={classes.dot} />
          </span>
          {typeof children === 'function' ? children(renderProps) : children}
        </>
      )}
    </AriaRadio>
  );
});

Radio.displayName = 'Radio';

export interface RadioGroupProps extends AriaRadioGroupProps {
  orientation?: 'horizontal' | 'vertical';
}

export const RadioGroup = forwardRef<HTMLDivElement, RadioGroupProps>(
  function RadioGroup(
    { orientation = 'vertical', className, children, ...rest },
    ref,
  ) {
    return (
      <AriaRadioGroup
        ref={ref}
        data-orientation={orientation}
        orientation={orientation}
        className={composeRenderPropsClassName(className, classes.group)}
        {...rest}
      >
        {children}
      </AriaRadioGroup>
    );
  },
);

RadioGroup.displayName = 'RadioGroup';
