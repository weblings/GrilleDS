import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { ToggleButton, ToggleButtonGroup } from 'react-aria-components';
import { Tooltip } from './Tooltip';

export interface SegmentedItem {
    id: string;
    label: string;
    isDisabled?: boolean;
    // Why this item cannot be chosen ("Needs a second camera connected"). Implies disabled, but
    // the item stays focusable (aria-disabled, like a soft-disabled Button and an unavailable
    // Tab) so the reason is reachable: a tooltip on hover, keyboard focus, or touch tap, and
    // the item's accessible description. Pressing it changes nothing.
    disabledReason?: string;
}

export interface SegmentedControlProps {
    // Accessible name of the group.
    label: string;
    items: SegmentedItem[];
    // Controlled single selection; one item is always selected.
    selectedKey: string;
    onChange: (id: string) => void;
    /** Spans its container's width and shares it between the items, instead of fitting their labels. */
    fill?: boolean;
    // Rendered after the group, vertically centred: an info button explaining the choices, a
    // status mark, and the like. With fill, the group takes the width the accessory leaves.
    accessory?: ReactNode;
}

export function SegmentedControl({ label, items, selectedKey, onChange, fill = false, accessory }: SegmentedControlProps) {
    const uid = useId();
    const reasonId = (item: SegmentedItem) => `${uid}-${item.id}-reason`;
    const group = (
        <ToggleButtonGroup
            className="ui-segmented" data-fill={fill || undefined} aria-label={label}
            selectionMode="single" disallowEmptySelection
            selectedKeys={[selectedKey]}
            onSelectionChange={(keys) => {
                const k = [...keys][0];
                if (k === undefined || String(k) === selectedKey) return;
                // A reasoned item is only soft-disabled, so its press lands here; refuse it.
                if (items.find((i) => i.id === String(k))?.disabledReason) return;
                onChange(String(k));
            }}
        >
            {items.map((i) => <SegmentedItemButton key={i.id} item={i} reasonId={i.disabledReason ? reasonId(i) : undefined} />)}
        </ToggleButtonGroup>
    );
    const reasons = items.filter((i) => i.disabledReason).map((i) => (
        <span key={i.id} id={reasonId(i)} className="ui-visually-hidden">{i.disabledReason}</span>
    ));
    if (accessory === undefined && reasons.length === 0) return group;
    return (
        <div className="ui-segmented-wrap" data-fill={fill || undefined}>
            {group}
            {accessory}
            {reasons}
        </div>
    );
}

const HOVER_DELAY = 400;
const TAP_DISMISS = 4000;

// Mirrors Tabs' unavailable-tab tooltip: React Aria drops a title prop, and a TooltipTrigger
// cannot wrap a collection item, so the standalone Tooltip is driven from hover/focus state.
function SegmentedItemButton({ item, reasonId }: { item: SegmentedItem; reasonId?: string }) {
    const anchor = useRef<HTMLButtonElement | null>(null);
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
    const open = !!item.disabledReason && !escaped && (hoverReady || focusVisible || tapped);
    return (
        <ToggleButton
            ref={anchor} id={item.id} className="ui-segmented-item"
            isDisabled={item.disabledReason ? undefined : item.isDisabled}
            aria-disabled={item.disabledReason ? true : undefined}
            data-soft-disabled={item.disabledReason ? true : undefined}
            aria-describedby={reasonId}
            onHoverChange={(h) => { setHovered(h); if (!h) setEscaped(false); }}
            onBlur={() => { setTapped(false); setEscaped(false); }}
            onKeyDown={(e) => { if (e.key === 'Escape') { setEscaped(true); setTapped(false); } }}
            onPress={(e) => { if (e.pointerType === 'touch' && item.disabledReason) setTapped((v) => !v); }}
        >
            {({ isFocusVisible }) => (
                <>
                    {item.label}
                    <FocusMirror visible={isFocusVisible} onChange={setFocusVisible} />
                    {item.disabledReason && <Tooltip triggerRef={anchor} isOpen={open}>{item.disabledReason}</Tooltip>}
                </>
            )}
        </ToggleButton>
    );
}

// Render props can't hold state, so this mirrors the focus-visible flag into the owner.
function FocusMirror({ visible, onChange }: { visible: boolean; onChange: (v: boolean) => void }) {
    useEffect(() => { onChange(visible); }, [visible, onChange]);
    return null;
}
