// Origin: drawn for Grille; three lines growing downward beside an up arrow.
// sortAscendingFilledIcon is the same drawing as filled shapes, for renderers without strokes (XR).
import type { IconData } from './types';

export const sortAscendingIcon: IconData = {
    viewBox: '0 0 24 24',
    paths: [
        { d: 'M3 6 H9 M3 12 H13 M3 18 H17', stroke: { width: 2, round: true } },
        { d: 'M20 19 V6 M16.5 9.5 L20 6 L23.5 9.5', stroke: { width: 2, round: true } },
    ],
};
