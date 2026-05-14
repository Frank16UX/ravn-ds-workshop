import { forwardRef } from 'react';
import {
  TagGroup as AriaTagGroup,
  TagList,
  Tag as AriaTag,
  type TagGroupProps as AriaTagGroupProps,
  type TagListProps,
  type TagProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './TagGroup.module.css';

export interface TagGroupProps extends AriaTagGroupProps {}

const TagGroupRoot = forwardRef<HTMLDivElement, TagGroupProps>(
  function TagGroup({ className, ...rest }, ref) {
    return (
      <AriaTagGroup
        ref={ref}
        className={[classes.root, className].filter(Boolean).join(' ')}
        {...rest}
      />
    );
  },
);
TagGroupRoot.displayName = 'TagGroup';

export function TagGroupList<T extends object>(props: TagListProps<T>) {
  const { className, ...rest } = props;
  return (
    <TagList
      className={composeRenderPropsClassName(className, classes.list) as TagListProps<T>['className']}
      {...rest}
    />
  );
}

export const TagItem = forwardRef<HTMLDivElement, TagProps>(function TagItem(
  { className, ...rest },
  ref,
) {
  return (
    <AriaTag
      ref={ref}
      className={composeRenderPropsClassName(className, classes.tag)}
      {...rest}
    />
  );
});
TagItem.displayName = 'TagGroup.Tag';

export const TagGroup = Object.assign(TagGroupRoot, {
  List: TagGroupList,
  Tag: TagItem,
});
