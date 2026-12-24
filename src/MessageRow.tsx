import type { ReactNode } from 'react';
import { Button } from './Button';
import { Icon } from './Icon';
import { checkIcon, circledExclamationIcon, circledInfoIcon, warningIcon, xMarkIcon, type IconData } from './icons';

export interface MessageRowProps {
    // Lets a field point aria-describedby at the message.
    id?: string;
    // error: something failed. warning: needs attention, not failed. notice: information.
    // success: something worked. The app picks the tone.
    tone?: 'error' | 'warning' | 'notice' | 'success';
    // 'card' (default) is the bordered box, children under the message. 'strip' is a full-width
    // shell strip: no card border, a rule underneath, and children (Retry and the like) inline
    // at the right of the message instead of below it.
    variant?: 'card' | 'strip';
    // Content with the message: under it in a card, inline at its right in a strip
    // (a list, a countdown, buttons).
    children?: ReactNode;
    // Adds a dismiss button at top right; dismissLabel names it.
    onDismiss?: () => void;
    dismissLabel?: string;
    message: ReactNode;
    // Replaces the tone's mark. The tone colour still applies.
    icon?: IconData;
}

const toneIcons = { error: circledExclamationIcon, warning: warningIcon, notice: circledInfoIcon, success: checkIcon };

// Presentational only: no role or live region, so the caller decides how the message is announced.
export function MessageRow({ id, tone = 'notice', variant = 'card', message, children, onDismiss, dismissLabel = 'Dismiss', icon }: MessageRowProps) {
    return (
        <div id={id} className="ui-message-row" data-tone={tone} data-variant={variant}>
            <span className="ui-message-row-mark"><Icon icon={icon ?? toneIcons[tone]} /></span>
            <div className="ui-message-row-text">{message}</div>
            {onDismiss ? (
                <span className="ui-message-row-dismiss">
                    <Button icon size="sm" variant="ghost" aria-label={dismissLabel} onPress={onDismiss}>
                        <Icon icon={xMarkIcon} />
                    </Button>
                </span>
            ) : null}
            {children ? <div className="ui-message-row-slot">{children}</div> : null}
        </div>
    );
}
