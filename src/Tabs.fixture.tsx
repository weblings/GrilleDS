import { Tabs } from './index';

const panel = (text: string) => <p>{text}</p>;

export default {
    default: (
        <Tabs label="Tabs" tabs={[
            { id: 'a', label: 'First', content: panel('First panel.') },
            { id: 'b', label: 'Second', content: panel('Second panel.') },
        ]} />
    ),
    'second selected': (
        <Tabs label="Tabs" selectedKey="b" tabs={[
            { id: 'a', label: 'First', content: panel('First panel.') },
            { id: 'b', label: 'Second', content: panel('Second panel.') },
        ]} />
    ),
    'mount only selected': (
        <Tabs label="Tabs" mountOnlySelected tabs={[
            { id: 'a', label: 'First', content: panel('First panel.') },
            { id: 'b', label: 'Second', content: panel('Second panel.') },
        ]} />
    ),
    segmented: (
        <Tabs label="Tabs" variant="segmented" tabs={[
            { id: 'a', label: 'First', content: panel('First panel.') },
            { id: 'b', label: 'Second', content: panel('Second panel.') },
            { id: 'c', label: 'Third', content: panel('Third panel.') },
        ]} />
    ),
    'fill height': (
        <div style={{ height: 240, display: 'flex', flexDirection: 'column', outline: '1px dashed currentColor' }}>
            <Tabs label="Tabs" fillHeight tabs={[
                { id: 'a', label: 'First', content: <div style={{ flex: 1, background: 'var(--ui-color-surface-raised)' }}>Fills the box.</div> },
                { id: 'b', label: 'Second', content: panel('Second panel.') },
            ]} />
        </div>
    ),
    'segmented fill height': (
        <div style={{ height: 240, display: 'flex', flexDirection: 'column', outline: '1px dashed currentColor' }}>
            <Tabs label="Tabs" variant="segmented" fillHeight tabs={[
                { id: 'a', label: 'First', content: <div style={{ flex: 1, background: 'var(--ui-color-surface-raised)' }}>Fills the box.</div> },
                { id: 'b', label: 'Second', content: panel('Second panel.') },
            ]} />
        </div>
    ),
    'long labels': (
        <div style={{ maxWidth: 320 }}>
            <Tabs label="Tabs" tabs={[
                { id: 'a', label: 'A tab label that is rather long', content: panel('First panel.') },
                { id: 'b', label: 'Another long tab label', content: panel('Second panel.') },
                { id: 'c', label: 'Third', content: panel('Third panel.') },
            ]} />
        </div>
    ),
};
