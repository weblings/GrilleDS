import { Button, Icon, TabBar, Tabs, dotIcon, gearIcon } from './index';

// The joined variant relies on this bar, so every joined fixture draws it under the strip.
const bar = <TabBar>Toolbar bar</TabBar>;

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
    'disabled tab': (
        <Tabs label="Tabs" tabs={[
            { id: 'a', label: 'First', content: panel('First panel.') },
            { id: 'b', label: 'Second', isDisabled: true, content: panel('Second panel.') },
            { id: 'c', label: 'Third', content: panel('Third panel.') },
        ]} />
    ),
    'disabled tab segmented': (
        <Tabs label="Tabs" variant="segmented" tabs={[
            { id: 'a', label: 'Capture', content: panel('Capture panel.') },
            { id: 'b', label: 'Calibrate', isDisabled: true, content: panel('Calibrate panel.') },
        ]} />
    ),
    'tooltips': (
        <div style={{ paddingTop: 48 }}>
            <Tabs label="Tabs" tabs={[
                { id: 'a', label: 'Capture', tooltip: 'Record a take with the camera.', content: panel('Hover, focus, or tap the selected tab.') },
                { id: 'b', label: 'Calibrate', isDisabled: true, tooltip: 'Stop recording to calibrate.', content: panel('Disabled, with a tooltip saying why.') },
                { id: 'c', label: 'Review', content: panel('No tooltip.') },
            ]} />
        </div>
    ),
    'joined with actions': (
        <Tabs label="Tabs" variant="joined" tabs={[
            { id: 'a', label: 'Capture', content: bar },
            { id: 'b', label: 'Calibrate', content: bar },
            { id: 'c', label: 'Review', content: bar },
        ]} actions={<><Button variant="ghost" size="sm">Activity</Button><Button icon size="sm" variant="ghost" aria-label="Settings"><Icon icon={gearIcon} size="sm" /></Button></>} />
    ),
    'joined disabled and tooltips': (
        <div style={{ paddingTop: 48 }}>
            <Tabs label="Tabs" variant="joined" tabs={[
                { id: 'a', label: 'Capture', tooltip: 'Record a take with the camera.', content: bar },
                { id: 'b', label: 'Calibrate', isDisabled: true, tooltip: 'Stop recording to calibrate.', content: bar },
                { id: 'c', label: 'Review', content: bar },
            ]} />
        </div>
    ),
    'joined with status dot': (
        <Tabs label="Tabs" variant="joined" tabs={[
            { id: 'a', label: 'Capture', status: { icon: dotIcon, tone: 'error', label: 'Live' }, content: bar },
            { id: 'b', label: 'Calibrate', status: { icon: dotIcon, tone: 'warning', label: 'Needs attention' }, content: bar },
            { id: 'c', label: 'Review', content: bar },
        ]} />
    ),
    'joined status on unselected': (
        <Tabs label="Tabs" variant="joined" selectedKey="b" tabs={[
            { id: 'a', label: 'Capture', status: { icon: dotIcon, tone: 'error', label: 'Live' }, content: bar },
            { id: 'b', label: 'Library', content: bar },
        ]} />
    ),
    'status default and segmented': (
        <>
            <Tabs label="Tabs" tabs={[
                { id: 'a', label: 'Capture', status: { icon: dotIcon, tone: 'error', label: 'Live' }, content: panel('Capture panel.') },
                { id: 'b', label: 'Library', content: panel('Library panel.') },
            ]} />
            <Tabs label="Tabs" variant="segmented" tabs={[
                { id: 'a', label: 'Capture', status: { icon: dotIcon, tone: 'error', label: 'Live' }, content: panel('Capture panel.') },
                { id: 'b', label: 'Library', content: panel('Library panel.') },
            ]} />
        </>
    ),
    'joined narrow': (
        <div style={{ width: 300 }}>
            <Tabs label="Tabs" variant="joined" tabs={[
                { id: 'a', label: 'Capture', content: bar },
                { id: 'b', label: 'Calibrate', content: bar },
                { id: 'c', label: 'Review', content: bar },
            ]} actions={<><Button variant="ghost" size="sm">Activity</Button><Button icon size="sm" variant="ghost" aria-label="Settings"><Icon icon={gearIcon} size="sm" /></Button></>} />
        </div>
    ),
    'joined fill width, empty bar': (
        <div style={{ width: 480 }}>
            <Tabs label="Tabs" variant="joined" fillWidth tabs={[
                { id: 'a', label: 'Capture', content: <TabBar /> },
                { id: 'b', label: 'Library', content: <TabBar /> },
            ]} actions={<Button icon size="sm" variant="ghost" aria-label="Settings"><Icon icon={gearIcon} size="sm" /></Button>} />
        </div>
    ),
    'live dot and badges': (
        <Tabs label="Tabs" tabs={[
            { id: 'a', label: 'Capture', live: true, content: panel('Capture panel.') },
            { id: 'b', label: 'Library', badge: { count: 12, label: '12 exports' }, content: panel('Library panel.') },
            { id: 'c', label: 'Activity', badge: { dot: true, label: 'Unread' }, content: panel('Activity panel.') },
            { id: 'd', label: 'Settings', badge: { count: 0 }, content: panel('Settings panel.') },
        ]} />
    ),
    'joined live dot and badge': (
        <Tabs label="Tabs" variant="joined" tabs={[
            { id: 'a', label: 'Capture', live: true, content: bar },
            { id: 'b', label: 'Library', badge: { count: 3 }, content: bar },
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
