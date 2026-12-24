// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { Badge, Button, Icon, LiveMark, MediaCard, menuHorizontalIcon } from './index';

afterEach(cleanup);

function card(overrides = {}) {
    return (
        <MediaCard
            cover={<img alt="" src="cover.jpg" />}
            topBadges={<LiveMark />}
            badges={<Badge>0:42</Badge>}
            title="Morning take"
            date="Dec 23, 2026"
            meta="Detailed"
            overflow={<Button variant="ghost" size="sm" icon aria-label="More actions"><Icon icon={menuHorizontalIcon} /></Button>}
            {...overrides}
        />
    );
}

describe('MediaCard', () => {
    it('renders cover, overlay badges, and the title/date/meta anatomy', () => {
        render(card());
        expect(screen.getByText('Live')).toBeTruthy();
        expect(screen.getByText('0:42')).toBeTruthy();
        expect(screen.getByText('Morning take')).toBeTruthy();
        expect(screen.getByText('Dec 23, 2026')).toBeTruthy();
        expect(screen.getByText('Detailed')).toBeTruthy();
    });

    it('makes the whole cover one action named by the title', async () => {
        const onPress = vi.fn();
        render(card({ onPress }));
        await userEvent.click(screen.getByRole('button', { name: 'Morning take' }));
        expect(onPress).toHaveBeenCalledTimes(1);
    });

    it('keeps overflow outside the cover action, with no nested interactive elements', async () => {
        const onPress = vi.fn();
        const onOverflow = vi.fn();
        render(card({
            onPress,
            overflow: <Button variant="ghost" size="sm" icon aria-label="More actions" onPress={onOverflow}><Icon icon={menuHorizontalIcon} /></Button>,
        }));
        const action = screen.getByRole('button', { name: 'Morning take' });
        const overflow = screen.getByRole('button', { name: 'More actions' });
        expect(action.contains(overflow)).toBe(false);
        expect(action.querySelector('button, a, [tabindex]')).toBeNull();
        await userEvent.click(overflow);
        expect(onOverflow).toHaveBeenCalledTimes(1);
        expect(onPress).not.toHaveBeenCalled();
    });

    it('marks selection with the ring data attribute and aria-pressed on the action', () => {
        const { container, rerender } = render(card({ onPress: () => {}, isSelected: true }));
        expect(container.querySelector('.ui-media-card[data-selected]')).toBeTruthy();
        expect(screen.getByRole('button', { name: 'Morning take' }).getAttribute('aria-pressed')).toBe('true');
        rerender(card({ onPress: () => {}, isSelected: false }));
        expect(container.querySelector('.ui-media-card[data-selected]')).toBeNull();
        expect(screen.getByRole('button', { name: 'Morning take' }).getAttribute('aria-pressed')).toBe('false');
    });

    it('has no cover action without onPress, and respects isDisabled', async () => {
        const onPress = vi.fn();
        const { rerender } = render(card());
        expect(screen.queryByRole('button', { name: 'Morning take' })).toBeNull();
        rerender(card({ onPress, isDisabled: true }));
        await userEvent.click(screen.getByRole('button', { name: 'Morning take' }));
        expect(onPress).not.toHaveBeenCalled();
    });

    it('has no axe violations', async () => {
        const { container } = render(card({ onPress: () => {}, isSelected: false }));
        expect((await axe(container)).violations).toEqual([]);
    });
});
