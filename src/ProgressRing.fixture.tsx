import { ProgressRing } from './index';

const row = (node: React.ReactNode) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13 }}>{node}</div>
);

export default {
    empty: row(<><ProgressRing label="Export progress" value={0} /><span>Queued</span></>),
    'half way': row(<><ProgressRing label="Export progress" value={50} /><span>Rendering 50%</span></>),
    full: row(<><ProgressRing label="Export progress" value={100} /><span>Done</span></>),
    frozen: row(<><ProgressRing label="Export progress" value={50} frozen /><span>Paused for live</span></>),
    muted: row(<><ProgressRing label="Export progress" value={50} tone="muted" /><span>Muted</span></>),
    sizes: (
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <ProgressRing label="Export progress" value={65} size="sm" />
            <ProgressRing label="Export progress" value={65} />
            <ProgressRing label="Export progress" value={65} size="lg" />
        </div>
    ),
    'custom range and text': row(<><ProgressRing label="Frames" value={40} maxValue={254} valueText="40 of 254" /><span>40 of 254</span></>),
};
