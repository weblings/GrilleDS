import { useState } from 'react';
import { Radio, RadioGroup } from './index';

function DownloadRows() {
    const [value, setValue] = useState('detailed');
    return (
        <div style={{ width: 360 }}>
            <RadioGroup aria-label="Export to download" value={value} onChange={setValue}>
                <Radio value="detailed" name="Detailed export" tag="Best export" detail="Yesterday 9:21 PM · 4.1 MB" />
                <Radio value="balanced" name="Balanced export" detail="Yesterday 8:02 PM · 3.8 MB" />
                <Radio value="frame" name="Frame" tag="Frame" detail="Yesterday 7:44 PM · 1.2 MB" />
                <Radio value="ply" name="PLY export" detail="Yesterday 6:10 PM · 1.14 GB" isDisabled disabledReason="Not exported yet." />
            </RadioGroup>
        </div>
    );
}

function Labelled() {
    const [value, setValue] = useState('fast');
    return (
        <div style={{ width: 320 }}>
            <RadioGroup label="Quality" value={value} onChange={setValue}>
                <Radio value="detailed">Detailed</Radio>
                <Radio value="balanced">Balanced</Radio>
                <Radio value="fast">Fast</Radio>
            </RadioGroup>
        </div>
    );
}

export default {
    'download rows': <DownloadRows />,
    labelled: <Labelled />,
    'disabled group': (
        <div style={{ width: 320 }}>
            <RadioGroup aria-label="Quality" value="fast" isDisabled>
                <Radio value="detailed" name="Detailed" />
                <Radio value="fast" name="Fast" />
            </RadioGroup>
        </div>
    ),
};
