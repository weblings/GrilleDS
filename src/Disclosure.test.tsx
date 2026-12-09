// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button, Disclosure } from './index';

afterEach(cleanup);

describe.each(['link', 'accordion'] as const)('Disclosure titleAccessory (%s)', variant => {
    function setup() {
        render(
            <Disclosure variant={variant} title="Live" titleAccessory={<Button variant="ghost" size="sm" icon aria-label="More info">i</Button>}>
                <p>Panel</p>
            </Disclosure>,
        );
        return { trigger: screen.getByRole('button', { name: 'Live' }), info: screen.getByRole('button', { name: 'More info' }) };
    }

    it('pressing the accessory does not toggle the panel', async () => {
        const user = userEvent.setup();
        const { trigger, info } = setup();
        await user.click(info);
        expect(trigger.getAttribute('aria-expanded')).toBe('false');
        info.focus();
        await user.keyboard('{Enter}');
        expect(trigger.getAttribute('aria-expanded')).toBe('false');
    });

    it('is a sibling of the trigger and the next Tab stop', async () => {
        const user = userEvent.setup();
        const { trigger, info } = setup();
        expect(trigger.contains(info)).toBe(false);
        expect(screen.getByRole('heading', { name: 'Live' }).contains(trigger)).toBe(true);
        await user.tab();
        expect(document.activeElement).toBe(trigger);
        await user.tab();
        expect(document.activeElement).toBe(info);
    });
});
