// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { axe } from 'vitest-axe';
import { Button, Icon, SegmentedControl, circledInfoIcon } from './index';

afterEach(cleanup);

const items = [
    { id: 'a', label: 'Capture' },
    { id: 'b', label: 'Corners', isDisabled: true },
    { id: 'c', label: 'Review' },
];

function Harness({ onChange = () => {} }: { onChange?: (id: string) => void }) {
    const [key, setKey] = useState('a');
    return <SegmentedControl label="Step" items={items} selectedKey={key} onChange={(id) => { setKey(id); onChange(id); }} />;
}

describe('SegmentedControl', () => {
    it('names the group and marks the selected item', () => {
        render(<Harness />);
        expect(screen.getByRole('radiogroup', { name: 'Step' })).toBeTruthy();
        expect(screen.getByRole('radio', { name: 'Capture' }).getAttribute('aria-checked')).toBe('true');
        expect(screen.getByRole('radio', { name: 'Review' }).getAttribute('aria-checked')).toBe('false');
    });

    it('fires onChange with the id on click', async () => {
        const onChange = vi.fn();
        render(<Harness onChange={onChange} />);
        await userEvent.click(screen.getByRole('radio', { name: 'Review' }));
        expect(onChange).toHaveBeenCalledWith('c');
        expect(screen.getByRole('radio', { name: 'Review' }).getAttribute('aria-checked')).toBe('true');
    });

    it('does not select a disabled item', async () => {
        const onChange = vi.fn();
        render(<Harness onChange={onChange} />);
        await userEvent.click(screen.getByRole('radio', { name: 'Corners' }));
        expect(onChange).not.toHaveBeenCalled();
        expect(screen.getByRole('radio', { name: 'Capture' }).getAttribute('aria-checked')).toBe('true');
    });

    it('keeps the selection when the selected item is pressed again', async () => {
        const onChange = vi.fn();
        render(<Harness onChange={onChange} />);
        await userEvent.click(screen.getByRole('radio', { name: 'Capture' }));
        expect(onChange).not.toHaveBeenCalled();
        expect(screen.getByRole('radio', { name: 'Capture' }).getAttribute('aria-checked')).toBe('true');
    });

    it('moves focus with arrow keys, skips the disabled item, and selects with Space', async () => {
        const onChange = vi.fn();
        render(<Harness onChange={onChange} />);
        await userEvent.tab();
        expect(document.activeElement).toBe(screen.getByRole('radio', { name: 'Capture' }));
        await userEvent.keyboard('{ArrowRight}');
        expect(document.activeElement).toBe(screen.getByRole('radio', { name: 'Review' }));
        expect(onChange).not.toHaveBeenCalled();
        await userEvent.keyboard(' ');
        expect(onChange).toHaveBeenCalledWith('c');
    });

    it('has no axe violations', async () => {
        const { container } = render(<Harness />);
        expect((await axe(container)).violations).toEqual([]);
    });
});

describe('SegmentedControl disabled reason and accessory', () => {
    const reasoned = [
        { id: 'one', label: 'One camera' },
        { id: 'two', label: 'Two cameras', disabledReason: 'Needs a second camera connected' },
        { id: 'three', label: 'Three cameras' },
    ];

    function ReasonHarness({ onChange = () => {} }: { onChange?: (id: string) => void }) {
        const [key, setKey] = useState('one');
        return <SegmentedControl label="Cameras" items={reasoned} selectedKey={key} onChange={(id) => { setKey(id); onChange(id); }} />;
    }

    it('a reasoned item is aria-disabled with the reason as its description', () => {
        const { container } = render(<ReasonHarness />);
        const item = screen.getByRole('radio', { name: 'Two cameras' });
        expect(item.getAttribute('aria-disabled')).toBe('true');
        expect(item.hasAttribute('data-soft-disabled')).toBe(true);
        const describedBy = item.getAttribute('aria-describedby');
        expect(describedBy).toBeTruthy();
        expect(container.querySelector(`[id="${describedBy}"]`)?.textContent).toBe('Needs a second camera connected');
    });

    it('hovering a reasoned item shows the reason as a tooltip', async () => {
        render(<ReasonHarness />);
        await userEvent.hover(screen.getByRole('radio', { name: 'Two cameras' }));
        expect(await screen.findByRole('tooltip', {}, { timeout: 2000 })).toBeTruthy();
        expect(screen.getByRole('tooltip').textContent).toBe('Needs a second camera connected');
        await userEvent.unhover(screen.getByRole('radio', { name: 'Two cameras' }));
    });

    it('pressing a reasoned item changes nothing, by click or keyboard', async () => {
        const onChange = vi.fn();
        render(<ReasonHarness onChange={onChange} />);
        await userEvent.click(screen.getByRole('radio', { name: 'Two cameras' }));
        expect(onChange).not.toHaveBeenCalled();
        expect(screen.getByRole('radio', { name: 'One camera' }).getAttribute('aria-checked')).toBe('true');
        // It stays in the arrow-key order so the reason is reachable, but Space cannot select it.
        screen.getByRole('radio', { name: 'One camera' }).focus();
        await userEvent.keyboard('{ArrowRight}');
        expect(document.activeElement).toBe(screen.getByRole('radio', { name: 'Two cameras' }));
        await userEvent.keyboard(' ');
        expect(onChange).not.toHaveBeenCalled();
        await userEvent.keyboard('{ArrowRight} ');
        expect(onChange).toHaveBeenCalledWith('three');
    });

    it('renders the accessory beside the group, outside the radiogroup', () => {
        const { container } = render(
            <SegmentedControl label="Quality" items={items} selectedKey="a" onChange={() => {}}
                accessory={<Button icon size="sm" variant="ghost" aria-label="About quality"><Icon icon={circledInfoIcon} /></Button>} />,
        );
        const wrap = container.querySelector('.ui-segmented-wrap')!;
        expect(wrap).not.toBeNull();
        expect(screen.getByRole('radiogroup', { name: 'Quality' }).contains(screen.getByRole('button', { name: 'About quality' }))).toBe(false);
        expect(wrap.contains(screen.getByRole('button', { name: 'About quality' }))).toBe(true);
    });

    it('without accessory or reasons there is no wrapper', () => {
        const { container } = render(<Harness />);
        expect(container.querySelector('.ui-segmented-wrap')).toBeNull();
    });

    it('has no axe violations with a reason and accessory', async () => {
        const { container } = render(
            <SegmentedControl label="Cameras" items={reasoned} selectedKey="one" onChange={() => {}}
                accessory={<Button icon size="sm" variant="ghost" aria-label="About cameras"><Icon icon={circledInfoIcon} /></Button>} />,
        );
        expect((await axe(container)).violations).toEqual([]);
    });
});
