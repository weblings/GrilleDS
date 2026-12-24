import type { Ref } from 'react';
import { Button as AriaButton, ToggleButton, type ButtonProps as AriaButtonProps, type ToggleButtonProps } from 'react-aria-components';

interface BaseProps extends Omit<AriaButtonProps, 'className' | 'style'> {
    /** 'ghost' is a borderless icon button for row and head menus: with `icon`, size sm is a 24px square and md the 31px square. */
    variant?: 'primary' | 'secondary' | 'strong' | 'ghost';
    /**
     * 'lg' is 36px tall (the desktop action pill; a 32px square with `icon`, for square toggles),
     * 'xl' is 38px tall (38px square with `icon`), 'touch' is 44px tall for phone layouts
     * (44x44 square with `icon`), and 'action' is the fixed 150x36 button.
     */
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'action' | 'touch';
    /** 'pill' is fully rounded, for action and state pills in player and gallery bars. With `icon` it is a circle. */
    shape?: 'default' | 'pill';
    /**
     * Toggle (pressed) state. Setting any of isPressed, defaultPressed or onPressedChange makes this a
     * toggle button: it reports aria-pressed and flips on press. A plain aria-pressed prop also gets the
     * pressed styling, without the toggle behaviour.
     */
    isPressed?: boolean;
    defaultPressed?: boolean;
    onPressedChange?: (isPressed: boolean) => void;
    /** Grows to share a flex row with its siblings (flex: 1), not width: 100%. */
    fill?: boolean;
    /** Looks disabled and reports aria-disabled, but stays focusable and still takes onPress and hover (for a Tooltip saying why). isDisabled wins if both are set. */
    isSoftDisabled?: boolean;
    /** 'warning' draws a thin warning-coloured outline without changing the size. Applies to secondary and ghost, ignored on primary and strong. */
    tone?: 'warning';
    // The button element, for a Popover triggerRef or focus. Passed on as a plain prop (React 19).
    ref?: Ref<HTMLButtonElement>;
}

// An icon button has no text, so it must be named.
export type ButtonProps = (BaseProps & { icon?: false }) | (BaseProps & { icon: true; 'aria-label': string });

export function Button({ variant = 'secondary', size = 'md', shape = 'default', icon = false, fill = false, isSoftDisabled = false, tone, isPressed, defaultPressed, onPressedChange, ...rest }: ButtonProps) {
    const soft = isSoftDisabled && !rest.isDisabled;
    const shared = {
        'aria-disabled': soft ? true : rest['aria-disabled'],
        'data-soft-disabled': soft || undefined,
        'data-tone': tone,
        className: 'ui-button',
        'data-variant': variant,
        'data-size': size,
        'data-shape': shape === 'pill' ? shape : undefined,
        'data-icon': icon || undefined,
        'data-fill': fill || undefined,
    } as const;
    if (isPressed !== undefined || defaultPressed !== undefined || onPressedChange !== undefined) {
        return <ToggleButton {...(rest as ToggleButtonProps)} {...shared} isSelected={isPressed} defaultSelected={defaultPressed} onChange={onPressedChange} />;
    }
    return <AriaButton {...rest} {...shared} />;
}
