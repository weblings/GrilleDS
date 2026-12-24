// Origin: Vidstack media-icons@0.10.0 (MIT), raw/queue-list.svg, redrawn as an outline at sibling
// stroke weight (rectangle slot on top, two bars below, no play triangle). See THIRD_PARTY_NOTICES.
// queueListFilledIcon is the same drawing as filled shapes, for renderers without strokes (XR).
import type { IconData } from './types';

export const queueListIcon: IconData = {
    viewBox: '0 0 32 32',
    paths: [
        {
            d: 'M7.33 5 H24.67 A3.33 3.33 0 0 1 28 8.33 V11 A3.33 3.33 0 0 1 24.67 14.33 H7.33 A3.33 3.33 0 0 1 4 11 V8.33 A3.33 3.33 0 0 1 7.33 5 Z',
            stroke: { width: 2.67, round: true },
        },
        { d: 'M4 21 H28 M4 27 H28', stroke: { width: 2.67, round: true } },
    ],
};
