import { Skeleton } from './index';

// Font sizes and line heights match the text each skeleton stands in for, so the line boxes
// are the real ones: a 13px/1.5 title-and-meta card, then a paragraph.
export default {
    'one line': (
        <div style={{ width: 280, fontSize: 13, lineHeight: 1.5 }}>
            <Skeleton />
        </div>
    ),
    'title and meta': (
        <div style={{ width: 280, fontSize: 13, lineHeight: 1.5, display: 'grid', gap: 2 }}>
            <Skeleton width="72%" />
            <Skeleton width="45%" />
        </div>
    ),
    'three lines': (
        <div style={{ width: 320, fontSize: 13, lineHeight: 1.5 }}>
            <Skeleton lines={3} label="Loading description" />
        </div>
    ),
    'block cover': (
        <div style={{ width: 280 }}>
            <Skeleton variant="block" height={158} label="Loading cover" />
        </div>
    ),
    'card: block, title, meta': (
        <div style={{ width: 280, fontSize: 13, lineHeight: 1.5, display: 'grid', gap: 8 }}>
            <Skeleton variant="block" height={158} />
            <div>
                <Skeleton width="72%" />
                <Skeleton width="45%" />
            </div>
        </div>
    ),
};
