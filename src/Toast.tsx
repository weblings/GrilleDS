import { useEffect, useState, type FocusEvent, type ReactNode } from 'react';
import { StatusMessage } from './StatusMessage';

export type ToastTone = 'neutral' | 'success' | 'warning';
// 'completion' confirms finished work and hides itself; 'opt-in' asks a question (Not now / Turn on)
// and stays until the app removes it.
export type ToastAutoHidePolicy = 'completion' | 'opt-in';

// How long a completion toast stays when autoHideMs is left out.
const COMPLETION_MS = 6000;

export interface ToastProps {
    children?: ReactNode;
    // 'neutral' and 'success' are the symbol-free one-line pill, announced as a status, with any
    // actions inline (View; Not now / Turn on). 'warning' is the alert with a warning mark and its
    // actions under the text, and never hides itself. Left out, the legacy shape holds exactly:
    // actions mean warning, no actions mean a plain status that only hides when autoHideMs is given.
    tone?: ToastTone;
    actions?: ReactNode;
    // Only read for neutral/success. Defaults to 'completion'.
    autoHidePolicy?: ToastAutoHidePolicy;
    // Hides the toast after this many ms and calls onHide. Overrides the policy default;
    // false keeps a neutral/success toast until the app removes it.
    autoHideMs?: number | false;
    onHide?: () => void;
}

// Sits bottom-centred over its nearest positioned ancestor. The app decides when to render it.
// Hovering or focusing inside a pill pauses its auto-hide, so an action stays reachable.
export function Toast({ children, tone, actions, autoHidePolicy = 'completion', autoHideMs, onHide }: ToastProps) {
    const [hidden, setHidden] = useState(false);
    const [paused, setPaused] = useState(false);
    const pill = tone === 'neutral' || tone === 'success';
    const warning = tone === 'warning' || (tone === undefined && !!actions);
    const hideMs = warning || autoHideMs === false
        ? undefined
        : autoHideMs ?? (pill && autoHidePolicy === 'completion' ? COMPLETION_MS : undefined);
    useEffect(() => {
        if (hideMs === undefined || paused) return;
        const timer = setTimeout(() => {
            setHidden(true);
            onHide?.();
        }, hideMs);
        return () => clearTimeout(timer);
    }, [hideMs, paused, onHide]);

    if (hidden) return null;
    if (warning) {
        return (
            <div className="ui-toast" data-tone="warning" role="alert">
                <StatusMessage tone="warning" flush><span>{children}</span></StatusMessage>
                {actions ? <div className="ui-toast-actions">{actions}</div> : null}
            </div>
        );
    }
    if (!pill) return <div className="ui-toast" role="status">{children}</div>;
    const onBlur = (e: FocusEvent<HTMLDivElement>) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
    };
    return (
        <div
            className="ui-toast"
            data-tone={tone}
            data-pill=""
            role="status"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={onBlur}
        >
            <span className="ui-toast-line">{children}</span>
            {actions ? <span className="ui-toast-actions">{actions}</span> : null}
        </div>
    );
}
