// @vitest-environment jsdom
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { Button, Dialog, MessageArea, Modal } from './index';

afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
});

function App({ onApprove }: { onApprove?: () => void }) {
    const [open, setOpen] = useState(true);
    return (
        <>
            <MessageArea>
                <Button onPress={onApprove}>Approve</Button>
                <Button>Deny</Button>
            </MessageArea>
            <Button>Behind</Button>
            <Modal isOpen={open} onOpenChange={setOpen}>
                <Dialog aria-label="Add camera">
                    <Button>First</Button>
                    <Button>Last</Button>
                </Dialog>
            </Modal>
        </>
    );
}

const focused = () => document.activeElement?.textContent;

describe('MessageArea', () => {
    it('stays clickable and visible to screen readers above an open modal', async () => {
        const onApprove = vi.fn();
        render(<App onApprove={onApprove} />);
        const area = screen.getByRole('status');
        expect(area.closest('[aria-hidden="true"]')).toBeNull();
        expect(screen.getByRole('button', { name: 'Approve' })).toBeTruthy();
        // The page behind is hidden, the area is not
        expect(screen.queryByRole('button', { name: 'Behind' })).toBeNull();
        await userEvent.click(screen.getByRole('button', { name: 'Approve' }));
        expect(onApprove).toHaveBeenCalledTimes(1);
        expect(screen.getByRole('dialog')).toBeTruthy();
    });

    it('cycles Tab from the modal into the area and back, and Shift+Tab the other way', async () => {
        render(<App />);
        await userEvent.click(screen.getByRole('button', { name: 'First' }));
        await userEvent.tab();
        expect(focused()).toBe('Last');
        await userEvent.tab();
        expect(focused()).toBe('Approve');
        await userEvent.tab();
        expect(focused()).toBe('Deny');
        await userEvent.tab();
        expect(focused()).toBe('First');
        await userEvent.tab({ shift: true });
        expect(focused()).toBe('Deny');
        await userEvent.tab({ shift: true });
        expect(focused()).toBe('Approve');
        await userEvent.tab({ shift: true });
        expect(focused()).toBe('Last');
    });

    it('publishes its height as a CSS variable the modal overlay uses, and clears it on unmount', async () => {
        // jsdom has no layout, so the height is stubbed and the variable is asserted, not pixels
        vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(72);
        const { unmount } = render(<App />);
        expect(document.documentElement.style.getPropertyValue('--ui-message-area-height')).toBe('72px');
        expect(document.querySelector('.ui-modal-overlay')).toBeTruthy();
        unmount();
        await waitFor(() => expect(document.documentElement.style.getPropertyValue('--ui-message-area-height')).toBe(''));
    });

    it('adds no tab stops when no modal is open', async () => {
        render(<MessageArea><Button>Approve</Button></MessageArea>);
        expect(document.querySelector('[data-ui-focus-edge]')).toBeNull();
    });

    it('has no axe violations above an open modal', async () => {
        const { container } = render(<App />);
        const results = await axe(document.body);
        expect(results.violations).toEqual([]);
        expect(container).toBeTruthy();
    });
});
