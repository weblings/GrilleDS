import { useState } from 'react';
import { SplitPane } from './index';

function Pane({ label }: { label: string }) {
    return <div style={{ padding: 12, height: '100%', boxSizing: 'border-box', background: 'var(--ui-color-surface-raised)' }}>{label}</div>;
}

// Drag the separator, arrow-key it when focused, double-click to reset. Clamped to 30-70%.
function Horizontal() {
    const [size, setSize] = useState(50);
    return (
        <div style={{ width: 640, height: 240 }}>
            <SplitPane size={size} onSizeChange={setSize} label="Resize catalog and player">
                <Pane label={`Catalog (${Math.round(size)}%)`} />
                <Pane label="Player" />
            </SplitPane>
        </div>
    );
}

export default {
    horizontal: <Horizontal />,
    'default size 40': (
        <div style={{ width: 640, height: 200 }}>
            <SplitPane defaultSize={40}>
                <Pane label="First" />
                <Pane label="Second" />
            </SplitPane>
        </div>
    ),
    vertical: (
        <div style={{ width: 400, height: 320 }}>
            <SplitPane orientation="vertical">
                <Pane label="Top" />
                <Pane label="Bottom" />
            </SplitPane>
        </div>
    ),
};
