// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Spinner, StatusMessage } from './index';
import css from './styles/ui.css?inline';

afterEach(cleanup);

describe('Spinner', () => {
    it('is hidden from screen readers by default', () => {
        const { container } = render(<Spinner />);
        expect(container.querySelector('.ui-spinner')?.getAttribute('aria-hidden')).toBe('true');
        expect(screen.queryByRole('img')).toBeNull();
    });

    it('is named when given a label', () => {
        render(<Spinner label="Loading" />);
        expect(screen.getByRole('img', { name: 'Loading' })).toBeTruthy();
    });

    it('leaves the text of a StatusMessage as its accessible content', () => {
        render(<StatusMessage><Spinner />Searching 40 of 254</StatusMessage>);
        expect(screen.getByRole('status').textContent).toBe('Searching 40 of 254');
    });

    it('only animates inside a no-preference reduced-motion query', () => {
        // jsdom has no media queries, so check how the stylesheet is structured instead.
        const block = /@media \(prefers-reduced-motion: no-preference\) \{ \.ui-spinner \{ animation: [^}]*\} \}/;
        expect(css).toMatch(block);
        expect(css.replace(block, '')).not.toMatch(/\.ui-spinner[^{]*\{[^}]*animation/);
    });

    it('has no axe violations', async () => {
        const { container } = render(<StatusMessage><Spinner />Searching</StatusMessage>);
        expect((await axe(container)).violations).toEqual([]);
    });
});
