import { SegmentedControl } from './index';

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
    'two items': (
        <SegmentedControl label="Step" selectedKey="corners" onChange={() => {}}
            items={[{ id: 'capture', label: 'Capture' }, { id: 'corners', label: 'Corners' }]} />
    ),
};
