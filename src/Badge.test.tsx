// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { Badge, KindTag, LiveMark, StatePill, UnseenDot } from './index';

afterEach(cleanup);

describe('Badge', () => {
    it('renders scrim by default and the outline and live variants', () => {
        render(<><Badge>0:42</Badge><Badge variant="outline">Outline</Badge><Badge variant="live">Live</Badge></>);
        expect(screen.getByText('0:42').getAttribute('data-variant')).toBe('scrim');
        expect(screen.getByText('Outline').getAttribute('data-variant')).toBe('outline');
        const live = screen.getByText('Live');
        expect(live.getAttribute('data-variant')).toBe('live');
        expect(live.querySelector('.ui-live-dot')).toBeTruthy();
    });
});

describe('LiveMark', () => {
    it('is a red dot plus title-case Live in a pill by default', () => {
        const { container } = render(<LiveMark />);
        expect(screen.getByText('Live')).toBeTruthy();
        expect(container.querySelector('.ui-live-mark[data-variant="live"] .ui-live-dot')).toBeTruthy();
    });

    it('renders bare with a custom label and no pill container', () => {
        const { container } = render(<LiveMark variant="bare" label="Live 12:03" />);
        expect(screen.getByText('Live 12:03')).toBeTruthy();
        expect(container.querySelector('.ui-badge')).toBeNull();
        expect(container.querySelector('.ui-live-dot')).toBeTruthy();
    });
});

describe('StatePill', () => {
    it('labels each state and shows rendering progress', () => {
        render(<><StatePill state="queued" /><StatePill state="rendering" progress={42.4} /><StatePill state="paused" /></>);
        expect(screen.getByText('Queued')).toBeTruthy();
        expect(screen.getByText('Rendering 42%')).toBeTruthy();
        expect(screen.getByText('Paused')).toBeTruthy();
    });

    it('takes a custom label and is an outline pill', () => {
        const { container } = render(<StatePill state="paused">Paused for live</StatePill>);
        expect(screen.getByText('Paused for live')).toBeTruthy();
        expect(container.querySelector('.ui-state-pill[data-variant="outline"][data-state="paused"]')).toBeTruthy();
    });
});

describe('KindTag and UnseenDot', () => {
    it('renders the tag and a labelled or decorative dot', () => {
        const { container, rerender } = render(<><KindTag>Export</KindTag><UnseenDot label="Unseen" /></>);
        expect(screen.getByText('Export').getAttribute('data-variant')).toBe('outline');
        expect(screen.getByRole('img', { name: 'Unseen' })).toBeTruthy();
        rerender(<UnseenDot />);
        expect(container.querySelector('.ui-unseen-dot')?.getAttribute('aria-hidden')).toBe('true');
    });

    it('has no axe violations', async () => {
        const { container } = render(
            <div>
                <Badge>0:42</Badge>
                <LiveMark />
                <StatePill state="rendering" progress={42} />
                <KindTag>Export</KindTag>
                <UnseenDot label="Unseen" />
            </div>,
        );
        expect((await axe(container)).violations).toEqual([]);
    });
});
