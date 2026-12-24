import type { ReactNode } from 'react';
import { Icon } from './Icon';
import { pauseIcon, type IconData } from './icons';
import { Spinner } from './Spinner';

export type BadgeTone = 'error' | 'warning' | 'neutral';

// A count pill, or a plain dot. A dot carries no number, so it must be named for screen readers;
// a count is read as the number unless label says what it counts (e.g. "3 unread").
export type BadgeSpec =
    | { count: number; dot?: false; tone?: BadgeTone; label?: string; max?: number }
    | { dot: true; count?: undefined; tone?: BadgeTone; label: string; max?: undefined };

interface LabelBadgeProps {
    /**
     * 'scrim' sits on media (a duration over a cover): dark scrim fill, light text.
     * 'outline' is a thin-outline pill on a plain surface, for states rather than actions.
     * 'live' is the scrim pill carrying a red live dot, for a live cover.
     */
    variant?: 'scrim' | 'outline' | 'live';
    /** Optional leading glyph, drawn at the small icon size. */
    icon?: IconData;
    children: ReactNode;
    count?: undefined;
    dot?: undefined;
}

type CountBadgeProps = BadgeSpec & {
    children?: undefined;
    variant?: undefined;
    icon?: undefined;
};

export type BadgeProps = (LabelBadgeProps | CountBadgeProps) & {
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

/**
 * Small non-interactive pill. With children it is a label (a duration is just children:
 * `<Badge>0:42</Badge>`); with count/dot it is the count pill or dot a Button or Tab carries.
 */
export function Badge(props: BadgeProps) {
    const { className, 'aria-hidden': ariaHidden } = props;
    const cls = `ui-badge${className ? ` ${className}` : ''}`;
    if (props.count !== undefined || props.dot) {
        const badge = props as BadgeSpec;
        if (!badgeVisible(badge)) return null;
        const tone = badge.tone ?? 'error';
        if (badge.dot) {
            return (
                <span className={cls} data-dot="" data-tone={tone} aria-hidden={ariaHidden || undefined}>
                    <span className="ui-visually-hidden">{badge.label}</span>
                </span>
            );
        }
        const max = badge.max ?? 99;
        const text = badge.count > max ? `${max}+` : String(badge.count);
        return (
            <span className={cls} data-count="" data-tone={tone} aria-hidden={ariaHidden || undefined}>
                {badge.label
                    ? <><span aria-hidden="true">{text}</span><span className="ui-visually-hidden">{badge.label}</span></>
                    : text}
            </span>
        );
    }
    const { variant = 'scrim', icon, children } = props;
    return (
        <span className={cls} data-variant={variant} aria-hidden={ariaHidden || undefined}>
            {variant === 'live' ? <span className="ui-live-dot" aria-hidden="true" /> : null}
            {icon ? <Icon icon={icon} size="sm" /> : null}
            {children}
        </span>
    );
}

export interface LiveMarkProps {
    /** Text beside the dot. Title-case by default; pass elapsed time etc. as part of it, e.g. "Live 0:42". */
    label?: string;
    /**
     * 'pill' (default) is the cohesive red-dot pill that sits on a cover or in a bar.
     * 'bare' is dot + text with no container, for a meta line. The container adapts; the mark does not.
     */
    variant?: 'pill' | 'bare';
}

/** Red dot + title-case "Live". Presentational: the surrounding card or bar names the live thing. */
export function LiveMark({ label = 'Live', variant = 'pill' }: LiveMarkProps) {
    const mark = (
        <>
            <span className="ui-live-dot" aria-hidden="true" />
            <span>{label}</span>
        </>
    );
    return variant === 'bare'
        ? <span className="ui-live-mark" data-variant="bare">{mark}</span>
        : <span className="ui-badge ui-live-mark" data-variant="live">{mark}</span>;
}

export type StatePillState = 'queued' | 'rendering' | 'paused';

export interface StatePillProps {
    state: StatePillState;
    /** Rendering progress 0-100; shown after the label when set. */
    progress?: number;
    /** Overrides the default label ("Queued", "Rendering", "Paused"). */
    children?: ReactNode;
}

const stateLabels: Record<StatePillState, string> = { queued: 'Queued', rendering: 'Rendering', paused: 'Paused' };

/**
 * Thin-outline state pill: a state, not an action, so it never takes the filled pill look.
 * Rendering spins, paused shows the pause glyph, queued is the plain ring-and-label.
 */
export function StatePill({ state, progress, children }: StatePillProps) {
    const label = children ?? (state === 'rendering' && progress !== undefined
        ? `${stateLabels[state]} ${Math.round(progress)}%`
        : stateLabels[state]);
    return (
        <span className="ui-badge ui-state-pill" data-variant="outline" data-state={state}>
            {state === 'rendering' ? <Spinner size="icon" /> : null}
            {state === 'paused' ? <Icon icon={pauseIcon} size="sm" /> : null}
            {state === 'queued' ? <span className="ui-state-pill-ring" aria-hidden="true" /> : null}
            <span>{label}</span>
        </span>
    );
}

export interface KindTagProps {
    /** 'scrim' for on-cover, 'outline' for a meta line. */
    variant?: 'scrim' | 'outline';
    children: ReactNode;
}

/** Small tag naming what kind of thing this is (an export kind, a format), quieter than a Badge. */
export function KindTag({ variant = 'outline', children }: KindTagProps) {
    return <span className="ui-kind-tag" data-variant={variant}>{children}</span>;
}

export interface UnseenDotProps {
    /** Names the dot for screen readers, e.g. "Unseen". Without it the dot is decorative. */
    label?: string;
}

/** Dot marking something unseen or new. Sits inline; position it with the surrounding layout. */
export function UnseenDot({ label }: UnseenDotProps) {
    return label
        ? <span className="ui-unseen-dot" role="img" aria-label={label} />
        : <span className="ui-unseen-dot" aria-hidden="true" />;
}
