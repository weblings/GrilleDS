// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Skeleton } from './index';
import css from './styles/ui.css?inline';

afterEach(cleanup);

describe('Skeleton', () => {
    it('renders one line box per line, decorative by default', () => {
        const { container } = render(<Skeleton lines={3} />);
        const root = container.querySelector('.ui-skeleton')!;
        expect(root.getAttribute('data-variant')).toBe('text');
        expect(root.getAttribute('aria-hidden')).toBe('true');
        expect(container.querySelectorAll('.ui-skeleton-line')).toHaveLength(3);
        expect(container.querySelectorAll('.ui-skeleton-bar')).toHaveLength(3);
        expect(screen.queryByRole('img')).toBeNull();
    });

    it('is named when given a label', () => {
        render(<Skeleton lines={2} label="Loading takes" />);
        expect(screen.getByRole('img', { name: 'Loading takes' })).toBeTruthy();
    });

    it('renders a block with the given size and no lines', () => {
        const { container } = render(<Skeleton variant="block" width={280} height={158} label="Loading cover" />);
        const root = container.querySelector('.ui-skeleton')! as HTMLElement;
        expect(root.getAttribute('data-variant')).toBe('block');
        expect(root.style.width).toBe('280px');
        expect(root.style.height).toBe('158px');
        expect(container.querySelectorAll('.ui-skeleton-line')).toHaveLength(0);
    });

    it('sizes each text line box to exactly 1lh and only pulses without reduced motion', () => {
        // jsdom has no layout or media queries, so check how the stylesheet is structured instead.
        expect(css).toMatch(/\.ui-skeleton-line \{[^}]*height: 1lh/);
        const block = /@media \(prefers-reduced-motion: no-preference\) \{ \.ui-skeleton \{ animation: [^}]*\} \}/;
        expect(css).toMatch(block);
        expect(css.replace(block, '')).not.toMatch(/\.ui-skeleton[^{]*\{[^}]*animation/);
        expect(css).toMatch(/@keyframes ui-skeleton-pulse \{[^}]*opacity/);
    });

    it('has no axe violations', async () => {
        const { container } = render(<Skeleton lines={2} label="Loading" />);
        expect((await axe(container)).violations).toEqual([]);
    });
});
