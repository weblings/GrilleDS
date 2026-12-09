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
