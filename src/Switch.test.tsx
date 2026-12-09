// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Switch } from './index';

afterEach(cleanup);

describe('Switch row layout and description', () => {
    it('marks the layout and defaults to inline', () => {
        const { container, rerender } = render(<Switch label="Cam" isSelected onChange={() => {}} />);
        expect(container.querySelector('.ui-switch')?.getAttribute('data-layout')).toBe('inline');
        rerender(<Switch label="Cam" layout="row" isSelected onChange={() => {}} />);
        expect(container.querySelector('.ui-switch')?.getAttribute('data-layout')).toBe('row');
    });

    it.each(['inline', 'row'] as const)('describes the switch by its description in %s layout', (layout) => {
        render(<Switch label="Cam" layout={layout} description="Not calibrated" isSelected onChange={() => {}} />);
        const input = screen.getByRole('switch', { name: 'Cam' });
        const id = input.getAttribute('aria-describedby');
        expect(id).toBeTruthy();
        expect(document.getElementById(id!)?.textContent).toBe('Not calibrated');
    });

    it('has no aria-describedby without a description', () => {
        render(<Switch label="Cam" layout="row" isSelected onChange={() => {}} />);
        expect(screen.getByRole('switch').hasAttribute('aria-describedby')).toBe(false);
    });

    it('toggles from a label click and ignores clicks while disabled', async () => {
        const onChange = vi.fn();
        const { rerender } = render(<Switch label="Cam" layout="row" description="Hint" isSelected={false} onChange={onChange} />);
        await userEvent.click(screen.getByText('Cam'));
        expect(onChange).toHaveBeenLastCalledWith(true);
        rerender(<Switch label="Cam" layout="row" description="Hint" isSelected={false} onChange={onChange} isDisabled />);
        await userEvent.click(screen.getByText('Hint'));
        expect(onChange).toHaveBeenCalledTimes(1);
    });
});
