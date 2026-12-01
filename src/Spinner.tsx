export interface SpinnerProps {
    // Names the spinner for screen readers. Left out, it is decorative (hidden), for use beside text that says it.
    label?: string;
}

export function Spinner({ label }: SpinnerProps) {
    return label
        ? <span className="ui-spinner" role="img" aria-label={label} />
        : <span className="ui-spinner" aria-hidden="true" />;
}
