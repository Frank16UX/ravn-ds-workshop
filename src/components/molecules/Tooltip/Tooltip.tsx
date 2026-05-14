import { forwardRef } from 'react';
import {
  Tooltip as AriaTooltip,
  TooltipTrigger as AriaTooltipTrigger,
  type TooltipProps as AriaTooltipProps,
  type TooltipTriggerComponentProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Tooltip.module.css';

export interface TooltipProps extends AriaTooltipProps {}

const TooltipRoot = forwardRef<HTMLDivElement, TooltipProps>(function Tooltip(
  { className, offset = 8, ...rest },
  ref,
) {
  return (
    <AriaTooltip
      ref={ref}
      offset={offset}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    />
  );
});

TooltipRoot.displayName = 'Tooltip';

export type TooltipTriggerProps = TooltipTriggerComponentProps;
export const TooltipTrigger = AriaTooltipTrigger;

export const Tooltip = Object.assign(TooltipRoot, {
  Trigger: TooltipTrigger,
});
