// Copyright 2026 Kateřina Čepelková
// SPDX-License-Identifier: Apache-2.0

import type { ReactNode } from 'react';
import { Tab, TabList, TabPanel, TabPanels, Tabs as CarbonTabs } from '@carbon/react';
import { cx } from '../../utils/cx';
import './Tabs.css';

export interface TabItem {
  id: string;
  label: ReactNode;
  icon?: ReactNode;
  /** Omit to render only the tab bar. */
  content?: ReactNode;
  disabled?: boolean;
}

export interface TabsProps {
  tabs: TabItem[];
  selected: string;
  onChange: (id: string) => void;
  'aria-label'?: string;
  className?: string;
}

export function Tabs({ tabs, selected, onChange, 'aria-label': ariaLabel = 'Tabs', className }: TabsProps) {
  const index = Math.max(
    0,
    tabs.findIndex((tab) => tab.id === selected),
  );
  const hasPanels = tabs.some((tab) => tab.content !== undefined);

  return (
    <div className={cx('mc-tabs', className)}>
      <CarbonTabs selectedIndex={index} onChange={({ selectedIndex }) => onChange(tabs[selectedIndex].id)}>
        <TabList aria-label={ariaLabel}>
          {tabs.map((tab) => (
            <Tab key={tab.id} disabled={tab.disabled}>
              <span className="mc-tabs__label">
                {tab.icon && <span className="mc-tabs__icon">{tab.icon}</span>}
                {tab.label}
              </span>
            </Tab>
          ))}
        </TabList>
        {hasPanels && (
          <TabPanels>
            {tabs.map((tab) => (
              <TabPanel key={tab.id}>{tab.content}</TabPanel>
            ))}
          </TabPanels>
        )}
      </CarbonTabs>
    </div>
  );
}
