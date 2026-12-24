import { Button, Icon, SegmentedControl, circledInfoIcon, Tooltip, TooltipTrigger } from './index';

const items = [
    { id: 'capture', label: 'Capture' },
    { id: 'corners', label: 'Corners', isDisabled: true },
    { id: 'review', label: 'Review' },
];

export default {
    default: <SegmentedControl label="Step" items={items} selectedKey="capture" onChange={() => {}} />,
    // Selected, unselected and disabled read as three distinct states.
    'with a disabled item': <SegmentedControl label="Step" items={items} selectedKey="review" onChange={() => {}} />,
    'fill, long labels in 308px': (
        <div style={{ width: 308 }}>
            <SegmentedControl label="Source" fill selectedKey="local" onChange={() => {}}
                items={[{ id: 'local', label: 'Local device' }, { id: 'esp', label: 'ESP32 board' }, { id: 'pc', label: 'PC webcam' }]} />
        </div>
    ),
    // The disabled item carries its reason (tooltip + accessible description) and stays focusable.
    'disabled with reason': (
        <SegmentedControl label="Cameras" selectedKey="one" onChange={() => {}}
            items={[
                { id: 'one', label: 'One camera' },
                { id: 'two', label: 'Two cameras', disabledReason: 'Needs a second camera connected' },
            ]} />
    ),
    // An info accessory beside the group.
    'with info accessory': (
        <SegmentedControl label="Quality" selectedKey="balanced" onChange={() => {}}
            items={[{ id: 'detailed', label: 'Detailed' }, { id: 'balanced', label: 'Balanced' }, { id: 'fast', label: 'Fast' }]}
            accessory={(
                <TooltipTrigger>
                    <Button icon size="sm" variant="ghost" aria-label="About quality"><Icon icon={circledInfoIcon} /></Button>
                    <Tooltip>Detailed is sharpest and slowest; Fast renders first.</Tooltip>
                </TooltipTrigger>
            )} />
    ),
    'two items': (
        <SegmentedControl label="Step" selectedKey="corners" onChange={() => {}}
            items={[{ id: 'capture', label: 'Capture' }, { id: 'corners', label: 'Corners' }]} />
    ),
};
