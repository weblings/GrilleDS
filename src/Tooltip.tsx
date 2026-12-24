import { useEffect, useId, useRef, useState, type ReactNode, type RefObject } from 'react';
import { OverlayArrow, Tooltip as AriaTooltip, TooltipTrigger as AriaTooltipTrigger, TooltipTriggerStateContext } from 'react-aria-components';
import { Button } from './Button';
import { Icon } from './Icon';
import { circledInfoIcon, type IconData } from './icons';

export interface TooltipTriggerProps {
    // A focusable element first, then a Tooltip.
    children: ReactNode;
    delay?: number;
    closeDelay?: number;
    isDisabled?: boolean;
}

export interface TooltipProps {
    // Any content: plain text, bold text, a short list.
    children: ReactNode;
    placement?: 'top' | 'bottom' | 'left' | 'right';
    // Standalone use, outside a TooltipTrigger: anchor to this element and show while isOpen is true.
    // The owner decides when to open it (a Tree row or card is focused by its parent, not by a trigger).
    triggerRef?: RefObject<Element | null>;
    isOpen?: boolean;
    // Called when the tooltip asks to close, such as on Esc or when the anchor scrolls away.
    onOpenChange?: (open: boolean) => void;
    // Extra class on the tooltip element, after ui-tooltip, for consumer styling.
    className?: string;
    // Fades the tooltip out (opacity 0) without unmounting it, e.g. alongside a fading control bar.
    isQuiet?: boolean;
    // Max width in px (defaults to the --ui-size-tooltip-max-width token).
    maxWidth?: number;
    // Shows an arrow that stays aligned with the trigger when the tooltip shifts to stay on screen.
    showArrow?: boolean;
}

export function TooltipTrigger({ delay = 400, closeDelay = 100, ...rest }: TooltipTriggerProps) {
    return <AriaTooltipTrigger delay={delay} closeDelay={closeDelay} {...rest} />;
}

export function Tooltip({ children, placement = 'top', triggerRef, isOpen, onOpenChange, className, isQuiet, maxWidth, showArrow }: TooltipProps) {
    const tip = (
        <AriaTooltip
            className={`ui-tooltip${className ? ` ${className}` : ''}`}
            data-quiet={isQuiet || undefined}
            style={maxWidth ? { maxWidth } : undefined}
            arrowBoundaryOffset={showArrow ? 8 : undefined}
            placement={placement}
            offset={6}
            triggerRef={triggerRef}
            isOpen={isOpen}
        >
            {showArrow && (
                <OverlayArrow className="ui-tooltip-arrow">
                    <svg viewBox="0 0 12 6"><path d="M0 0H12L6 6Z" /></svg>
                </OverlayArrow>
            )}
            {children}
        </AriaTooltip>
    );
    if (isOpen === undefined) return tip;
    // React Aria's standalone Tooltip reads only this context, so a minimal state is supplied.
    const state = { isOpen, shouldSkipAnimation: false, open: () => onOpenChange?.(true), close: () => onOpenChange?.(false) };
    return <TooltipTriggerStateContext.Provider value={state}>{tip}</TooltipTriggerStateContext.Provider>;
}

export interface InfoTooltipProps {
    // The explanation. Any content a Tooltip takes: plain text, bold text, a short list.
    children: ReactNode;
    // Accessible name of the info button. Name what it explains, e.g. "About export quality".
    label?: string;
    placement?: 'top' | 'bottom' | 'left' | 'right';
    // Hover delay in ms. Keyboard focus always opens at once.
    delay?: number;
    // Button square: 'sm' is the 24px ghost square, 'md' the 31px one.
    size?: 'sm' | 'md';
    // The trigger glyph. Defaults to the circled-info icon.
    icon?: IconData;
    isDisabled?: boolean;
    maxWidth?: number;
    showArrow?: boolean;
}

// An explanation behind an info button, for the cases a plain TooltipTrigger cannot reach: hover and keyboard
// focus show it as usual, and a tap or click (or Enter/Space) pins it open so touch users can read it.
// A pinned tooltip stays until a second press, a press outside it, or Escape. Escape also hides a hover/focus
// tooltip until the pointer leaves or focus moves on, so it does not pop straight back.
export function InfoTooltip({ children, label = 'More information', placement = 'top', delay = 400, size = 'sm', icon = circledInfoIcon, isDisabled, maxWidth, showArrow }: InfoTooltipProps) {
    const anchor = useRef<HTMLButtonElement>(null);
    const tipId = useId();
    const [hovered, setHovered] = useState(false);
    const [hoverReady, setHoverReady] = useState(false);
    const [focusVisible, setFocusVisible] = useState(false);
    const [pinned, setPinned] = useState(false);
    const [suppressed, setSuppressed] = useState(false);

    useEffect(() => {
        if (!hovered) { setHoverReady(false); return; }
        const t = setTimeout(() => setHoverReady(true), delay);
        return () => clearTimeout(t);
    }, [hovered, delay]);

    const open = !isDisabled && (pinned || (!suppressed && (hoverReady || focusVisible)));

    // Dismiss a pinned tooltip from anywhere: a press outside the button, or Escape.
    useEffect(() => {
        if (!pinned) return;
        const onDown = (e: PointerEvent) => {
            if (e.target instanceof Node && anchor.current?.contains(e.target)) return;
            setPinned(false);
            setSuppressed(true);
        };
        document.addEventListener('pointerdown', onDown, true);
        return () => document.removeEventListener('pointerdown', onDown, true);
    }, [pinned]);
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key !== 'Escape') return;
            // One level at a time: this Escape closes the tooltip, not a popover or dialog around it.
            e.stopPropagation();
            setPinned(false);
            setSuppressed(true);
        };
        document.addEventListener('keydown', onKey, true);
        return () => document.removeEventListener('keydown', onKey, true);
    }, [open]);

    return (
        <>
            <Button
                ref={anchor}
                variant="ghost"
                size={size}
                icon
                aria-label={label}
                aria-expanded={open}
                aria-describedby={open ? tipId : undefined}
                isDisabled={isDisabled}
                onHoverChange={(h) => { setHovered(h); if (!h && !focusVisible) setSuppressed(false); }}
                onFocusChange={(f) => { if (!f && !hovered) setSuppressed(false); }}
                onPress={() => {
                    if (pinned) { setPinned(false); setSuppressed(true); }
                    else { setPinned(true); setSuppressed(false); }
                }}
            >
                {({ isFocusVisible }) => (
                    <>
                        <Icon icon={icon} />
                        <FocusMirror visible={isFocusVisible} onChange={setFocusVisible} />
                    </>
                )}
            </Button>
            <Tooltip triggerRef={anchor} isOpen={open} placement={placement} maxWidth={maxWidth} showArrow={showArrow}>
                <span id={tipId}>{children}</span>
            </Tooltip>
        </>
    );
}

// Render props can't hold state, so this mirrors the focus-visible flag into the owner (as in Tabs).
function FocusMirror({ visible, onChange }: { visible: boolean; onChange: (v: boolean) => void }) {
    useEffect(() => { onChange(visible); }, [visible, onChange]);
    return null;
}
