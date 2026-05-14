import { forwardRef } from 'react';
import {
  ListBox as AriaListBox,
  ListBoxItem as AriaListBoxItem,
  ListBoxSection,
  type ListBoxItemProps,
  type ListBoxSectionProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './ListBox.module.css';

export function ListBoxRoot<T extends object>(
  props: React.ComponentProps<typeof AriaListBox<T>>,
) {
  const { className, ...rest } = props;
  return (
    <AriaListBox
      className={composeRenderPropsClassName(className, classes.root) as React.ComponentProps<typeof AriaListBox<T>>['className']}
      {...rest}
    />
  );
}

export const ListBoxItem = forwardRef<HTMLDivElement, ListBoxItemProps>(
  function ListBoxItem({ className, ...rest }, ref) {
    return (
      <AriaListBoxItem
        ref={ref}
        className={composeRenderPropsClassName(className, classes.item)}
        {...rest}
      />
    );
  },
);
ListBoxItem.displayName = 'ListBox.Item';

export function ListBoxSectionWrap<T extends object>(
  props: ListBoxSectionProps<T>,
) {
  const { className, ...rest } = props;
  return (
    <ListBoxSection
      className={[classes.section, className].filter(Boolean).join(' ')}
      {...rest}
    />
  );
}

export const ListBox = Object.assign(ListBoxRoot, {
  Item: ListBoxItem,
  Section: ListBoxSectionWrap,
});
