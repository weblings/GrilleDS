// @vitest-environment jsdom
import { act } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Button, Toast } from './index';

afterEach(() => {
    cleanup();
    vi.useRealTimers();
});

describe('Toast', () => {
    it('announces a success as a status', () => {
        render(<Toast>Saved.</Toast>);
        expect(screen.getByRole('status').textContent).toBe('Saved.');
    });

    it('announces a warning as an alert with its actions', () => {
        render(<Toast actions={<Button>Retry</Button>}>Not calibrated.</Toast>);
        expect(screen.getByRole('alert').textContent).toContain('Not calibrated.');
        expect(screen.getByRole('button', { name: 'Retry' })).toBeTruthy();
    });

    it('hides a success after autoHideMs and calls onHide', () => {
        vi.useFakeTimers();
        const onHide = vi.fn();
        render(<Toast autoHideMs={3000} onHide={onHide}>Saved.</Toast>);
        act(() => { vi.advanceTimersByTime(2999); });
        expect(screen.getByRole('status')).toBeTruthy();
        expect(onHide).not.toHaveBeenCalled();
        act(() => { vi.advanceTimersByTime(1); });
        expect(screen.queryByRole('status')).toBeNull();
        expect(onHide).toHaveBeenCalledTimes(1);
    });

    it('keeps a warning past autoHideMs', () => {
        vi.useFakeTimers();
        render(<Toast autoHideMs={1000} actions={<Button>Retry</Button>}>Not calibrated.</Toast>);
        act(() => { vi.advanceTimersByTime(5000); });
        expect(screen.getByRole('alert')).toBeTruthy();
    });

    it('keeps a success without autoHideMs', () => {
        vi.useFakeTimers();
        render(<Toast>Saved.</Toast>);
        act(() => { vi.advanceTimersByTime(60000); });
        expect(screen.getByRole('status')).toBeTruthy();
    });

    it('has no axe violations', async () => {
        const { container } = render(<><Toast>Saved.</Toast><Toast actions={<Button>Retry</Button>}>Not calibrated.</Toast></>);
        expect((await axe(container)).violations).toEqual([]);
    });
    it('renders a neutral pill symbol-free, with its action inline', () => {
        const { container } = render(<Toast tone="neutral" actions={<Button size="sm" variant="primary">View</Button>}>Detailed export done.</Toast>);
        const toast = screen.getByRole('status');
        expect(toast.getAttribute('data-tone')).toBe('neutral');
        expect(toast.hasAttribute('data-pill')).toBe(true);
        expect(toast.querySelector('svg')).toBeNull();
        expect(screen.getByRole('button', { name: 'View' })).toBeTruthy();
        expect(container.querySelector('.ui-toast-line')?.textContent).toBe('Detailed export done.');
    });

    it('hides a completion pill by itself after the default policy time', () => {
        vi.useFakeTimers();
        const onHide = vi.fn();
        render(<Toast tone="success" onHide={onHide} actions={<Button size="sm" variant="primary">View</Button>}>Live recording saved.</Toast>);
        act(() => { vi.advanceTimersByTime(5999); });
        expect(screen.getByRole('status')).toBeTruthy();
        act(() => { vi.advanceTimersByTime(1); });
        expect(screen.queryByRole('status')).toBeNull();
        expect(onHide).toHaveBeenCalledTimes(1);
    });

    it('keeps an opt-in pill until the app removes it', () => {
        vi.useFakeTimers();
        render(
            <Toast tone="neutral" autoHidePolicy="opt-in" actions={<><Button size="sm">Not now</Button><Button size="sm" variant="primary">Turn on</Button></>}>
                Render previews when idle?
            </Toast>,
        );
        act(() => { vi.advanceTimersByTime(60000); });
        expect(screen.getByRole('status')).toBeTruthy();
        expect(screen.getByRole('button', { name: 'Not now' })).toBeTruthy();
        expect(screen.getByRole('button', { name: 'Turn on' })).toBeTruthy();
    });

    it('lets autoHideMs override the policy, and false keep a completion pill', () => {
        vi.useFakeTimers();
        render(<Toast tone="neutral" autoHidePolicy="opt-in" autoHideMs={1000}>Render previews when idle?</Toast>);
        act(() => { vi.advanceTimersByTime(1000); });
        expect(screen.queryByRole('status')).toBeNull();
        cleanup();
        render(<Toast tone="neutral" autoHideMs={false}>Rendering queued.</Toast>);
        act(() => { vi.advanceTimersByTime(60000); });
        expect(screen.getByRole('status')).toBeTruthy();
    });

    it('pauses auto-hide while the pill is hovered or focused', () => {
        vi.useFakeTimers();
        render(<Toast tone="neutral" autoHideMs={3000} actions={<Button size="sm" variant="primary">View</Button>}>Detailed export done.</Toast>);
        fireEvent.mouseEnter(screen.getByRole('status'));
        act(() => { vi.advanceTimersByTime(10000); });
        expect(screen.getByRole('status')).toBeTruthy();
        fireEvent.mouseLeave(screen.getByRole('status'));
        act(() => { vi.advanceTimersByTime(3000); });
        expect(screen.queryByRole('status')).toBeNull();
    });

    it('keeps an explicit warning an alert that never hides, actions or not', () => {
        vi.useFakeTimers();
        render(<Toast tone="warning" autoHideMs={1000}>Rendering failed. Try again.</Toast>);
        act(() => { vi.advanceTimersByTime(5000); });
        expect(screen.getByRole('alert')).toBeTruthy();
        expect(screen.getByRole('alert').querySelector('svg')).toBeTruthy();
    });

    it('has no axe violations as a pill', async () => {
        const { container } = render(
            <Toast tone="neutral" autoHidePolicy="opt-in" actions={<><Button size="sm">Not now</Button><Button size="sm" variant="primary">Turn on</Button></>}>
                Render previews when idle?
            </Toast>,
        );
        expect((await axe(container)).violations).toEqual([]);
    });
});
