// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { axe } from 'vitest-axe';
import { Select, playIcon, type SelectOption } from './index';

afterEach(cleanup);

const qualities: SelectOption[] = [
    { id: 'detailed', label: 'Detailed', icon: playIcon, description: 'Sharpest. Takes the longest to render.' },
    { id: 'balanced', label: 'Balanced', description: 'Good detail, much faster.' },
    { id: 'live', label: 'Live', description: 'Needs a live session.', isDisabled: true },
];

function Harness({ onChange = () => {} }: { onChange?: (v: string) => void }) {
    const [id, setId] = useState('balanced');
    return <Select label="Quality" options={qualities} value={id} onChange={(v) => { setId(v); onChange(v); }} />;
}

describe('Select rich options', () => {
    it('trigger shows the label alone, without the description', () => {
        render(<Harness />);
        expect(screen.getByRole('button').textContent).toContain('Balanced');
        expect(screen.getByRole('button').textContent).not.toContain('Good detail');
    });

    it('open list shows icon, label and description; picking returns the id', async () => {
        const onChange = vi.fn();
        render(<Harness onChange={onChange} />);
        await userEvent.click(screen.getByRole('button'));
        const detailed = screen.getByRole('option', { name: 'Detailed' });
        expect(detailed.querySelector('svg.ui-icon')).toBeTruthy();
        expect(detailed.textContent).toContain('Sharpest. Takes the longest to render.');
        expect(detailed.getAttribute('aria-describedby')).toBeTruthy();
        await userEvent.click(detailed);
        expect(onChange).toHaveBeenCalledWith('detailed');
        expect(screen.getByRole('button').textContent).toContain('Detailed');
        expect(screen.getByRole('button').textContent).not.toContain('Sharpest');
    });

    it('a disabled option is marked and cannot be picked', async () => {
        const onChange = vi.fn();
        render(<Harness onChange={onChange} />);
        await userEvent.click(screen.getByRole('button'));
        const live = screen.getByRole('option', { name: 'Live' });
        expect(live.getAttribute('aria-disabled')).toBe('true');
        expect(live.hasAttribute('data-disabled')).toBe(true);
        await userEvent.click(live);
        expect(onChange).not.toHaveBeenCalled();
    });

    it('plain string options render as before', async () => {
        render(<Select label="Lyrics from" options={['Vocals', 'Backing']} value="Vocals" onChange={() => {}} />);
        await userEvent.click(screen.getByRole('button'));
        const option = screen.getByRole('option', { name: 'Backing' });
        expect(option.textContent).toBe('Backing');
        expect(option.hasAttribute('data-rich')).toBe(false);
    });

    it('has no axe violations with the list open', async () => {
        const { container } = render(<Harness />);
        await userEvent.click(screen.getByRole('button'));
        expect((await axe(container)).violations).toEqual([]);
    });
});
