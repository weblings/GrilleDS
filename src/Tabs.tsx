import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { Icon } from './Icon';
import type { IconData } from './icons';
import { Tooltip } from './Tooltip';
import { Badge, badgeLabel, badgeVisible, type BadgeSpec } from './Badge';
import { Tab, TabList, TabPanel, Tabs as AriaTabs } from 'react-aria-components';

export interface TabItem {
    id: string;
    label: string;
    content: ReactNode;
    // Looks unavailable and can't be selected, but stays focusable so its tooltip is reachable.
    isDisabled?: boolean;
    // Shown on hover and keyboard focus, and on a touch tap of the selected or a disabled tab.
    tooltip?: ReactNode;
    // A status mark before the label, such as a dot while something is live. The label is read after the tab name, e.g. "Capture, Live".
    status?: { icon: IconData; tone?: 'error' | 'warning'; label: string };
    // Sugar for a leading red live dot, read as ", Live" after the tab name. A status mark wins if both are set.
    live?: boolean;
    // A count pill or dot after the label. A count of zero draws nothing.
    badge?: BadgeSpec;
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
    // 'joined' attaches the tabs to a bar under them. That bar is app markup and must be
    // color.surface.raised, and the strip must touch the container's left edge (the first tab has a flat left side).
    variant?: 'default' | 'segmented' | 'joined';
    // Controls at the right end of the strip (joined only). Never overlap the tabs, which tighten their padding when narrow.
    actions?: ReactNode;
    // Tabs share the strip's width equally, up to the actions (joined only).
    fillWidth?: boolean;
    // Fill the parent's height: the selected panel takes the space left under the tab list.
    fillHeight?: boolean;
}

// Panels are force-mounted by default so each keeps its local state while hidden.
export function Tabs({ label, tabs, selectedKey, onSelectionChange, mountOnlySelected = false, variant = 'default', actions, fillWidth = false, fillHeight = false }: TabsProps) {
    // Tabs owns selection when uncontrolled so it can refuse a disabled tab.
    const [inner, setInner] = useState(() => tabs.find((t) => !t.isDisabled)?.id ?? tabs[0]?.id);
    const current = selectedKey ?? inner;
    const select = (k: unknown) => {
        const id = String(k);
        if (tabs.find((t) => t.id === id)?.isDisabled) return;
        setInner(id);
        onSelectionChange?.(id);
    };
    const list = (
        <TabList className="ui-tab-list" aria-label={label}>
            {tabs.map((t) => <TabButton key={t.id} item={t} isSelected={t.id === current} />)}
        </TabList>
    );
    return (
        <AriaTabs className="ui-tabs" data-variant={variant} data-fill-height={fillHeight || undefined} data-fill-width={fillWidth || undefined} selectedKey={current} onSelectionChange={select}>
            {variant === 'joined' ? (
                <div className="ui-tab-strip">
                    {list}
                    {actions ? <div className="ui-tab-actions">{actions}</div> : null}
                </div>
            ) : list}
            {tabs.map((t) => (
                <TabPanel key={t.id} id={t.id} className="ui-tab-panel" shouldForceMount={!mountOnlySelected}>{t.content}</TabPanel>
            ))}
        </AriaTabs>
    );
}

// The bar joined tabs attach to, with a line under it. Put it first in a panel. Empty, it is a thin foot.
export function TabBar({ children }: { children?: ReactNode }) {
    return <div className="ui-tab-bar">{children}</div>;
}

const HOVER_DELAY = 400;
const TAP_DISMISS = 4000;

function TabButton({ item, isSelected }: { item: TabItem; isSelected: boolean }) {
    const off = !!item.isDisabled;
    // React Aria drops aria-disabled passed as a prop, so a callback ref sets it on the element.
    const anchor = useRef<HTMLDivElement | null>(null);
    const onEsc = useRef((e: KeyboardEvent) => { if (e.key === 'Escape') { setEscaped(true); setTapped(false); } }).current;
    const ref = (el: HTMLDivElement | null) => {
        anchor.current = el;
        if (!el) return;
        el.addEventListener('keydown', onEsc);
        if (off) el.setAttribute('aria-disabled', 'true');
        else el.removeAttribute('aria-disabled');
    };
    const tipId = useId();
    const [hovered, setHovered] = useState(false);
    const [hoverReady, setHoverReady] = useState(false);
    const [tapped, setTapped] = useState(false);
    const [escaped, setEscaped] = useState(false);
    const [focusVisible, setFocusVisible] = useState(false);
    useEffect(() => {
        if (!hovered) { setHoverReady(false); return; }
        const t = setTimeout(() => setHoverReady(true), HOVER_DELAY);
        return () => clearTimeout(t);
    }, [hovered]);
    useEffect(() => {
        if (!tapped) return;
        const t = setTimeout(() => setTapped(false), TAP_DISMISS);
        return () => clearTimeout(t);
    }, [tapped]);
    const open = !!item.tooltip && !escaped && (hoverReady || focusVisible || tapped);
    return (
        <Tab
            ref={ref} id={item.id} className="ui-tab" data-unavailable={off || undefined}
            aria-describedby={open ? tipId : undefined}
            onHoverChange={(h) => { setHovered(h); if (!h) setEscaped(false); }}
            onBlur={() => { setTapped(false); setEscaped(false); }}
            onPress={(e) => { if (e.pointerType === 'touch' && (isSelected || off)) setTapped((v) => !v); }}
        >
            {({ isFocusVisible }) => (
                <>
                    {item.status
                        ? <span className="ui-tab-status" data-tone={item.status.tone}><Icon icon={item.status.icon} size="sm" /></span>
                        : item.live && <span className="ui-tab-live" aria-hidden="true" />}
                    {item.label}
                    {item.status
                        ? <span className="ui-visually-hidden">, {item.status.label}</span>
                        : item.live && <span className="ui-visually-hidden">, Live</span>}
                    {badgeVisible(item.badge) && <><span className="ui-visually-hidden">, {badgeLabel(item.badge)}</span><Badge {...item.badge} className="ui-tab-badge" aria-hidden /></>}
                    <FocusMirror visible={isFocusVisible} onChange={setFocusVisible} />
                    {item.tooltip && <Tooltip triggerRef={anchor} isOpen={open}><span id={tipId}>{item.tooltip}</span></Tooltip>}
                </>
            )}
        </Tab>
    );
}

// Render props can't hold state, so this mirrors the focus-visible flag into the owner.
function FocusMirror({ visible, onChange }: { visible: boolean; onChange: (v: boolean) => void }) {
    useEffect(() => { onChange(visible); }, [visible, onChange]);
    return null;
}
