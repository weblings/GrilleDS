// Origin: drawn for Grille; three lines shrinking downward beside a down arrow.
// sortDescendingFilledIcon is the same drawing as filled shapes, for renderers without strokes (XR).
import type { IconData } from './types';

export const sortDescendingIcon: IconData = {
    viewBox: '0 0 24 24',
    paths: [
        { d: 'M3 6 H17 M3 12 H13 M3 18 H9', stroke: { width: 2, round: true } },
        { d: 'M20 5 V18 M16.5 14.5 L20 18 L23.5 14.5', stroke: { width: 2, round: true } },
    ],
};
