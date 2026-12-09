import { useState } from 'react';
import { Switch, type SwitchProps } from './index';

function Controlled({ initial, isDisabled, ...rest }: { initial: boolean; isDisabled?: boolean } & Partial<SwitchProps>) {
    const [on, setOn] = useState(initial);
    return <Switch label="Active" {...rest} isSelected={on} onChange={setOn} isDisabled={isDisabled} />;
}

export default {
    off: <Controlled initial={false} />,
    on: <Controlled initial />,
    'disabled off': <Controlled initial={false} isDisabled />,
    'disabled on': <Controlled initial isDisabled />,
    // Tab onto the switch to see the ring; the fixture can't force :focus-visible.
    'in a row': (
        <div style={{ width: 240, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <Controlled initial />
            <Controlled initial={false} />
        </div>
    ),
    'camera rows': (
        <div style={{ width: 320, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <Controlled layout="row" label="Front camera" initial />
            <Controlled layout="row" label="Rear camera" initial={false} />
            <Controlled layout="row" label="Left camera" description="Not calibrated" initial isDisabled />
            <Controlled layout="row" label="Right camera" description="Disconnected" initial={false} isDisabled />
            <Controlled layout="row" label="Top camera" description="Streaming at 30 fps" initial />
        </div>
    ),
    'inline with description': <Controlled description="Shown under the label" initial />,
};
