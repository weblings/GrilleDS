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
}

export function SegmentedControl({ label, items, selectedKey, onChange }: SegmentedControlProps) {
    return (
        <ToggleButtonGroup
            className="ui-segmented" aria-label={label}
            selectionMode="single" disallowEmptySelection
            selectedKeys={[selectedKey]}
            onSelectionChange={(keys) => { const k = [...keys][0]; if (k !== undefined && String(k) !== selectedKey) onChange(String(k)); }}
        >
            {items.map((i) => <ToggleButton key={i.id} id={i.id} className="ui-segmented-item" isDisabled={i.isDisabled}>{i.label}</ToggleButton>)}
        </ToggleButtonGroup>
    );
}
