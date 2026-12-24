// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { act, useState } from 'react';
import { axe } from 'vitest-axe';
import { Tabs, dotIcon } from './index';

afterEach(cleanup);

const tabs = [
    { id: 'a', label: 'First', content: <p>first body</p> },
    { id: 'b', label: 'Second', content: <p>second body</p>, isDisabled: true },
    { id: 'c', label: 'Third', content: <p>third body</p> },
];
const sel = (name: string) => screen.getByRole('tab', { name }).getAttribute('aria-selected');

describe('Tabs disabled tab', () => {
    it('marks the tab aria-disabled, keeps it in the tab role and has no axe violations', async () => {
        const { container } = render(<Tabs label="T" tabs={tabs} />);
        const t = screen.getByRole('tab', { name: 'Second' });
        expect(t.getAttribute('aria-disabled')).toBe('true');
        expect(t.hasAttribute('data-unavailable')).toBe(true);
        expect(t.hasAttribute('disabled')).toBe(false);
        expect(screen.getByRole('tab', { name: 'First' }).hasAttribute('aria-disabled')).toBe(false);
        expect((await axe(container)).violations).toEqual([]);
    });

    it('drops aria-disabled when the tab is enabled again', () => {
        const { rerender } = render(<Tabs label="T" tabs={tabs} />);
        rerender(<Tabs label="T" tabs={tabs.map((t) => ({ ...t, isDisabled: false }))} />);
        expect(screen.getByRole('tab', { name: 'Second' }).hasAttribute('aria-disabled')).toBe(false);
    });

    it.each([['uncontrolled', undefined], ['controlled', 'a']])('refuses a click, %s', async (_n, key) => {
        const onChange = vi.fn();
        render(<Tabs label="T" tabs={tabs} selectedKey={key} onSelectionChange={onChange} />);
        await userEvent.click(screen.getByRole('tab', { name: 'Second' }));
        expect(sel('Second')).toBe('false');
        expect(sel('First')).toBe('true');
        expect(onChange).not.toHaveBeenCalled();
    });

    it.each([['uncontrolled', undefined], ['controlled', 'a']])('focuses it by arrow but refuses Enter and Space, %s', async (_n, key) => {
        const onChange = vi.fn();
        render(<Tabs label="T" tabs={tabs} selectedKey={key} onSelectionChange={onChange} />);
        await userEvent.tab();
        await userEvent.keyboard('{ArrowRight}');
        expect(document.activeElement).toBe(screen.getByRole('tab', { name: 'Second' }));
        expect(sel('Second')).toBe('false');
        await userEvent.keyboard('{Enter}');
        await userEvent.keyboard(' ');
        expect(sel('Second')).toBe('false');
        expect(onChange).not.toHaveBeenCalled();
        await userEvent.keyboard('{ArrowRight}');
        if (!key) expect(sel('Third')).toBe('true');
        expect(onChange).toHaveBeenCalledWith('c');
    });

    it('still selects enabled tabs when uncontrolled and when controlled by state', async () => {
        function Host() {
            const [k, setK] = useState('a');
            return <Tabs label="T" tabs={tabs} selectedKey={k} onSelectionChange={setK} />;
        }
        render(<Host />);
        await userEvent.click(screen.getByRole('tab', { name: 'Third' }));
        expect(sel('Third')).toBe('true');
        cleanup();
        render(<Tabs label="T" tabs={tabs} />);
        await userEvent.click(screen.getByRole('tab', { name: 'Third' }));
        expect(sel('Third')).toBe('true');
    });

    it('starts on the first enabled tab when uncontrolled', () => {
        render(<Tabs label="T" tabs={tabs.map((t, i) => ({ ...t, isDisabled: i === 0 }))} />);
        expect(sel('Second')).toBe('true');
    });
});

describe('Tabs tooltip', () => {
    const tipTabs = [
        { id: 'a', label: 'First', content: <p>first body</p>, tooltip: 'About first' },
        { id: 'b', label: 'Second', content: <p>second body</p>, tooltip: 'Stop recording to use this', isDisabled: true },
        { id: 'c', label: 'Third', content: <p>third body</p> },
    ];
    const tab = (n: string) => screen.getByRole('tab', { name: n });
    // Touch is emulated with pointer events, since user-event has no touch pointer.
    const tap = (el: Element) => {
        const init = { pointerType: 'touch', pointerId: 7, button: 0, isPrimary: true, width: 1, height: 1 };
        fireEvent.pointerDown(el, init);
        fireEvent.pointerUp(el, init);
        fireEvent.click(el, { detail: 1 });
    };

    it('shows on keyboard focus of any tab, including the disabled one, and describes it', async () => {
        render(<Tabs label="T" tabs={tipTabs} />);
        await userEvent.tab();
        const tip = await screen.findByRole('tooltip');
        expect(tip.textContent).toBe('About first');
        expect(tab('First').getAttribute('aria-describedby')).toBe(tip.firstElementChild!.id);
        await userEvent.keyboard('{ArrowRight}');
        await waitFor(() => expect(screen.getByRole('tooltip').textContent).toBe('Stop recording to use this'));
        expect(document.activeElement).toBe(tab('Second'));
        const d = tab('Second').getAttribute('aria-describedby')!;
        expect(document.getElementById(d)!.textContent).toBe('Stop recording to use this');
        await userEvent.keyboard('{ArrowRight}');
        await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull());
        expect(tab('Third').hasAttribute('aria-describedby')).toBe(false);
    });

    it('closes on Esc while focused', async () => {
        render(<Tabs label="T" tabs={tipTabs} />);
        await userEvent.tab();
        await screen.findByRole('tooltip');
        await userEvent.keyboard('{Escape}');
        await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull());
    });

    it('shows on hover of a disabled tab after the delay and hides on leave', async () => {
        render(<Tabs label="T" tabs={tipTabs} />);
        await userEvent.hover(tab('Second'));
        expect(screen.queryByRole('tooltip')).toBeNull();
        expect((await screen.findByRole('tooltip')).textContent).toBe('Stop recording to use this');
        await userEvent.unhover(tab('Second'));
        await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull());
    });

    it('does not render a tooltip for a tab without content', async () => {
        render(<Tabs label="T" tabs={tipTabs} />);
        await userEvent.hover(tab('Third'));
        await new Promise((r) => setTimeout(r, 600));
        expect(screen.queryByRole('tooltip')).toBeNull();
    });

    it('opens on a touch tap of the selected tab and closes on a second tap', async () => {
        render(<Tabs label="T" tabs={tipTabs} />);
        tap(tab('First'));
        expect((await screen.findByRole('tooltip')).textContent).toBe('About first');
        tap(tab('First'));
        await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull());
    });

    it('opens on a touch tap of a disabled tab without selecting it', async () => {
        const onChange = vi.fn();
        render(<Tabs label="T" tabs={tipTabs} onSelectionChange={onChange} />);
        tap(tab('Second'));
        expect((await screen.findByRole('tooltip')).textContent).toBe('Stop recording to use this');
        expect(sel('Second')).toBe('false');
        expect(onChange).not.toHaveBeenCalled();
    });

    it('does not open on a touch tap of an enabled unselected tab, which just selects', async () => {
        const tabs2 = tipTabs.map((t) => (t.id === 'c' ? { ...t, tooltip: 'About third' } : t));
        render(<Tabs label="T" tabs={tabs2} />);
        tap(tab('Third'));
        await new Promise((r) => setTimeout(r, 100));
        expect(sel('Third')).toBe('true');
        expect(screen.queryByRole('tooltip')).toBeNull();
    });

    it('closes a tapped tooltip when focus leaves', async () => {
        render(<Tabs label="T" tabs={tipTabs} />);
        tap(tab('Second'));
        await screen.findByRole('tooltip');
        act(() => (tab('Second') as HTMLElement).focus());
        act(() => (tab('Second') as HTMLElement).blur());
        await waitFor(() => expect(screen.queryByRole('tooltip')).toBeNull());
    });
});

describe('Tabs joined variant', () => {
    it('marks the root when the tabs fill the width', () => {
        const { container } = render(<Tabs label="T" variant="joined" fillWidth tabs={[{ id: 'a', label: 'A', content: null }]} />);
        expect(container.querySelector('.ui-tabs')?.hasAttribute('data-fill-width')).toBe(true);
    });

    const two = [{ id: 'a', label: 'One', content: <p>one</p> }, { id: 'b', label: 'Two', content: <p>two</p> }];

    it('sets data-variant and wraps the tab list and actions in a strip', () => {
        const { container } = render(<Tabs label="T" variant="joined" tabs={two} actions={<button>Go</button>} />);
        expect(container.querySelector('.ui-tabs')?.getAttribute('data-variant')).toBe('joined');
        const strip = container.querySelector('.ui-tab-strip')!;
        expect(strip.querySelector('[role="tablist"]')).not.toBeNull();
        expect(strip.querySelector('.ui-tab-actions')?.textContent).toBe('Go');
    });

    it('keeps the actions outside the tablist, and focusable', async () => {
        render(<Tabs label="T" variant="joined" tabs={two} actions={<button>Go</button>} />);
        expect(screen.getByRole('tablist').contains(screen.getByRole('button', { name: 'Go' }))).toBe(false);
        await userEvent.tab();
        await userEvent.tab();
        expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Go' }));
    });

    it('renders no strip wrapper for other variants and no actions box when none are given', () => {
        const { container, rerender } = render(<Tabs label="T" tabs={two} actions={<button>Go</button>} />);
        expect(container.querySelector('.ui-tab-strip')).toBeNull();
        rerender(<Tabs label="T" variant="joined" tabs={two} />);
        expect(container.querySelector('.ui-tab-actions')).toBeNull();
    });

    it('keeps disabled tabs unavailable and has no axe violations', async () => {
        const { container } = render(<Tabs label="T" variant="joined" tabs={tabs} actions={<button>Go</button>} />);
        expect(screen.getByRole('tab', { name: 'Second' }).hasAttribute('data-unavailable')).toBe(true);
        expect((await axe(container)).violations).toEqual([]);
    });
});

describe('Tabs status', () => {
    const withStatus = [
        { id: 'a', label: 'Capture', status: { icon: dotIcon, tone: 'error' as const, label: 'Live' }, content: <p>a</p> },
        { id: 'b', label: 'Library', content: <p>b</p> },
    ];

    it('draws a mark before the label only on the tab that has a status, with its tone', () => {
        const { container } = render(<Tabs label="T" variant="joined" tabs={withStatus} />);
        const marks = container.querySelectorAll('.ui-tab-status');
        expect(marks).toHaveLength(1);
        expect(marks[0].getAttribute('data-tone')).toBe('error');
        const tab = screen.getByRole('tab', { name: /Capture/ });
        expect(tab.contains(marks[0])).toBe(true);
        expect(tab.firstElementChild).toBe(marks[0]);
    });

    it('names the tab with the status label and passes axe', async () => {
        const { container } = render(<Tabs label="T" tabs={withStatus} />);
        expect(screen.getByRole('tab', { name: 'Capture, Live' })).toBeTruthy();
        expect(screen.getByRole('tab', { name: 'Library' })).toBeTruthy();
        expect((await axe(container)).violations).toEqual([]);
    });
});

describe('Tabs live dot and badge', () => {
    const withMarks = [
        { id: 'a', label: 'Capture', live: true, content: <p>a</p> },
        { id: 'b', label: 'Library', badge: { count: 12, label: '12 exports' }, content: <p>b</p> },
        { id: 'c', label: 'Activity', badge: { dot: true, label: 'Unread' } as const, content: <p>c</p> },
        { id: 'd', label: 'Settings', badge: { count: 0 }, content: <p>d</p> },
    ];

    it('draws a leading live dot and names the tab with it', () => {
        const { container } = render(<Tabs label="T" tabs={withMarks} />);
        const tab = screen.getByRole('tab', { name: 'Capture, Live' });
        expect(tab.firstElementChild?.className).toBe('ui-tab-live');
        expect(container.querySelectorAll('.ui-tab-live')).toHaveLength(1);
    });

    it('draws count and dot badges after the label and names the tab with them', async () => {
        const { container } = render(<Tabs label="T" variant="joined" tabs={withMarks} />);
        const library = screen.getByRole('tab', { name: 'Library, 12 exports' });
        expect(library.querySelector('.ui-badge.ui-tab-badge')!.textContent).toContain('12');
        const activity = screen.getByRole('tab', { name: 'Activity, Unread' });
        expect(activity.querySelector('.ui-badge[data-dot]')).not.toBeNull();
        // A zero count is no badge, and the tab keeps its plain name.
        expect(screen.getByRole('tab', { name: 'Settings' }).querySelector('.ui-badge')).toBeNull();
        expect(container.querySelectorAll('.ui-badge')).toHaveLength(2);
        expect((await axe(container)).violations).toEqual([]);
    });

    it('lets a status mark win over the live dot', () => {
        const tabs = [{ id: 'a', label: 'Capture', live: true, status: { icon: dotIcon, tone: 'warning' as const, label: 'Needs attention' }, content: <p>a</p> }];
        const { container } = render(<Tabs label="T" tabs={tabs} />);
        expect(screen.getByRole('tab', { name: 'Capture, Needs attention' })).toBeTruthy();
        expect(container.querySelector('.ui-tab-live')).toBeNull();
        expect(container.querySelector('.ui-tab-status')).not.toBeNull();
    });
});
