import type { ReactNode } from 'react';
import { Icon } from './Icon';
import { checkIcon, circledExclamationIcon, warningIcon } from './icons';

export interface StatusMessageProps {
    id?: string;
    tone?: 'neutral' | 'warning' | 'error' | 'success';
    // Assertive announcement for feedback to an action the user just took.
    urgent?: boolean;
    // Drops the default top margin so it can sit flush in a tight container.
    flush?: boolean;
    children?: ReactNode;
}

const toneIcons = { warning: warningIcon, error: circledExclamationIcon, success: checkIcon };

// The live region stays mounted while empty so screen readers announce text that appears later.
export function StatusMessage({ id, tone = 'neutral', urgent = false, flush = false, children }: StatusMessageProps) {
    return (
        <div
            id={id}
            className="ui-status-message"
            data-tone={tone}
            data-flush={flush || undefined}
            role={urgent ? 'alert' : 'status'}
            aria-live={urgent ? 'assertive' : 'polite'}
        >
            {tone !== 'neutral' && children ? <Icon icon={toneIcons[tone]} /> : null}
            {children}
        </div>
    );
}
