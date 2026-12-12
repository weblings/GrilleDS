import { ToggleButton, ToggleButtonGroup } from 'react-aria-components';

export interface SegmentedItem {
    id: string;
    label: string;
    isDisabled?: boolean;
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
}

export function SegmentedControl({ label, items, selectedKey, onChange, fill = false }: SegmentedControlProps) {
    return (
        <ToggleButtonGroup
            className="ui-segmented" data-fill={fill || undefined} aria-label={label}
            selectionMode="single" disallowEmptySelection
            selectedKeys={[selectedKey]}
            onSelectionChange={(keys) => { const k = [...keys][0]; if (k !== undefined && String(k) !== selectedKey) onChange(String(k)); }}
        >
            {items.map((i) => <ToggleButton key={i.id} id={i.id} className="ui-segmented-item" isDisabled={i.isDisabled}>{i.label}</ToggleButton>)}
        </ToggleButtonGroup>
    );
}
