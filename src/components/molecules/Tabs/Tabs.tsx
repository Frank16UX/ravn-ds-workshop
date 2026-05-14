import { forwardRef } from 'react';
import {
  Tabs as AriaTabs,
  TabList as AriaTabList,
  Tab as AriaTab,
  TabPanel as AriaTabPanel,
  type TabsProps as AriaTabsProps,
  type TabListProps as AriaTabListProps,
  type TabProps as AriaTabProps,
  type TabPanelProps as AriaTabPanelProps,
} from 'react-aria-components';
import { composeRenderPropsClassName } from '../../../utils/composeRenderPropsClassName';
import classes from './Tabs.module.css';

export interface TabsProps extends AriaTabsProps {}

const TabsRoot = forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  { className, ...rest },
  ref,
) {
  return (
    <AriaTabs
      ref={ref}
      className={composeRenderPropsClassName(className, classes.root)}
      {...rest}
    />
  );
});
TabsRoot.displayName = 'Tabs';

export interface TabListProps<T> extends AriaTabListProps<T> {}

function TabListInner<T extends object>(
  { className, ...rest }: TabListProps<T>,
  ref: React.ForwardedRef<HTMLDivElement>,
) {
  return (
    <AriaTabList
      ref={ref}
      className={[classes.list, className].filter(Boolean).join(' ')}
      {...rest}
    />
  );
}

const TabList = forwardRef(TabListInner) as <T extends object>(
  props: TabListProps<T> & { ref?: React.ForwardedRef<HTMLDivElement> },
) => React.ReactElement;

export interface TabProps extends AriaTabProps {}

export const Tab = forwardRef<HTMLDivElement, TabProps>(function Tab(
  { className, ...rest },
  ref,
) {
  return (
    <AriaTab
      ref={ref}
      className={composeRenderPropsClassName(className, classes.tab)}
      {...rest}
    />
  );
});
Tab.displayName = 'Tabs.Tab';

export interface TabPanelProps extends AriaTabPanelProps {}

export const TabPanel = forwardRef<HTMLDivElement, TabPanelProps>(function TabPanel(
  { className, ...rest },
  ref,
) {
  return (
    <AriaTabPanel
      ref={ref}
      className={composeRenderPropsClassName(className, classes.panel)}
      {...rest}
    />
  );
});
TabPanel.displayName = 'Tabs.Panel';

export const Tabs = Object.assign(TabsRoot, {
  List: TabList,
  Tab,
  Panel: TabPanel,
});
