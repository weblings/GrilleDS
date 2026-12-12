// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { ProgressBar } from './index';

afterEach(cleanup);

describe('ProgressBar', () => {
    it('exposes a named progressbar with its value', () => {
        render(<ProgressBar label="Export progress" value={40} />);
        const bar = screen.getByRole('progressbar', { name: 'Export progress' });
        expect(bar.getAttribute('aria-valuenow')).toBe('40');
        expect(bar.getAttribute('aria-valuemin')).toBe('0');
        expect(bar.getAttribute('aria-valuemax')).toBe('100');
    });

    it('sizes the fill to the percentage of a custom range', () => {
        const { container } = render(<ProgressBar label="Frames" value={50} maxValue={200} valueText="50 of 200" />);
        expect((container.querySelector('.ui-progress-bar-fill') as HTMLElement).style.width).toBe('25%');
        expect(screen.getByRole('progressbar').getAttribute('aria-valuetext')).toBe('50 of 200');
    });

    it('has no value while the length is unknown', () => {
        const { container } = render(<ProgressBar label="Export progress" />);
        expect(screen.getByRole('progressbar').hasAttribute('aria-valuenow')).toBe(false);
        expect(screen.getByRole('progressbar').hasAttribute('data-indeterminate')).toBe(true);
        expect((container.querySelector('.ui-progress-bar-fill') as HTMLElement).style.width).toBe('');
    });

    it('has no axe violations', async () => {
        const { container } = render(<ProgressBar label="Export progress" value={30} />);
        expect((await axe(container)).violations).toEqual([]);
    });
});
