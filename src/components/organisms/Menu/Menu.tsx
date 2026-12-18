import { forwardRef } from 'react';
import {
  Menu as AriaMenu,
  MenuItem as AriaMenuItem,
  MenuTrigger as AriaMenuTrigger,
  Popover,
  Separator,
  type MenuItemProps,
  type PopoverProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Menu.module.css';

export const MenuTrigger = AriaMenuTrigger;

export function MenuRoot<T extends object>(props: React.ComponentProps<typeof AriaMenu<T>>) {
  const { className, ...rest } = props;
  return (
    <AriaMenu
      className={
        composeRenderPropsClassName(className, classes.menu) as React.ComponentProps<
          typeof AriaMenu<T>
        >['className']
      }
      {...rest}
    />
  );
}

export const MenuItem = forwardRef<HTMLDivElement, MenuItemProps>(function MenuItem(
  { className, ...rest },
  ref,
) {
  return (
    <AriaMenuItem
      ref={ref}
      className={composeRenderPropsClassName(className, classes.item)}
      {...rest}
    />
  );
});
MenuItem.displayName = 'Menu.Item';

export const MenuPopover = forwardRef<HTMLElement, PopoverProps>(function MenuPopover(
  { className, ...rest },
  ref,
) {
  return (
    <Popover
      ref={ref}
      offset={6}
      className={composeRenderPropsClassName(className, classes.popover)}
      {...rest}
    />
  );
});
MenuPopover.displayName = 'Menu.Popover';

export const MenuSeparator = forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  function MenuSeparator({ className, ...rest }, ref) {
    return (
      <Separator
        ref={ref as React.Ref<HTMLDivElement>}
        className={[classes.separator, className].filter(Boolean).join(' ')}
        {...rest}
      />
    );
  },
);
MenuSeparator.displayName = 'Menu.Separator';

export const Menu = Object.assign(MenuRoot, {
  Trigger: MenuTrigger,
  Popover: MenuPopover,
  Item: MenuItem,
  Separator: MenuSeparator,
});
