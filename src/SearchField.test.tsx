// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { axe } from 'vitest-axe';
import { SearchField, type SearchFieldProps } from './index';

afterEach(cleanup);

function Harness(props: Partial<SearchFieldProps> = {}) {
    const [q, setQ] = useState(props.value ?? '');
    return <SearchField label="Search takes" placeholder="Search" {...props} value={q} onChange={(v) => { setQ(v); props.onChange?.(v); }} />;
}

describe('SearchField', () => {
    it('keeps the plain field as it was: visible label, no clear or cancel', () => {
        const { container } = render(<Harness />);
        expect(screen.getByRole('searchbox', { name: 'Search takes' })).toBeTruthy();
        expect(container.querySelector('.ui-search-field[data-label-hidden]')).toBeNull();
        expect(screen.queryByRole('button')).toBeNull();
    });

    it('hideLabel keeps the accessible name and marks the field compact', () => {
        const { container } = render(<Harness hideLabel />);
        expect(screen.getByRole('searchbox', { name: 'Search takes' })).toBeTruthy();
        expect(container.querySelector('.ui-search-field[data-label-hidden] > .ui-field-label')?.textContent).toBe('Search takes');
    });

    it('clearable shows a clear button only with text, and clearing keeps focus', async () => {
        const onChange = vi.fn();
        const { container } = render(<Harness hideLabel clearable onChange={onChange} />);
        const input = screen.getByRole('searchbox', { name: 'Search takes' });
        // Empty: React Aria marks the field data-empty and the stylesheet hides the button.
        expect(container.querySelector('.ui-search-field[data-empty]')).not.toBeNull();
        await userEvent.type(input, 'reverb');
        expect(container.querySelector('.ui-search-field[data-empty]')).toBeNull();
        await userEvent.click(screen.getByRole('button', { name: 'Clear search' }));
        expect((input as HTMLInputElement).value).toBe('');
        expect(onChange).toHaveBeenLastCalledWith('');
        expect(document.activeElement).toBe(input);
    });

    it('collapsible starts as an icon button, expands to a focused field with Cancel', async () => {
        const onExpandedChange = vi.fn();
        render(<Harness hideLabel clearable collapsible onExpandedChange={onExpandedChange} />);
        const icon = screen.getByRole('button', { name: 'Search takes' });
        expect(icon.getAttribute('aria-expanded')).toBe('false');
        expect(screen.queryByRole('searchbox')).toBeNull();
        await userEvent.click(icon);
        expect(onExpandedChange).toHaveBeenCalledWith(true);
        const input = screen.getByRole('searchbox', { name: 'Search takes' });
        expect(document.activeElement).toBe(input);
        expect(screen.getByRole('button', { name: 'Cancel' })).toBeTruthy();
    });

    it('Cancel clears, collapses, and returns focus to the icon button', async () => {
        const onChange = vi.fn();
        render(<Harness hideLabel clearable collapsible onChange={onChange} />);
        await userEvent.click(screen.getByRole('button', { name: 'Search takes' }));
        await userEvent.type(screen.getByRole('searchbox'), 'reverb');
        await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
        expect(onChange).toHaveBeenLastCalledWith('');
        expect(screen.queryByRole('searchbox')).toBeNull();
        expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Search takes' }));
    });

    it('Esc collapses like Cancel', async () => {
        render(<Harness hideLabel collapsible />);
        await userEvent.click(screen.getByRole('button', { name: 'Search takes' }));
        await userEvent.type(screen.getByRole('searchbox'), 'reverb');
        await userEvent.keyboard('{Escape}');
        expect(screen.queryByRole('searchbox')).toBeNull();
        expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Search takes' }));
    });

    it('collapsible without a controlled value owns and clears its text', async () => {
        const onChange = vi.fn();
        render(<SearchField label="Search takes" hideLabel collapsible onChange={onChange} />);
        await userEvent.click(screen.getByRole('button', { name: 'Search takes' }));
        await userEvent.type(screen.getByRole('searchbox'), 'reverb');
        await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
        expect(onChange).toHaveBeenLastCalledWith('');
        await userEvent.click(screen.getByRole('button', { name: 'Search takes' }));
        expect((screen.getByRole('searchbox') as HTMLInputElement).value).toBe('');
    });

    it('controlled expanded follows the prop and reports requests', async () => {
        const onExpandedChange = vi.fn();
        const { rerender } = render(<Harness hideLabel collapsible expanded={false} onExpandedChange={onExpandedChange} />);
        await userEvent.click(screen.getByRole('button', { name: 'Search takes' }));
        expect(onExpandedChange).toHaveBeenCalledWith(true);
        expect(screen.queryByRole('searchbox')).toBeNull();
        rerender(<Harness hideLabel collapsible expanded onExpandedChange={onExpandedChange} />);
        expect(screen.getByRole('searchbox')).toBeTruthy();
    });

    it('has no axe violations collapsed or expanded', async () => {
        const { container } = render(<Harness hideLabel clearable collapsible />);
        expect((await axe(container)).violations).toEqual([]);
        await userEvent.click(screen.getByRole('button', { name: 'Search takes' }));
        expect((await axe(container)).violations).toEqual([]);
    });
});
