import type { ReactNode } from 'react';
import { Tab, TabList, TabPanel, Tabs as AriaTabs } from 'react-aria-components';

export interface TabItem {
    id: string;
    label: string;
    content: ReactNode;
}

export interface TabsProps {
    label: string;
    tabs: TabItem[];
    // Optional controlled selection; uncontrolled when omitted.
    selectedKey?: string;
    onSelectionChange?: (id: string) => void;
    // Mount only the selected panel (default false: all panels stay mounted and keep state).
    mountOnlySelected?: boolean;
    // 'segmented' draws the tab list as a segmented control and drops the panel divider.
    variant?: 'default' | 'segmented';
    // Fill the parent's height: the selected panel takes the space left under the tab list.
    fillHeight?: boolean;
}

// Panels are force-mounted by default so each keeps its local state while hidden.
export function Tabs({ label, tabs, selectedKey, onSelectionChange, mountOnlySelected = false, variant = 'default', fillHeight = false }: TabsProps) {
    return (
        <AriaTabs className="ui-tabs" data-variant={variant} data-fill-height={fillHeight || undefined} selectedKey={selectedKey} onSelectionChange={onSelectionChange && ((k) => onSelectionChange(String(k)))}>
            <TabList className="ui-tab-list" aria-label={label}>
                {tabs.map((t) => <Tab key={t.id} id={t.id} className="ui-tab">{t.label}</Tab>)}
            </TabList>
            {tabs.map((t) => (
                <TabPanel key={t.id} id={t.id} className="ui-tab-panel" shouldForceMount={!mountOnlySelected}>{t.content}</TabPanel>
            ))}
        </AriaTabs>
    );
}
