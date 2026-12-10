export interface SpinnerProps {
    // Names the spinner for screen readers. Left out, it is decorative (hidden), for use beside text that says it.
    label?: string;
    /** 'icon' is 15px with a 2.5px stroke, matching the glyph of a default icon button so it can replace one in place. */
    size?: 'md' | 'icon';
}

export function Spinner({ label, size = 'md' }: SpinnerProps) {
    return label
        ? <span className="ui-spinner" data-size={size} role="img" aria-label={label} />
        : <span className="ui-spinner" data-size={size} aria-hidden="true" />;
}
