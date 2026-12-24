/** Path data for one icon. Vendors can pass their own object of this shape wherever an icon is accepted. */
export interface IconPath {
    d: string;
    fillRule?: 'evenodd' | 'nonzero';
    /** Paint with currentColor as a stroke instead of a fill (outline shapes). */
    stroke?: { width: number; /** Round line caps and joins. */ round?: boolean };
    /** Paint this path at reduced opacity, so a composite glyph can mute one part in the same currentColor. */
    opacity?: number;
}

export interface IconData {
    viewBox: string;
    /** The artwork fills its viewBox edge to edge (no built-in padding), so Icon skips the overhang. */
    tight?: boolean;
    paths: IconPath[];
}
