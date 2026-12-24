// Origin: Eva Icons (MIT), outline/svg/loader-outline.svg segmented ring (geometry redrawn as arcs)
// around a solid play triangle. See THIRD_PARTY_NOTICES. The ring sits at reduced opacity so the
// play reads solid in the same currentColor; loaderPlayFilledIcon is the same drawing as filled shapes.
import type { IconData } from './types';

export const loaderPlayIcon: IconData = {
    viewBox: '0 0 24 24',
    paths: [
        {
            d: 'M10.825 3.077 A9 9 0 0 1 15.444 3.685 M17.479 4.860 A9 9 0 0 1 20.315 8.556 M20.923 10.825 A9 9 0 0 1 20.315 15.444 M19.140 17.479 A9 9 0 0 1 15.444 20.315 M13.175 20.923 A9 9 0 0 1 8.556 20.315 M6.521 19.140 A9 9 0 0 1 3.685 15.444 M3.077 13.175 A9 9 0 0 1 3.685 8.556 M4.860 6.521 A9 9 0 0 1 8.556 3.685',
            stroke: { width: 2 },
            opacity: 0.45,
        },
        // Optically centred: nudged right of the box centre toward the triangle centroid.
        { d: 'M9.5 7.75 L16 12 L9.5 16.25 Z' },
    ],
};
