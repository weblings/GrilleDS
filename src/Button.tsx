import type { Ref } from 'react';
import { Button as AriaButton, type ButtonProps as AriaButtonProps } from 'react-aria-components';
import { Badge, badgeLabel, badgeVisible, type BadgeSpec } from './Badge';

interface BaseProps extends Omit<AriaButtonProps, 'className' | 'style'> {
    /** 'ghost' is a borderless icon button for row and head menus: with `icon`, size sm is a 24px square and md the 31px square. */
    variant?: 'primary' | 'secondary' | 'strong' | 'ghost';
    /** 'touch' is 44px tall for phone layouts (44x44 square with `icon`); 'action' is the fixed 150x36 button. */
    size?: 'sm' | 'md' | 'action' | 'touch';
    /** Grows to share a flex row with its siblings (flex: 1), not width: 100%. */
    fill?: boolean;
    /** Looks disabled and reports aria-disabled, but stays focusable and still takes onPress and hover (for a Tooltip saying why). isDisabled wins if both are set. */
    isSoftDisabled?: boolean;
    /** 'warning' draws a thin warning-coloured outline without changing the size. Applies to secondary and ghost, ignored on primary and strong. */
    tone?: 'warning';
    /** A count pill or dot overlaid on the top-end corner. A count of zero draws nothing. The badge's label
     *  (or count) joins the accessible name, including after an aria-label. Keep clearance around the button:
     *  the badge overhangs its corner and a clipping ancestor can cut it off. */
    badge?: BadgeSpec;
    // The button element, for a Popover triggerRef or focus. Passed on as a plain prop (React 19).
    ref?: Ref<HTMLButtonElement>;
}

// An icon button has no text, so it must be named.
export type ButtonProps = (BaseProps & { icon?: false }) | (BaseProps & { icon: true; 'aria-label': string });

export function Button({ variant = 'secondary', size = 'md', icon = false, fill = false, isSoftDisabled = false, tone, badge, children, ...rest }: ButtonProps) {
    const soft = isSoftDisabled && !rest.isDisabled;
    const showBadge = badgeVisible(badge);
    // An aria-label replaces the contents as the name, so the badge's words are appended to it by hand.
    const ariaLabel = showBadge && rest['aria-label'] ? `${rest['aria-label']}, ${badgeLabel(badge)}` : rest['aria-label'];
    // Without an aria-label the badge's words join the name as hidden text; either way the pill itself is decorative.
    const badgeNode = showBadge && (
        <>
            {!rest['aria-label'] && <span className="ui-visually-hidden">, {badgeLabel(badge)}</span>}
            <Badge {...badge} className="ui-button-badge" aria-hidden />
        </>
    );
    return (
        <AriaButton {...rest} aria-label={ariaLabel} aria-disabled={soft ? true : rest['aria-disabled']} data-soft-disabled={soft || undefined} data-tone={tone} className="ui-button" data-variant={variant} data-size={size} data-icon={icon || undefined} data-fill={fill || undefined} data-badge={showBadge || undefined}>
            {typeof children === 'function'
                ? (values) => <>{children(values)}{badgeNode}</>
                : <>{children}{badgeNode}</>}
        </AriaButton>
    );
}
