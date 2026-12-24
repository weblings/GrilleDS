// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { Icon } from './index';
import * as icons from './icons';
import type { IconData } from './icons';

afterEach(cleanup);

const filled = [icons.loaderPlayFilledIcon, icons.queueListFilledIcon, icons.sortAscendingFilledIcon, icons.sortDescendingFilledIcon];
const stroked = [icons.loaderPlayIcon, icons.queueListIcon, icons.sortAscendingIcon, icons.sortDescendingIcon];

describe('state icons', () => {
    it('loader-play composites a muted segmented ring around a solid play', () => {
        expect(icons.loaderPlayIcon.paths).toHaveLength(2);
        const [ring, play] = icons.loaderPlayIcon.paths;
        expect(ring.stroke).toEqual({ width: 2 });
        expect(ring.opacity).toBe(0.45);
        expect(play.stroke).toBeUndefined();
        expect(play.opacity).toBeUndefined();
        const { container } = render(<Icon icon={icons.loaderPlayIcon} />);
        const paths = container.querySelectorAll('path');
        expect(paths[0].getAttribute('opacity')).toBe('0.45');
        expect(paths[1].hasAttribute('opacity')).toBe(false);
    });

    it('filled variants carry no strokes, so XR renderers can rasterise them as shapes', () => {
        for (const icon of filled) {
            expect(icon.paths.length).toBeGreaterThan(0);
            for (const path of icon.paths) expect(path.stroke).toBeUndefined();
        }
        for (const icon of stroked) {
            expect(icon.paths.some((path) => path.stroke)).toBe(true);
        }
    });

    it('filled variants share the viewBox and play/line geometry of their stroked forms', () => {
        const pairs: [IconData, IconData][] = [
            [icons.loaderPlayIcon, icons.loaderPlayFilledIcon],
            [icons.queueListIcon, icons.queueListFilledIcon],
            [icons.sortAscendingIcon, icons.sortAscendingFilledIcon],
            [icons.sortDescendingIcon, icons.sortDescendingFilledIcon],
        ];
        for (const [a, b] of pairs) expect(b.viewBox).toBe(a.viewBox);
        expect(icons.loaderPlayFilledIcon.paths[1].d).toBe(icons.loaderPlayIcon.paths[1].d);
        expect(icons.loaderPlayFilledIcon.paths[0].opacity).toBe(0.45);
    });

    it('sort ascending and descending differ in line order and arrow direction', () => {
        expect(icons.sortAscendingIcon.paths[0].d).not.toBe(icons.sortDescendingIcon.paths[0].d);
        expect(icons.sortAscendingIcon.paths[1].d).toContain('M20 19 V6');
        expect(icons.sortDescendingIcon.paths[1].d).toContain('M20 5 V18');
    });

    it('retry is distinct from refresh, and repeat-square from repeat-on', () => {
        expect(icons.retryIcon).not.toBe(icons.refreshIcon);
        expect(icons.retryIcon.paths[0].d).not.toBe(icons.refreshIcon.paths[0].d);
        expect(icons.repeatSquareIcon).not.toBe(icons.repeatOnIcon);
        expect(icons.repeatSquareIcon.paths).toHaveLength(1);
        expect(icons.repeatOnIcon.paths.length).toBeGreaterThan(1);
        // Both are already filled shapes.
        for (const icon of [icons.retryIcon, icons.repeatSquareIcon]) {
            for (const path of icon.paths) expect(path.stroke).toBeUndefined();
        }
    });
});
