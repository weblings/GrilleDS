// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { ActionList, ActionListItem, Button, StatusMessage } from './index';

afterEach(cleanup);

describe('ActionList', () => {
    it('renders named rows with and without an action', () => {
        render(
            <ActionList aria-label="Boards">
                <ActionListItem name="Board 1" detail="192.168.1.20" action={<Button>Add</Button>} />
                <ActionListItem name="Board 2" />
            </ActionList>,
        );
        const rows = within(screen.getByRole('list', { name: 'Boards' })).getAllByRole('listitem');
        expect(rows).toHaveLength(2);
        expect(within(rows[0]).getByRole('button', { name: 'Add' })).toBeTruthy();
        expect(within(rows[1]).queryByRole('button')).toBeNull();
        expect(rows[0].textContent).toContain('192.168.1.20');
    });

    it('shows a warning in place of the detail', () => {
        render(
            <ActionList aria-label="Boards">
                <ActionListItem name="Board 3" detail="hidden" warning="Not responding" />
            </ActionList>,
        );
        expect(screen.getByRole('status').textContent).toBe('Not responding');
        expect(screen.queryByText('hidden')).toBeNull();
    });

    it('reaches each row button with Tab and keeps rows unclickable', async () => {
        const onPress = vi.fn();
        render(
            <ActionList aria-label="Boards">
                <ActionListItem name="A" action={<Button onPress={onPress}>Add A</Button>} />
                <ActionListItem name="B" action={<Button>Add B</Button>} />
            </ActionList>,
        );
        await userEvent.tab();
        expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Add A' }));
        await userEvent.tab();
        expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Add B' }));
        await userEvent.click(screen.getByText('A'));
        expect(onPress).not.toHaveBeenCalled();
    });

    it('shows the empty slot instead of a list when there are no rows', () => {
        render(<ActionList aria-label="Webcams" empty={<StatusMessage>No webcams.</StatusMessage>} />);
        expect(screen.queryByRole('list')).toBeNull();
        expect(screen.getByRole('status').textContent).toBe('No webcams.');
    });

    it('has no axe violations', async () => {
        const { container } = render(
            <ActionList aria-label="Boards">
                <ActionListItem name="Board 1" detail="192.168.1.20" action={<Button aria-label="Add Board 1">Add</Button>} />
                <ActionListItem name="Board 3" warning="Not responding" />
            </ActionList>,
        );
        expect((await axe(container)).violations).toEqual([]);
    });
});
