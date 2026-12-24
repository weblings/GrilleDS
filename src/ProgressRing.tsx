import { ProgressBar as AriaProgressBar } from 'react-aria-components';

export interface ProgressRingProps {
    // Names the ring for screen readers. The ring has no visible text, so it is required.
    label: string;
    // Determinate progress, in the minValue..maxValue range (0..100 by default, so a percent).
    value: number;
    minValue?: number;
    maxValue?: number;
    // Screen readers hear the percentage unless valueText is given.
    valueText?: string;
    // Paused/frozen (preempted, not advancing): track and arc mute, and the value text says paused
    // unless valueText is given.
    frozen?: boolean;
    // 'muted' greys track and arc without the paused meaning. Frozen wins over tone.
    tone?: 'default' | 'muted';
    // sm 20px, md 24px (the 20px optical glyph box), lg 32px.
    size?: 'sm' | 'md' | 'lg';
}

// Ring geometry on a 24 grid: outer diameter 20, stroke 2, arc from the top.
const R = 9;
const C = 2 * Math.PI * R;

export function ProgressRing({ label, value, minValue = 0, maxValue = 100, valueText, frozen = false, tone = 'default', size = 'md' }: ProgressRingProps) {
    const percent = maxValue > minValue
        ? Math.min(100, Math.max(0, ((value - minValue) / (maxValue - minValue)) * 100))
        : 0;
    const text = valueText ?? (frozen ? `${Math.round(percent)}%, paused` : undefined);
    return (
        <AriaProgressBar
            className="ui-progress-ring"
            aria-label={label}
            value={value}
            minValue={minValue}
            maxValue={maxValue}
            valueLabel={text}
            data-size={size}
            data-tone={tone}
            data-frozen={frozen || undefined}
        >
            <svg className="ui-progress-ring-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <circle className="ui-progress-ring-track" cx="12" cy="12" r={R} />
                {percent > 0 && (
                    <circle
                        className="ui-progress-ring-arc"
                        cx="12"
                        cy="12"
                        r={R}
                        strokeDasharray={`${(C * percent) / 100} ${C}`}
                        transform="rotate(-90 12 12)"
                    />
                )}
            </svg>
        </AriaProgressBar>
    );
}
