import { ProgressBar as AriaProgressBar } from 'react-aria-components';

export interface ProgressBarProps {
    // Names the bar for screen readers. The bar has no visible text, so it is required.
    label: string;
    value: number;
    // Defaults to 0 and 100. Screen readers hear the percentage unless valueText is given.
    minValue?: number;
    maxValue?: number;
    valueText?: string;
}

export function ProgressBar({ label, value, minValue = 0, maxValue = 100, valueText }: ProgressBarProps) {
    return (
        <AriaProgressBar className="ui-progress-bar" aria-label={label} value={value} minValue={minValue} maxValue={maxValue} valueLabel={valueText}>
            {({ percentage }) => <span className="ui-progress-bar-fill" style={{ width: `${percentage}%` }} />}
        </AriaProgressBar>
    );
}
