// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { axe } from 'vitest-axe';
import { SplitPane } from './index';

afterEach(cleanup);

function Harness({ onSizeChange = () => {}, ...props }: { onSizeChange?: (size: number) => void } & Record<string, unknown>) {
    const [size, setSize] = useState(50);
    return (
        <SplitPane size={size} onSizeChange={(s) => { setSize(s); onSizeChange(s); }} {...props}>
            <div>Catalog</div>
            <div>Player</div>
        </SplitPane>
    );
}

describe('SplitPane', () => {
    it('renders both panes and a focusable separator reporting its value', async () => {
        render(<Harness />);
        expect(screen.getByText('Catalog')).toBeTruthy();
        expect(screen.getByText('Player')).toBeTruthy();
        const separator = screen.getByRole('separator', { name: 'Resize panes' });
        expect(separator.getAttribute('aria-orientation')).toBe('vertical');
        expect(separator.getAttribute('aria-valuenow')).toBe('50');
        expect(separator.getAttribute('aria-valuemin')).toBe('30');
        expect(separator.getAttribute('aria-valuemax')).toBe('70');
        await userEvent.tab();
        expect(document.activeElement).toBe(separator);
    });

    it('moves with arrow keys, Shift for bigger steps, and clamps to 30-70', async () => {
        const onSizeChange = vi.fn();
        render(<Harness onSizeChange={onSizeChange} />);
        const separator = screen.getByRole('separator');
        await userEvent.tab();
        await userEvent.keyboard('{ArrowRight}');
        expect(separator.getAttribute('aria-valuenow')).toBe('52');
        await userEvent.keyboard('{Shift>}{ArrowLeft}{/Shift}');
        expect(separator.getAttribute('aria-valuenow')).toBe('42');
        await userEvent.keyboard('{End}');
        expect(separator.getAttribute('aria-valuenow')).toBe('70');
        await userEvent.keyboard('{ArrowRight}');
        expect(separator.getAttribute('aria-valuenow')).toBe('70');
        await userEvent.keyboard('{Home}');
        expect(separator.getAttribute('aria-valuenow')).toBe('30');
        expect(onSizeChange).toHaveBeenLastCalledWith(30);
    });

    it('drags with the pointer and clamps', () => {
        const onSizeChange = vi.fn();
        const { container } = render(<Harness onSizeChange={onSizeChange} />);
        const root = container.querySelector('.ui-split-pane') as HTMLElement;
        root.getBoundingClientRect = () => ({ left: 0, top: 0, width: 1000, height: 400, right: 1000, bottom: 400, x: 0, y: 0, toJSON: () => {} }) as DOMRect;
        const separator = screen.getByRole('separator');
        fireEvent.pointerDown(separator, { pointerId: 1, clientX: 600, clientY: 0 });
        expect(separator.getAttribute('aria-valuenow')).toBe('60');
        fireEvent.pointerMove(separator, { pointerId: 1, clientX: 900, clientY: 0 });
        expect(separator.getAttribute('aria-valuenow')).toBe('70');
        fireEvent.pointerUp(separator, { pointerId: 1 });
        fireEvent.pointerMove(separator, { pointerId: 1, clientX: 400, clientY: 0 });
        expect(separator.getAttribute('aria-valuenow')).toBe('70');
        expect(onSizeChange).toHaveBeenLastCalledWith(70);
    });

    it('resets to defaultSize on double-click, uncontrolled', () => {
        render(
            <SplitPane defaultSize={40}>
                <div>First</div>
                <div>Second</div>
            </SplitPane>,
        );
        const separator = screen.getByRole('separator');
        expect(separator.getAttribute('aria-valuenow')).toBe('40');
        fireEvent.keyDown(separator, { key: 'End' });
        expect(separator.getAttribute('aria-valuenow')).toBe('70');
        fireEvent.doubleClick(separator);
        expect(separator.getAttribute('aria-valuenow')).toBe('40');
    });

    it('stacks vertically with up/down arrows', async () => {
        render(
            <SplitPane orientation="vertical">
                <div>Top</div>
                <div>Bottom</div>
            </SplitPane>,
        );
        const separator = screen.getByRole('separator');
        expect(separator.getAttribute('aria-orientation')).toBe('horizontal');
        await userEvent.tab();
        await userEvent.keyboard('{ArrowDown}');
        expect(separator.getAttribute('aria-valuenow')).toBe('52');
        await userEvent.keyboard('{ArrowRight}');
        expect(separator.getAttribute('aria-valuenow')).toBe('52');
    });

    it('has no axe violations', async () => {
        const { container } = render(<Harness />);
        expect((await axe(container)).violations).toEqual([]);
    });
});
