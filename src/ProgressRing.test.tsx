// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { ProgressRing } from './index';

afterEach(cleanup);

const C = 2 * Math.PI * 9;

describe('ProgressRing', () => {
    it('exposes a named progressbar with its percent value', () => {
        render(<ProgressRing label="Export progress" value={40} />);
        const ring = screen.getByRole('progressbar', { name: 'Export progress' });
        expect(ring.getAttribute('aria-valuenow')).toBe('40');
        expect(ring.getAttribute('aria-valuemin')).toBe('0');
        expect(ring.getAttribute('aria-valuemax')).toBe('100');
        expect(ring.getAttribute('aria-valuetext')).toContain('40');
    });

    it('draws the arc as that fraction of the circumference, from the top', () => {
        const { container } = render(<ProgressRing label="Export progress" value={25} />);
        const arc = container.querySelector('.ui-progress-ring-arc')!;
        expect(arc.getAttribute('stroke-dasharray')).toBe(`${C * 0.25} ${C}`);
        expect(arc.getAttribute('transform')).toBe('rotate(-90 12 12)');
        expect(container.querySelector('.ui-progress-ring-track')).toBeTruthy();
    });

    it('draws no arc at zero and a full arc at 100, clamping past the range', () => {
        const { container, rerender } = render(<ProgressRing label="Export progress" value={0} />);
        expect(container.querySelector('.ui-progress-ring-arc')).toBeNull();
        rerender(<ProgressRing label="Export progress" value={140} />);
        expect(container.querySelector('.ui-progress-ring-arc')!.getAttribute('stroke-dasharray')).toBe(`${C} ${C}`);
    });

    it('marks the frozen state and says paused in the value text', () => {
        const { container } = render(<ProgressRing label="Export progress" value={50} frozen />);
        const ring = screen.getByRole('progressbar', { name: 'Export progress' });
        expect(ring.hasAttribute('data-frozen')).toBe(true);
        expect(ring.getAttribute('aria-valuetext')).toBe('50%, paused');
        expect(container.querySelector('.ui-progress-ring-arc')).toBeTruthy();
    });

    it('keeps a given valueText over the frozen text, and scales a custom range', () => {
        const { container } = render(<ProgressRing label="Frames" value={50} maxValue={200} valueText="50 of 200" frozen />);
        expect(screen.getByRole('progressbar').getAttribute('aria-valuetext')).toBe('50 of 200');
        expect(container.querySelector('.ui-progress-ring-arc')!.getAttribute('stroke-dasharray')).toBe(`${C * 0.25} ${C}`);
    });

    it('marks size and tone', () => {
        const { container, rerender } = render(<ProgressRing label="Export progress" value={10} />);
        const ring = container.querySelector('.ui-progress-ring')!;
        expect(ring.getAttribute('data-size')).toBe('md');
        expect(ring.getAttribute('data-tone')).toBe('default');
        rerender(<ProgressRing label="Export progress" value={10} size="lg" tone="muted" />);
        expect(ring.getAttribute('data-size')).toBe('lg');
        expect(ring.getAttribute('data-tone')).toBe('muted');
    });

    it('has no axe violations', async () => {
        const { container } = render(<ProgressRing label="Export progress" value={30} frozen />);
        expect((await axe(container)).violations).toEqual([]);
    });
});
