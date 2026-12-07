import { ProgressBar } from './index';

export default {
    'unknown length': <ProgressBar label="Export progress" />,
    empty: <ProgressBar label="Export progress" value={0} />,
    'half way': <ProgressBar label="Export progress" value={50} />,
    full: <ProgressBar label="Export progress" value={100} />,
    'custom range and text': <ProgressBar label="Frames" value={40} maxValue={254} valueText="40 of 254" />,
    'fills a narrow row': <div style={{ display: 'flex', width: 240 }}><ProgressBar label="Export progress" value={65} /></div>,
};
