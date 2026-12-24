export interface SkeletonProps {
    // 'text' (default) is lines of text; 'block' is a filled rectangle, e.g. a cover or thumbnail.
    variant?: 'text' | 'block';
    // Text lines. Each line box is exactly 1lh of the surrounding font, so swapping in the real
    // text (same font-size and line-height on the parent) does not move anything around it.
    lines?: number;
    // Width of the whole skeleton. A number is px. Text lines fill it, except the last of several,
    // which is shorter the way a paragraph's last line is.
    width?: number | string;
    // Block height. A number is px. Leave out with an aspectRatio in the parent, or for a block
    // that stretches to its container's height.
    height?: number | string;
    // Names the skeleton for screen readers ("Loading takes"). Left out, it is decorative
    // (hidden), for use beside text or a live region that already says it.
    label?: string;
}

// Placeholder for content that is still loading. The pulse is opacity only and stops under
// prefers-reduced-motion; the shape alone still reads as a placeholder.
export function Skeleton({ variant = 'text', lines = 1, width, height, label }: SkeletonProps) {
    const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true as const };
    if (variant === 'block') {
        return <span className="ui-skeleton" data-variant="block" style={{ width, height }} {...a11y} />;
    }
    return (
        <span className="ui-skeleton" data-variant="text" style={{ width }} {...a11y}>
            {Array.from({ length: Math.max(1, lines) }, (_, i) => (
                <span key={i} className="ui-skeleton-line"><span className="ui-skeleton-bar" /></span>
            ))}
        </span>
    );
}
