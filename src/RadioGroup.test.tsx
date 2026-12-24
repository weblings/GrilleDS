// @vitest-environment jsdom
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { Radio, RadioGroup } from './index';

afterEach(cleanup);

function Harness({ onChange = () => {} }: { onChange?: (value: string) => void }) {
    const [value, setValue] = useState('detailed');
    return (
        <RadioGroup aria-label="Export to download" value={value} onChange={(v) => { setValue(v); onChange(v); }}>
            <Radio value="detailed" name="Detailed export" tag="Best export" detail="Yesterday · 4.1 MB" />
            <Radio value="balanced" name="Balanced export" detail="Yesterday · 3.8 MB" />
            <Radio value="ply" name="PLY export" isDisabled disabledReason="Not exported yet." />
            <Radio value="frame" name="Frame" tag="Frame" />
        </RadioGroup>
    );
}

describe('RadioGroup', () => {
    it('names the group and each row from its name and tag, with detail as description', () => {
        render(<Harness />);
        expect(screen.getByRole('radiogroup', { name: 'Export to download' })).toBeTruthy();
        const detailed = screen.getByRole('radio', { name: 'Detailed export Best export' });
        expect((detailed as HTMLInputElement).checked).toBe(true);
        const describedBy = detailed.getAttribute('aria-describedby');
        expect(describedBy).toBeTruthy();
        expect(document.getElementById(describedBy!)?.textContent).toBe('Yesterday · 4.1 MB');
    });

    it('shows a disabled row with its reason and does not select it', async () => {
        const onChange = vi.fn();
        render(<Harness onChange={onChange} />);
        const ply = screen.getByRole('radio', { name: 'PLY export' }) as HTMLInputElement;
        expect(ply.disabled).toBe(true);
        const describedBy = ply.getAttribute('aria-describedby');
        expect(document.getElementById(describedBy!)?.textContent).toBe('Not exported yet.');
        await userEvent.click(screen.getByText('PLY export'));
        expect(onChange).not.toHaveBeenCalled();
    });

    it('selects on click', async () => {
        const onChange = vi.fn();
        render(<Harness onChange={onChange} />);
        await userEvent.click(screen.getByText('Balanced export'));
        expect(onChange).toHaveBeenCalledWith('balanced');
        expect((screen.getByRole('radio', { name: 'Balanced export' }) as HTMLInputElement).checked).toBe(true);
    });

    it('roves with arrow keys, selecting as it moves and skipping the disabled row', async () => {
        const onChange = vi.fn();
        render(<Harness onChange={onChange} />);
        await userEvent.tab();
        expect(document.activeElement).toBe(screen.getByRole('radio', { name: 'Detailed export Best export' }));
        await userEvent.keyboard('{ArrowDown}');
        expect(document.activeElement).toBe(screen.getByRole('radio', { name: 'Balanced export' }));
        expect(onChange).toHaveBeenLastCalledWith('balanced');
        await userEvent.keyboard('{ArrowDown}');
        expect(document.activeElement).toBe(screen.getByRole('radio', { name: 'Frame Frame' }));
        expect(onChange).toHaveBeenLastCalledWith('frame');
        await userEvent.keyboard('{ArrowUp}');
        expect(document.activeElement).toBe(screen.getByRole('radio', { name: 'Balanced export' }));
    });

    it('renders a visible label and takes children as the row name', () => {
        render(
            <RadioGroup label="Quality" defaultValue="fast">
                <Radio value="detailed">Detailed</Radio>
                <Radio value="fast">Fast</Radio>
            </RadioGroup>,
        );
        expect(screen.getByRole('radiogroup', { name: 'Quality' })).toBeTruthy();
        expect((screen.getByRole('radio', { name: 'Fast' }) as HTMLInputElement).checked).toBe(true);
    });

    it('has no axe violations', async () => {
        const { container } = render(<Harness />);
        expect((await axe(container)).violations).toEqual([]);
    });
});
