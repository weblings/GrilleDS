import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';

export interface SplitPaneProps {
    /** The two panes: first (start/top) then second. */
    children: [ReactNode, ReactNode];
    /** 'horizontal' (default) puts panes side by side; 'vertical' stacks them. */
    orientation?: 'horizontal' | 'vertical';
    /** Size of the first pane as a percentage of the split axis. Controlled when set. */
    size?: number;
    /** Starting size when uncontrolled, and the size double-click resets to. */
    defaultSize?: number;
    onSizeChange?: (size: number) => void;
    /** Clamp for the first pane's percentage. */
    minSize?: number;
    maxSize?: number;
    /** Arrow-key step in percentage points; Shift multiplies it by five. */
    step?: number;
    /** Accessible name of the separator. */
    label?: string;
}

/**
 * Two panes with a draggable separator. Drag to resize, arrow keys move it (Home/End jump to the
 * clamp, Shift for bigger steps), double-click resets to defaultSize. The separator is a focusable
 * role="separator" reporting its value as a percentage.
 */
export function SplitPane({
    children, orientation = 'horizontal', size, defaultSize = 50, onSizeChange,
    minSize = 30, maxSize = 70, step = 2, label = 'Resize panes',
}: SplitPaneProps) {
    const clamp = (value: number) => Math.min(maxSize, Math.max(minSize, value));
    const [uncontrolled, setUncontrolled] = useState(() => clamp(defaultSize));
    const current = clamp(size ?? uncontrolled);
    const containerRef = useRef<HTMLDivElement>(null);
    const [dragging, setDragging] = useState(false);

    const setSize = (value: number) => {
        const next = clamp(value);
        if (size === undefined) setUncontrolled(next);
        if (next !== current) onSizeChange?.(next);
    };

    const sizeFromPointer = (event: PointerEvent<HTMLDivElement>) => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!rect) return current;
        return orientation === 'horizontal'
            ? ((event.clientX - rect.left) / rect.width) * 100
            : ((event.clientY - rect.top) / rect.height) * 100;
    };

    const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
        setDragging(true);
        event.currentTarget.setPointerCapture?.(event.pointerId);
        setSize(sizeFromPointer(event));
    };
    const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
        if (dragging) setSize(sizeFromPointer(event));
    };
    const endDrag = () => setDragging(false);

    const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        const delta = step * (event.shiftKey ? 5 : 1);
        const decrease = orientation === 'horizontal' ? 'ArrowLeft' : 'ArrowUp';
        const increase = orientation === 'horizontal' ? 'ArrowRight' : 'ArrowDown';
        if (event.key === decrease) setSize(current - delta);
        else if (event.key === increase) setSize(current + delta);
        else if (event.key === 'Home') setSize(minSize);
        else if (event.key === 'End') setSize(maxSize);
        else return;
        event.preventDefault();
    };

    return (
        <div ref={containerRef} className="ui-split-pane" data-orientation={orientation}>
            <div className="ui-split-pane-pane" style={{ flex: `0 1 ${current}%` }}>{children[0]}</div>
            <div
                className="ui-split-pane-separator"
                data-dragging={dragging || undefined}
                role="separator"
                aria-label={label}
                aria-orientation={orientation === 'horizontal' ? 'vertical' : 'horizontal'}
                aria-valuenow={Math.round(current)}
                aria-valuemin={minSize}
                aria-valuemax={maxSize}
                aria-valuetext={`${Math.round(current)}%`}
                tabIndex={0}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onKeyDown={onKeyDown}
                onDoubleClick={() => setSize(defaultSize)}
            />
            <div className="ui-split-pane-pane">{children[1]}</div>
        </div>
    );
}
