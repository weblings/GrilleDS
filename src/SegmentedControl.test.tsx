// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { axe } from 'vitest-axe';
import { SegmentedControl } from './index';

afterEach(cleanup);

const items = [
    { id: 'a', label: 'Capture' },
    { id: 'b', label: 'Corners', isDisabled: true },
    { id: 'c', label: 'Review' },
];

function Harness({ onChange = () => {} }: { onChange?: (id: string) => void }) {
    const [key, setKey] = useState('a');
    return <SegmentedControl label="Step" items={items} selectedKey={key} onChange={(id) => { setKey(id); onChange(id); }} />;
}

describe('SegmentedControl', () => {
    it('names the group and marks the selected item', () => {
        render(<Harness />);
        expect(screen.getByRole('radiogroup', { name: 'Step' })).toBeTruthy();
        expect(screen.getByRole('radio', { name: 'Capture' }).getAttribute('aria-checked')).toBe('true');
        expect(screen.getByRole('radio', { name: 'Review' }).getAttribute('aria-checked')).toBe('false');
    });

    it('fires onChange with the id on click', async () => {
        const onChange = vi.fn();
        render(<Harness onChange={onChange} />);
        await userEvent.click(screen.getByRole('radio', { name: 'Review' }));
        expect(onChange).toHaveBeenCalledWith('c');
        expect(screen.getByRole('radio', { name: 'Review' }).getAttribute('aria-checked')).toBe('true');
    });

    it('does not select a disabled item', async () => {
        const onChange = vi.fn();
        render(<Harness onChange={onChange} />);
        await userEvent.click(screen.getByRole('radio', { name: 'Corners' }));
        expect(onChange).not.toHaveBeenCalled();
        expect(screen.getByRole('radio', { name: 'Capture' }).getAttribute('aria-checked')).toBe('true');
    });

    it('keeps the selection when the selected item is pressed again', async () => {
        const onChange = vi.fn();
        render(<Harness onChange={onChange} />);
        await userEvent.click(screen.getByRole('radio', { name: 'Capture' }));
        expect(onChange).not.toHaveBeenCalled();
        expect(screen.getByRole('radio', { name: 'Capture' }).getAttribute('aria-checked')).toBe('true');
    });

    it('moves focus with arrow keys, skips the disabled item, and selects with Space', async () => {
        const onChange = vi.fn();
        render(<Harness onChange={onChange} />);
        await userEvent.tab();
        expect(document.activeElement).toBe(screen.getByRole('radio', { name: 'Capture' }));
        await userEvent.keyboard('{ArrowRight}');
        expect(document.activeElement).toBe(screen.getByRole('radio', { name: 'Review' }));
        expect(onChange).not.toHaveBeenCalled();
        await userEvent.keyboard(' ');
        expect(onChange).toHaveBeenCalledWith('c');
    });

    it('has no axe violations', async () => {
        const { container } = render(<Harness />);
        expect((await axe(container)).violations).toEqual([]);
    });
});
