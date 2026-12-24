// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button, Tooltip, TooltipTrigger } from './index';

afterEach(cleanup);

describe('Button isSoftDisabled', () => {
    it('is aria-disabled but not disabled, focusable, and fires onPress on click and keys', async () => {
        const onPress = vi.fn();
        render(<Button isSoftDisabled onPress={onPress}>Go</Button>);
        const b = screen.getByRole('button', { name: 'Go' });
        expect(b.getAttribute('aria-disabled')).toBe('true');
        expect(b.hasAttribute('data-soft-disabled')).toBe(true);
        expect(b.hasAttribute('disabled')).toBe(false);
        await userEvent.tab();
        expect(document.activeElement).toBe(b);
        await userEvent.click(b);
        expect(onPress).toHaveBeenCalledTimes(1);
        await userEvent.keyboard('{Enter}');
        expect(onPress).toHaveBeenCalledTimes(2);
        await userEvent.keyboard(' ');
        expect(onPress).toHaveBeenCalledTimes(3);
    });

    it('lets isDisabled win', async () => {
        const onPress = vi.fn();
        render(<Button isDisabled isSoftDisabled onPress={onPress}>Go</Button>);
        const b = screen.getByRole('button', { name: 'Go' });
        expect(b.hasAttribute('disabled')).toBe(true);
        expect(b.hasAttribute('data-soft-disabled')).toBe(false);
        await userEvent.click(b);
        expect(onPress).not.toHaveBeenCalled();
    });

    it('opens a Tooltip on hover and on keyboard focus', async () => {
        const tip = (
            <TooltipTrigger delay={0} closeDelay={0}>
                <Button isSoftDisabled>Go live</Button>
                <Tooltip>Needs tools</Tooltip>
            </TooltipTrigger>
        );
        const { unmount } = render(tip);
        await userEvent.hover(screen.getByRole('button', { name: 'Go live' }));
        expect((await screen.findByRole('tooltip')).textContent).toBe('Needs tools');
        unmount();
        render(tip);
        await userEvent.tab();
        expect(await screen.findByRole('tooltip')).toBeTruthy();
    });
});

describe('Button tone', () => {
    it('renders data-tone="warning" and none by default', () => {
        render(<><Button tone="warning">Calibrate</Button><Button>Plain</Button></>);
        expect(screen.getByRole('button', { name: 'Calibrate' }).getAttribute('data-tone')).toBe('warning');
        expect(screen.getByRole('button', { name: 'Plain' }).hasAttribute('data-tone')).toBe(false);
    });
});

describe('Button pill and toggle', () => {
    it('renders shape and the lg/xl sizes as data attributes, default shape omitted', () => {
        render(<>
            <Button shape="pill" size="lg">Play</Button>
            <Button shape="pill" size="xl" icon aria-label="Loop">+</Button>
            <Button>Plain</Button>
        </>);
        const play = screen.getByRole('button', { name: 'Play' });
        expect(play.getAttribute('data-shape')).toBe('pill');
        expect(play.getAttribute('data-size')).toBe('lg');
        expect(screen.getByRole('button', { name: 'Loop' }).getAttribute('data-size')).toBe('xl');
        expect(screen.getByRole('button', { name: 'Plain' }).hasAttribute('data-shape')).toBe(false);
    });

    it('flips aria-pressed and reports onPressedChange when uncontrolled', async () => {
        const onPressedChange = vi.fn();
        render(<Button shape="pill" size="lg" icon aria-label="Loop" defaultPressed onPressedChange={onPressedChange}>+</Button>);
        const loop = screen.getByRole('button', { name: 'Loop' });
        expect(loop.getAttribute('aria-pressed')).toBe('true');
        await userEvent.click(loop);
        expect(loop.getAttribute('aria-pressed')).toBe('false');
        expect(onPressedChange).toHaveBeenCalledWith(false);
        await userEvent.keyboard(' ');
        expect(loop.getAttribute('aria-pressed')).toBe('true');
        expect(onPressedChange).toHaveBeenLastCalledWith(true);
    });

    it('stays at the controlled isPressed value', async () => {
        const onPressedChange = vi.fn();
        render(<Button isPressed onPressedChange={onPressedChange}>Loop</Button>);
        const loop = screen.getByRole('button', { name: 'Loop' });
        await userEvent.click(loop);
        expect(onPressedChange).toHaveBeenCalledWith(false);
        expect(loop.getAttribute('aria-pressed')).toBe('true');
    });

    it('passes a plain aria-pressed through for styling without toggle behaviour', async () => {
        const onPress = vi.fn();
        render(<Button aria-pressed="true" onPress={onPress}>Loop</Button>);
        const loop = screen.getByRole('button', { name: 'Loop' });
        expect(loop.getAttribute('aria-pressed')).toBe('true');
        await userEvent.click(loop);
        expect(onPress).toHaveBeenCalledTimes(1);
        expect(loop.getAttribute('aria-pressed')).toBe('true');
    });

    it('does not toggle while disabled', async () => {
        const onPressedChange = vi.fn();
        render(<Button isDisabled defaultPressed={false} onPressedChange={onPressedChange}>Loop</Button>);
        await userEvent.click(screen.getByRole('button', { name: 'Loop' }));
        expect(onPressedChange).not.toHaveBeenCalled();
    });
});

describe('Button badge', () => {
    it('overlays a count pill and joins its label to the accessible name', () => {
        const { container } = render(<Button badge={{ count: 3, label: '3 unread' }}>Activity</Button>);
        const b = screen.getByRole('button', { name: 'Activity, 3 unread' });
        expect(b.hasAttribute('data-badge')).toBe(true);
        const badge = container.querySelector('.ui-badge.ui-button-badge')!;
        expect(badge.textContent).toContain('3');
        expect(badge.getAttribute('data-tone')).toBe('error');
    });

    it('appends the badge words after an aria-label on an icon button', () => {
        render(<Button icon aria-label="More" badge={{ dot: true, label: 'Unread' }}>+</Button>);
        const b = screen.getByRole('button', { name: 'More, Unread' });
        expect(b.querySelector('.ui-badge[data-dot]')).not.toBeNull();
    });

    it('caps the count, tones the badge, and draws nothing for zero', () => {
        const { container, rerender } = render(<Button badge={{ count: 128, tone: 'warning' }}>Exports</Button>);
        expect(container.querySelector('.ui-badge')!.textContent).toBe('99+');
        expect(container.querySelector('.ui-badge')!.getAttribute('data-tone')).toBe('warning');
        rerender(<Button badge={{ count: 0 }}>Exports</Button>);
        expect(container.querySelector('.ui-badge')).toBeNull();
        expect(screen.getByRole('button', { name: 'Exports' }).hasAttribute('data-badge')).toBe(false);
    });

    it('keeps render-prop children working with a badge', () => {
        render(<Button badge={{ count: 2 }}>{({ isPressed }) => (isPressed ? 'Pressed' : 'Press')}</Button>);
        expect(screen.getByRole('button', { name: /Press/ }).querySelector('.ui-badge')!.textContent).toBe('2');
    });
});
