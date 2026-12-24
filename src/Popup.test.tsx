// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useRef, useState } from 'react';
import { axe } from 'vitest-axe';
import { Button, Dialog, DialogTrigger, Icon, Menu, MenuItem, MenuSeparator, MenuTrigger, Popover, downloadIcon, refreshIcon, xMarkIcon } from './index';

afterEach(cleanup);

// The supported nesting: a job menu (MenuTrigger + Menu) inside a popover that holds the job's details.
// Picking an action closes only the inner menu; the outer popover stays until Escape or an outside press.
function JobDetails({ onAction }: { onAction: (id: string) => void }) {
    const [status, setStatus] = useState('Queued');
    return (
        <Dialog aria-label="Export job">
            <p>Status: {status}</p>
            <MenuTrigger trigger={<Button>Job actions</Button>}>
                <Menu aria-label="Job actions" onAction={(id) => { setStatus(id); onAction(id); }}>
                    <MenuItem id="retry" icon={refreshIcon}>Retry</MenuItem>
                    <MenuItem id="download" icon={downloadIcon}>Download</MenuItem>
                    <MenuSeparator />
                    <MenuItem id="delete" icon={xMarkIcon} tone="danger">Delete job</MenuItem>
                </Menu>
            </MenuTrigger>
        </Dialog>
    );
}

describe('Menu nested in a Popover', () => {
    it('opens, selects and closes only the inner menu, in a controlled Popover', async () => {
        const onAction = vi.fn();
        function Host() {
            const [open, setOpen] = useState(false);
            const ref = useRef<HTMLButtonElement>(null);
            return (
                <>
                    <Button ref={ref} aria-expanded={open} onPress={() => setOpen((o) => !o)}>Export job</Button>
                    <Popover isOpen={open} onOpenChange={setOpen} triggerRef={ref}>
                        <JobDetails onAction={onAction} />
                    </Popover>
                </>
            );
        }
        render(<Host />);
        await userEvent.click(screen.getByRole('button', { name: 'Export job' }));
        expect(screen.getByRole('dialog', { name: 'Export job' })).toBeTruthy();
        await userEvent.click(screen.getByRole('button', { name: 'Job actions' }));
        expect(screen.getByRole('menu', { name: 'Job actions' })).toBeTruthy();
        await userEvent.click(screen.getByRole('menuitem', { name: 'Retry' }));
        expect(onAction).toHaveBeenCalledWith('retry');
        await waitFor(() => expect(screen.queryByRole('menu')).toBeNull());
        // The outer popover is still open and shows the result.
        expect(screen.getByRole('dialog', { name: 'Export job' })).toBeTruthy();
        expect(screen.getByText('Status: retry')).toBeTruthy();
    });

    it('Escape closes the inner menu first, then the outer popover, in a DialogTrigger', async () => {
        const onAction = vi.fn();
        render(
            <DialogTrigger trigger={<Button>Export job</Button>}>
                <JobDetails onAction={onAction} />
            </DialogTrigger>,
        );
        const outer = screen.getByRole('button', { name: 'Export job' });
        await userEvent.click(outer);
        const inner = screen.getByRole('button', { name: 'Job actions' });
        await userEvent.click(inner);
        expect(screen.getByRole('menu')).toBeTruthy();
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(screen.queryByRole('menu')).toBeNull());
        expect(screen.getByRole('dialog', { name: 'Export job' })).toBeTruthy();
        await waitFor(() => expect(document.activeElement).toBe(inner));
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
        await waitFor(() => expect(document.activeElement).toBe(outer));
        expect(onAction).not.toHaveBeenCalled();
    });

    it('selects by keyboard from the nested menu without closing the popover', async () => {
        const onAction = vi.fn();
        render(
            <DialogTrigger trigger={<Button>Export job</Button>}>
                <JobDetails onAction={onAction} />
            </DialogTrigger>,
        );
        await userEvent.click(screen.getByRole('button', { name: 'Export job' }));
        screen.getByRole('button', { name: 'Job actions' }).focus();
        await userEvent.keyboard('{ArrowDown}');
        await waitFor(() => expect(document.activeElement).toBe(screen.getByRole('menuitem', { name: 'Retry' })));
        await userEvent.keyboard('{ArrowDown}{ArrowDown}{Enter}');
        expect(onAction).toHaveBeenCalledWith('delete');
        await waitFor(() => expect(screen.queryByRole('menu')).toBeNull());
        expect(screen.getByRole('dialog', { name: 'Export job' })).toBeTruthy();
    });
});

describe('MenuItem icon and danger slots', () => {
    it('draws the icon in its slot and marks the danger row, keeping plain rows unchanged', async () => {
        const { container } = render(
            <Menu aria-label="Job actions" autoFocus={false}>
                <MenuItem id="retry" icon={refreshIcon}>Retry</MenuItem>
                <MenuItem id="plain">Plain</MenuItem>
                <MenuItem id="delete" icon={xMarkIcon} tone="danger">Delete job</MenuItem>
                <MenuItem id="gone" icon={downloadIcon} tone="danger" isDisabled>Download</MenuItem>
            </Menu>,
        );
        const retry = screen.getByRole('menuitem', { name: 'Retry' });
        expect(retry.querySelector('.ui-menu-item-icon svg.ui-icon')).not.toBeNull();
        expect(retry.hasAttribute('data-tone')).toBe(false);
        expect(screen.getByRole('menuitem', { name: 'Plain' }).querySelector('.ui-menu-item-icon')).toBeNull();
        const del = screen.getByRole('menuitem', { name: 'Delete job' });
        expect(del.getAttribute('data-tone')).toBe('danger');
        expect(del.querySelector('.ui-menu-item-icon svg')).not.toBeNull();
        expect(screen.getByRole('menuitem', { name: 'Download' }).getAttribute('aria-disabled')).toBe('true');
        expect((await axe(container)).violations).toEqual([]);
    });

    it('keeps the icon slot beside the check slot in a selectable menu', () => {
        render(
            <Menu aria-label="Mode" autoFocus={false} selectionMode="single" selectedKey="once">
                <MenuItem id="once" icon={refreshIcon}>Once</MenuItem>
                <MenuItem id="live" icon={downloadIcon}>Live</MenuItem>
            </Menu>,
        );
        const once = screen.getByRole('menuitemradio', { name: 'Once' });
        expect(once.querySelector('.ui-menu-check svg')).not.toBeNull();
        expect(once.querySelector('.ui-menu-item-icon svg')).not.toBeNull();
    });

    it('renders an Icon beside a label the old way too (children are untouched)', () => {
        render(
            <Menu aria-label="Plain" autoFocus={false}>
                <MenuItem id="a"><Icon icon={refreshIcon} size="sm" /> Refresh</MenuItem>
            </Menu>,
        );
        expect(screen.getByRole('menuitem', { name: /Refresh/ })).toBeTruthy();
    });
});
