import { useState } from 'react';
import { Badge, Button, Icon, KindTag, LiveMark, MediaCard, StatePill, UnseenDot, menuHorizontalIcon } from './index';

function Overflow({ label }: { label: string }) {
    return <Button variant="ghost" size="sm" icon aria-label={`More actions for ${label}`}><Icon icon={menuHorizontalIcon} /></Button>;
}

// A stand-in cover: no image asset in the fixture, just the media surface.
function Cover() {
    return <div style={{ background: 'var(--ui-color-surface-media)' }} />;
}

function Gallery() {
    const [selected, setSelected] = useState('ready');
    return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 220px)', gap: 16 }}>
            <MediaCard
                cover={<Cover />}
                badges={<Badge>0:42</Badge>}
                title="Morning take"
                date="Dec 23, 2026"
                meta={<><UnseenDot label="Unseen" /> Detailed</>}
                overflow={<Overflow label="Morning take" />}
                isSelected={selected === 'ready'}
                onPress={() => setSelected('ready')}
            />
            <MediaCard
                cover={<Cover />}
                topBadges={<LiveMark />}
                badges={<Badge>12:03</Badge>}
                title="Live recording"
                date="Dec 23, 2026"
                meta={<LiveMark variant="bare" />}
                overflow={<Overflow label="Live recording" />}
                isSelected={selected === 'live'}
                onPress={() => setSelected('live')}
            />
            <MediaCard
                cover={<Cover />}
                topBadges={<KindTag variant="scrim">Export</KindTag>}
                title="A take with a title long enough to truncate in the card"
                date="Dec 22, 2026"
                meta={<StatePill state="rendering" progress={42} />}
                overflow={<Overflow label="Rendering take" />}
                isSelected={selected === 'rendering'}
                onPress={() => setSelected('rendering')}
            />
            <MediaCard
                title="Not exported yet"
                date="Dec 21, 2026"
                meta={<StatePill state="queued" />}
                overflow={<Overflow label="Not exported yet" />}
                isSelected={selected === 'queued'}
                onPress={() => setSelected('queued')}
            />
            <MediaCard
                cover={<Cover />}
                badges={<Badge>1:07</Badge>}
                title="Paused export"
                meta={<StatePill state="paused">Paused for live</StatePill>}
                overflow={<Overflow label="Paused export" />}
            />
        </div>
    );
}

export default {
    gallery: <Gallery />,
    'no cover action': (
        <div style={{ width: 220 }}>
            <MediaCard cover={<Cover />} badges={<Badge>0:42</Badge>} title="Inert cover" date="Dec 23, 2026" />
        </div>
    ),
};
