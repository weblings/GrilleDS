import { useCallback, useLayoutEffect, useRef, type ReactNode } from 'react';
import { FocusEdge, register, useHasTopLayer } from './topLayer';

export interface MessageAreaProps {
    // MessageRows or other notices. Render the area only while there is something to show.
    children: ReactNode;
}

const HEIGHT_VAR = '--ui-message-area-height';

// A persistent notice strip that stays usable above an open Modal. The modal sits in the space below it.
export function MessageArea({ children }: MessageAreaProps) {
    const node = useRef<HTMLDivElement | null>(null);
    const hasModal = useHasTopLayer('modal');
    const ref = useCallback((el: HTMLDivElement | null) => {
        node.current = el;
        register('area', el);
    }, []);
    useLayoutEffect(() => {
        const el = node.current;
        if (!el) return;
        const root = document.documentElement;
        const write = () => root.style.setProperty(HEIGHT_VAR, `${el.offsetHeight}px`);
        write();
        const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(write);
        observer?.observe(el);
        return () => {
            observer?.disconnect();
            root.style.removeProperty(HEIGHT_VAR);
        };
    }, []);
    return (
        // The attribute keeps focus and screen readers able to reach it while a Modal is open
        <div ref={ref} className="ui-message-area" role="status" data-react-aria-top-layer="true">
            {hasModal && <FocusEdge own="area" other="modal" end={false} />}
            <div className="ui-message-area-inner">{children}</div>
            {hasModal && <FocusEdge own="area" other="modal" end />}
        </div>
    );
}
