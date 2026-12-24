// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Button, MessageRow } from './index';
import { checkIcon, circledInfoIcon, warningIcon } from './icons';

afterEach(cleanup);

describe('MessageRow warning tone', () => {
    it('renders data-tone="warning" and the warning mark', () => {
        const { container } = render(<MessageRow tone="warning" message="Camera is in use" />);
        expect(container.querySelector('.ui-message-row')!.getAttribute('data-tone')).toBe('warning');
        const mark = container.querySelector('.ui-message-row-mark path')!.getAttribute('d');
        expect(mark).toBe(warningIcon.paths[0].d);
        const { container: error } = render(<MessageRow tone="error" message="x" />);
        expect(mark).not.toBe(error.querySelector('.ui-message-row-mark path')!.getAttribute('d'));
    });
});

describe('MessageRow success tone and strip variant', () => {
    it('success renders the check mark; notice keeps its circled-info mark', () => {
        const { container } = render(<MessageRow tone="success" message="Export finished." />);
        const row = container.querySelector('.ui-message-row')!;
        expect(row.getAttribute('data-tone')).toBe('success');
        expect(row.getAttribute('data-variant')).toBe('card');
        expect(container.querySelector('.ui-message-row-mark path')!.getAttribute('d')).toBe(checkIcon.paths[0].d);
        const { container: notice } = render(<MessageRow message="x" />);
        expect(notice.querySelector('.ui-message-row-mark path')!.getAttribute('d')).toBe(circledInfoIcon.paths[0].d);
    });

    it('strip carries children (Retry) and dismiss alongside the message', () => {
        const { container } = render(
            <MessageRow variant="strip" tone="error" message="Could not reach the capture server." onDismiss={() => {}}>
                <Button size="sm">Retry</Button>
            </MessageRow>,
        );
        const row = container.querySelector('.ui-message-row')!;
        expect(row.getAttribute('data-variant')).toBe('strip');
        expect(row.getAttribute('data-tone')).toBe('error');
        expect(screen.getByRole('button', { name: 'Retry' })).toBeTruthy();
        expect(screen.getByRole('button', { name: 'Dismiss' })).toBeTruthy();
        expect(container.querySelector('.ui-message-row-slot')?.textContent).toBe('Retry');
    });

    it('has no axe violations as a success strip', async () => {
        const { container } = render(
            <MessageRow variant="strip" tone="success" message="Connected." onDismiss={() => {}}>
                <Button size="sm">Retry</Button>
            </MessageRow>,
        );
        expect((await axe(container)).violations).toEqual([]);
    });
});
