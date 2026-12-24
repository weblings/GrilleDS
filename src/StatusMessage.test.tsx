// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { StatusMessage } from './index';
import { checkIcon } from './icons';

afterEach(cleanup);

describe('StatusMessage success tone', () => {
    it('renders data-tone="success" with the check mark, announced politely', () => {
        const { container } = render(<StatusMessage tone="success">Saved.</StatusMessage>);
        const status = screen.getByRole('status');
        expect(status.getAttribute('data-tone')).toBe('success');
        expect(status.getAttribute('aria-live')).toBe('polite');
        expect(status.textContent).toBe('Saved.');
        expect(container.querySelector('path')!.getAttribute('d')).toBe(checkIcon.paths[0].d);
    });

    it('neutral and empty success render no mark; the live region stays mounted', () => {
        const { container } = render(<StatusMessage>Plain.</StatusMessage>);
        expect(container.querySelector('svg')).toBeNull();
        const { container: empty } = render(<StatusMessage tone="success" />);
        expect(empty.querySelector('.ui-status-message')).not.toBeNull();
        expect(empty.querySelector('svg')).toBeNull();
    });

    it('has no axe violations', async () => {
        const { container } = render(<StatusMessage tone="success">Saved.</StatusMessage>);
        expect((await axe(container)).violations).toEqual([]);
    });
});
