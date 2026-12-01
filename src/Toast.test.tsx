// @vitest-environment jsdom
import { act } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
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
});
