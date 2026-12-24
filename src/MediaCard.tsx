import type { ReactNode } from 'react';
import { Button as AriaButton } from 'react-aria-components';

export interface MediaCardProps {
    /** The cover media: an img, video, canvas or placeholder. It fills the cover box (object-fit: cover). */
    cover?: ReactNode;
    /** Cover aspect ratio as a CSS aspect-ratio value. */
    coverAspectRatio?: string;
    /** Overlay at the cover's bottom end, e.g. a duration Badge. Non-interactive. */
    badges?: ReactNode;
    /** Overlay at the cover's top start, e.g. a LiveMark or KindTag. Non-interactive. */
    topBadges?: ReactNode;
    title: ReactNode;
    /** Second line, e.g. a date. */
    date?: ReactNode;
    /** Third line, e.g. a state word or kind. */
    meta?: ReactNode;
    /**
     * Overflow control (a menu trigger Button), at the right of the text block. It is a sibling of the
     * cover action, never nested inside it, so interactive content stays valid.
     */
    overflow?: ReactNode;
    /** Selected ring around the cover. Selection semantics stay with the caller (see actionLabel). */
    isSelected?: boolean;
    /** Whole-cover action: the cover becomes one button. Without it the cover is inert. */
    onPress?: () => void;
    /** Accessible name of the cover action. Defaults to the title when the title is a string. */
    actionLabel?: string;
    isDisabled?: boolean;
}

/**
 * Media card: cover with overlay badges, then title / date / third line, overflow at the right.
 * The cover action is a transparent button stretched over the cover; badges sit above it
 * (pointer-events: none) and overflow lives outside it, so nothing interactive nests.
 */
export function MediaCard({
    cover, coverAspectRatio = '16 / 9', badges, topBadges, title, date, meta, overflow,
    isSelected, onPress, actionLabel, isDisabled = false,
}: MediaCardProps) {
    const label = actionLabel ?? (typeof title === 'string' ? title : undefined);
    return (
        <div className="ui-media-card" data-selected={isSelected || undefined}>
            <div className="ui-media-card-cover" style={{ aspectRatio: coverAspectRatio }}>
                {cover ? <div className="ui-media-card-media">{cover}</div> : null}
                {onPress ? (
                    <AriaButton
                        className="ui-media-card-action"
                        aria-label={label}
                        aria-pressed={isSelected}
                        isDisabled={isDisabled}
                        onPress={onPress}
                    />
                ) : null}
                {topBadges ? <div className="ui-media-card-overlay" data-position="top">{topBadges}</div> : null}
                {badges ? <div className="ui-media-card-overlay" data-position="bottom">{badges}</div> : null}
            </div>
            <div className="ui-media-card-body">
                <div className="ui-media-card-text">
                    <div className="ui-media-card-title">{title}</div>
                    {date ? <div className="ui-media-card-date">{date}</div> : null}
                    {meta ? <div className="ui-media-card-meta">{meta}</div> : null}
                </div>
                {overflow ? <div className="ui-media-card-overflow">{overflow}</div> : null}
            </div>
        </div>
    );
}
