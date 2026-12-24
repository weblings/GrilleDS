// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { Button, Dialog, DialogTrigger, InfoTooltip } from './index';

afterEach(cleanup);

const info = () => screen.getByRole('button', { name: 'About export quality' });
const tip = () => screen.queryByRole('tooltip');

function Host({ delay = 0 }: { delay?: number }) {
    return (
        <div>
            <span>Export quality <InfoTooltip label="About export quality" delay={delay}>Detailed renders every frame.</InfoTooltip></span>
            <button>Elsewhere</button>
        </div>
    );
}

describe('InfoTooltip', () => {
    it('is a named info button with no tooltip until asked, and passes axe open and closed', async () => {
        const { container } = render(<Host />);
        expect(info().getAttribute('aria-expanded')).toBe('false');
        expect(info().querySelector('svg.ui-icon')).not.toBeNull();
        expect(tip()).toBeNull();
        expect((await axe(container)).violations).toEqual([]);
        await userEvent.click(info());
        expect(await screen.findByRole('tooltip')).toBeTruthy();
        expect(info().getAttribute('aria-expanded')).toBe('true');
        expect(info().getAttribute('aria-describedby')).toBeTruthy();
        expect(document.getElementById(info().getAttribute('aria-describedby')!)!.textContent).toBe('Detailed renders every frame.');
        expect((await axe(container)).violations).toEqual([]);
    });

    it('shows on hover after the delay and hides on leave', async () => {
        render(<Host delay={600} />);
        await userEvent.hover(info());
        expect(tip()).toBeNull();
        expect((await screen.findByRole('tooltip', {}, { timeout: 3000 })).textContent).toBe('Detailed renders every frame.');
        await userEvent.unhover(info());
        await waitFor(() => expect(tip()).toBeNull());
    });

    it('shows at once on keyboard focus and hides on Escape without popping back', async () => {
        render(<Host delay={5000} />);
        await userEvent.tab();
        expect(document.activeElement).toBe(info());
        expect(await screen.findByRole('tooltip')).toBeTruthy();
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(tip()).toBeNull());
        // Still focused: it stays hidden until focus leaves and returns.
        await new Promise((r) => setTimeout(r, 50));
        expect(tip()).toBeNull();
        await userEvent.tab();
        await userEvent.tab({ shift: true });
        expect(await screen.findByRole('tooltip')).toBeTruthy();
    });

    it('pins open on tap, stays after the pointer leaves, and closes on an outside press', async () => {
        render(<Host />);
        // Touch is emulated with pointer events, since user-event has no touch pointer.
        const init = { pointerType: 'touch', pointerId: 7, button: 0, isPrimary: true, width: 1, height: 1 };
        fireEvent.pointerDown(info(), init);
        fireEvent.pointerUp(info(), init);
        fireEvent.click(info(), { detail: 1 });
        expect(await screen.findByRole('tooltip')).toBeTruthy();
        await userEvent.unhover(info());
        await new Promise((r) => setTimeout(r, 50));
        expect(tip()).toBeTruthy();
        await userEvent.click(screen.getByRole('button', { name: 'Elsewhere' }));
        await waitFor(() => expect(tip()).toBeNull());
    });

    it('closes a pinned tooltip on a second press and on Escape', async () => {
        render(<Host />);
        await userEvent.click(info());
        expect(await screen.findByRole('tooltip')).toBeTruthy();
        await userEvent.click(info());
        await waitFor(() => expect(tip()).toBeNull());
        await userEvent.unhover(info());
        await userEvent.click(info());
        expect(await screen.findByRole('tooltip')).toBeTruthy();
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(tip()).toBeNull());
    });

    it('pins and unpins from the keyboard', async () => {
        render(<Host />);
        await userEvent.tab();
        expect(await screen.findByRole('tooltip')).toBeTruthy();
        await userEvent.keyboard('{Enter}');
        await userEvent.tab();
        // Pinned: focus leaving does not close it.
        await new Promise((r) => setTimeout(r, 50));
        expect(tip()).toBeTruthy();
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(tip()).toBeNull());
    });
});

describe('InfoTooltip inside a popover', () => {
    it('Escape closes the tooltip first, then the popover', async () => {
        render(
            <DialogTrigger trigger={<Button>Details</Button>}>
                <Dialog aria-label="Details">
                    <span>Quality <InfoTooltip label="About export quality" delay={0}>Detailed renders every frame.</InfoTooltip></span>
                </Dialog>
            </DialogTrigger>,
        );
        await userEvent.click(screen.getByRole('button', { name: 'Details' }));
        await userEvent.click(info());
        // The tooltip portals outside the modal popover's top layer, so role queries need hidden: true.
        expect(await screen.findByRole('tooltip', { hidden: true })).toBeTruthy();
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(screen.queryByRole('tooltip', { hidden: true })).toBeNull());
        expect(screen.getByRole('dialog', { name: 'Details' })).toBeTruthy();
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    });
});
