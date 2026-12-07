import { useState } from 'react';
import { ProgressBar as AriaProgressBar } from 'react-aria-components';

export interface ProgressBarProps {
    // Names the bar for screen readers. The bar has no visible text, so it is required.
    label: string;
    // Leave out while the length is unknown.
    value?: number;
    // Defaults to 0 and 100. Screen readers hear the percentage unless valueText is given.
    minValue?: number;
    maxValue?: number;
    valueText?: string;
}

// Matches the sweep's duration in ui.css.
const PASS_MS = 2000;

export function ProgressBar({ label, value, minValue = 0, maxValue = 100, valueText }: ProgressBarProps) {
    // Every sweep runs off the page clock, so bars stay in step and a consumer can time the end of a pass.
    const [delay] = useState(() => -(performance.now() % PASS_MS));
    const unknown = value === undefined;
    return (
        <AriaProgressBar className="ui-progress-bar" aria-label={label} value={value} minValue={minValue} maxValue={maxValue} valueLabel={valueText} isIndeterminate={unknown} data-indeterminate={unknown || undefined}>
            {({ percentage }) => <span className="ui-progress-bar-fill" style={unknown ? { animationDelay: `${delay}ms` } : { width: `${percentage}%` }} />}
        </AriaProgressBar>
    );
}
