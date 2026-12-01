import { useEffect, useState, type ReactNode } from 'react';
import { StatusMessage } from './StatusMessage';

export interface ToastProps {
    children?: ReactNode;
    // Buttons for a warning toast. With actions it is an alert that stays until the app removes it.
    actions?: ReactNode;
    // Success only: hides the toast after this many ms and calls onHide.
    autoHideMs?: number;
    onHide?: () => void;
}

// Sits bottom-centred over its nearest positioned ancestor. The app decides when to render it.
export function Toast({ children, actions, autoHideMs, onHide }: ToastProps) {
    const [hidden, setHidden] = useState(false);
    const autoHides = !actions && autoHideMs !== undefined;
    useEffect(() => {
        if (!autoHides) return;
        const timer = setTimeout(() => {
            setHidden(true);
            onHide?.();
        }, autoHideMs);
        return () => clearTimeout(timer);
    }, [autoHides, autoHideMs, onHide]);

    if (hidden) return null;
    if (!actions) return <div className="ui-toast" role="status">{children}</div>;
    return (
        <div className="ui-toast" data-tone="warning" role="alert">
            <StatusMessage tone="warning" flush><span>{children}</span></StatusMessage>
            <div className="ui-toast-actions">{actions}</div>
        </div>
    );
}
