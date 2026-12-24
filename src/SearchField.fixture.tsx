import { useState } from 'react';
import { FieldList, SearchField } from './index';

function Demo({ initial = '' }: { initial?: string }) {
    const [q, setQ] = useState(initial);
    return <FieldList><SearchField label="Search" value={q} onChange={setQ} placeholder="Type to search" /></FieldList>;
}

// Compact header search: label hidden, clear button inside the field.
function Compact({ initial = '' }: { initial?: string }) {
    const [q, setQ] = useState(initial);
    return (
        <div style={{ width: 320 }}>
            <SearchField label="Search takes" hideLabel clearable value={q} onChange={setQ} placeholder="Search" />
        </div>
    );
}

// Collapsed to an icon button in a header row; expanding takes the row and adds Cancel.
function Collapsible({ expanded = false, initial = '' }: { expanded?: boolean; initial?: string }) {
    const [q, setQ] = useState(initial);
    return (
        <div style={{ width: 360, display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 15, fontWeight: 600 }}>Takes</span>
            <span style={{ marginLeft: 'auto', flex: expanded ? 1 : undefined }}>
                <SearchField
                    label="Search takes" hideLabel clearable collapsible defaultExpanded={expanded}
                    value={q} onChange={setQ} placeholder="Search"
                />
            </span>
        </div>
    );
}

export default {
    empty: <Demo />,
    filled: <Demo initial="reverb" />,
    'compact, empty': <Compact />,
    'compact, filled with clear': <Compact initial="reverb" />,
    'collapsed icon': <Collapsible />,
    'expanded with cancel': <Collapsible expanded />,
    'expanded, filled': <Collapsible expanded initial="reverb" />,
};
