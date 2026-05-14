import { forwardRef } from 'react';
import {
  Switch as AriaSwitch,
  type SwitchProps as AriaSwitchProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Switch.module.css';

export type SwitchSize = 'sm' | 'md' | 'lg';

export interface SwitchProps extends AriaSwitchProps {
  size?: SwitchSize;
}

export const Switch = forwardRef<HTMLLabelElement, SwitchProps>(function Switch(
  { size = 'md', className, children, ...rest },
  ref,
) {
  return (
    <AriaSwitch
      ref={ref}
      data-size={size}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    >
      {(renderProps) => (
        <>
          <span className={classes.track} aria-hidden="true">
            <span className={classes.thumb} />
          </span>
          {typeof children === 'function' ? children(renderProps) : children}
        </>
      )}
    </AriaSwitch>
  );
});

Switch.displayName = 'Switch';
