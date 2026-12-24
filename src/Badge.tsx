export type BadgeTone = 'error' | 'warning' | 'neutral';

// A count pill, or a plain dot. A dot carries no number, so it must be named for screen readers;
// a count is read as the number unless label says what it counts (e.g. "3 unread").
export type BadgeSpec =
    | { count: number; dot?: false; tone?: BadgeTone; label?: string; max?: number }
    | { dot: true; count?: undefined; tone?: BadgeTone; label: string; max?: undefined };

export type BadgeProps = BadgeSpec & {
    // Extra class after ui-badge, for placement by the owning component (Button overlays it, Tabs inlines it).
    className?: string;
    // The owner already put the badge's words in its own accessible name (Button and Tabs do), so the badge
    // itself is decorative. Without it, the label is read where the badge sits.
    'aria-hidden'?: boolean;
};

// Whether a badge spec draws anything: a count of zero (or less) is no badge at all.
export function badgeVisible(badge: BadgeSpec | undefined): badge is BadgeSpec {
    return !!badge && (badge.dot === true || badge.count > 0);
}

// The words a badge adds to its owner's accessible name.
export function badgeLabel(badge: BadgeSpec): string {
    return badge.label ?? String(badge.count);
}

export function Badge({ className, 'aria-hidden': ariaHidden, ...badge }: BadgeProps) {
    if (!badgeVisible(badge)) return null;
    const tone = badge.tone ?? 'error';
    if (badge.dot) {
        return (
            <span className={`ui-badge${className ? ` ${className}` : ''}`} data-dot="" data-tone={tone} aria-hidden={ariaHidden || undefined}>
                <span className="ui-visually-hidden">{badge.label}</span>
            </span>
        );
    }
    const max = badge.max ?? 99;
    const text = badge.count > max ? `${max}+` : String(badge.count);
    return (
        <span className={`ui-badge${className ? ` ${className}` : ''}`} data-tone={tone} aria-hidden={ariaHidden || undefined}>
            {badge.label
                ? <><span aria-hidden="true">{text}</span><span className="ui-visually-hidden">{badge.label}</span></>
                : text}
        </span>
    );
}
