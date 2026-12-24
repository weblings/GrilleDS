import type { ReactNode } from 'react';
import { Badge, KindTag, LiveMark, StatePill, UnseenDot } from './index';

function Row({ children }: { children: ReactNode }) {
    return <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>{children}</div>;
}

// Scrim badges as they sit on a cover: duration bottom-right, live and kind top-left.
function OnCover() {
    return (
        <div style={{ position: 'relative', width: 280, aspectRatio: '16 / 9', borderRadius: 8, background: 'var(--ui-color-surface-media)' }}>
            <div style={{ position: 'absolute', top: 8, left: 8, display: 'flex', gap: 6 }}>
                <LiveMark />
                <KindTag variant="scrim">Export</KindTag>
            </div>
            <div style={{ position: 'absolute', right: 8, bottom: 8 }}>
                <Badge>0:42</Badge>
            </div>
        </div>
    );
}

export default {
    'on a cover': <OnCover />,
    variants: (
        <>
            <Row>
                <Badge>0:42</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="live">Live</Badge>
            </Row>
            <Row>
                <LiveMark />
                <LiveMark label="Live 12:03" />
                <LiveMark variant="bare" />
            </Row>
        </>
    ),
    'state pills': (
        <Row>
            <StatePill state="queued" />
            <StatePill state="rendering" progress={42} />
            <StatePill state="rendering" />
            <StatePill state="paused" />
            <StatePill state="paused">Paused for live</StatePill>
        </Row>
    ),
    'kind tags and unseen': (
        <>
            <Row>
                <KindTag>Live recording</KindTag>
                <KindTag>Preview</KindTag>
                <KindTag variant="scrim">Export</KindTag>
            </Row>
            <Row>
                <span>Morning take</span>
                <UnseenDot label="Unseen" />
                <span>Evening take</span>
            </Row>
        </>
    ),
};
