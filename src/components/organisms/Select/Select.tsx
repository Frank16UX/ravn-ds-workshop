import { forwardRef } from 'react';
import {
  Select as AriaSelect,
  SelectValue,
  Button,
  ListBox,
  ListBoxItem,
  Popover,
  type SelectProps as AriaSelectProps,
  type ListBoxItemProps,
  type ButtonProps,
  type PopoverProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Select.module.css';

export interface SelectProps<T extends object>
  extends Omit<AriaSelectProps<T>, 'children'> {
  children?: React.ReactNode;
}

function SelectInner<T extends object>(
  { className, children, ...rest }: SelectProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  return (
    <AriaSelect
      ref={ref}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    >
      {children}
    </AriaSelect>
  );
}

const SelectRoot = forwardRef(SelectInner) as <T extends object>(
  props: SelectProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> },
) => React.ReactElement;

export const SelectTrigger = forwardRef<HTMLButtonElement, ButtonProps>(
  function SelectTrigger({ className, children, ...rest }, ref) {
    return (
      <Button
        ref={ref}
        className={composeRenderPropsClassName(className, classes.trigger)}
        {...rest}
      >
        {(rp) => (
          <>
            {typeof children === 'function' ? children(rp) : children ?? <SelectValue />}
            <svg viewBox="0 0 16 16" width={14} height={14} className={classes.chevron}>
              <path
                d="M4 6l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </>
        )}
      </Button>
    );
  },
);
SelectTrigger.displayName = 'Select.Trigger';

export const SelectPopover = forwardRef<HTMLElement, PopoverProps>(
  function SelectPopover({ className, ...rest }, ref) {
    return (
      <Popover
        ref={ref}
        offset={6}
        className={composeRenderPropsClassName(className, classes.popover)}
        {...rest}
      />
    );
  },
);
SelectPopover.displayName = 'Select.Popover';

export function SelectListBox<T extends object>(
  props: React.ComponentProps<typeof ListBox<T>>,
) {
  const { className, ...rest } = props;
  return (
    <ListBox
      className={composeRenderPropsClassName(className, classes.listbox) as React.ComponentProps<typeof ListBox<T>>['className']}
      {...rest}
    />
  );
}

export const SelectItem = forwardRef<HTMLDivElement, ListBoxItemProps>(
  function SelectItem({ className, ...rest }, ref) {
    return (
      <ListBoxItem
        ref={ref}
        className={composeRenderPropsClassName(className, classes.item)}
        {...rest}
      />
    );
  },
);
SelectItem.displayName = 'Select.Item';

export { SelectValue };

export const Select = Object.assign(SelectRoot, {
  Trigger: SelectTrigger,
  Value: SelectValue,
  Popover: SelectPopover,
  ListBox: SelectListBox,
  Item: SelectItem,
});
