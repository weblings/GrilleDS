import { Badge, Button, Icon } from './index';
import { menuHorizontalIcon } from './icons';

const row = { display: 'flex', gap: 16, alignItems: 'center', marginBottom: 16, padding: 8 } as const;

export default {
    counts: (
        <div style={row}>
            <Badge count={1} />
            <Badge count={12} />
            <Badge count={128} />
            <Badge count={128} max={9} />
            <Badge count={3} tone="warning" />
            <Badge count={3} tone="neutral" />
            <Badge count={0} />
        </div>
    ),
    dots: (
        <div style={row}>
            <Badge dot label="Unread" />
            <Badge dot label="Needs attention" tone="warning" />
            <Badge dot label="Idle" tone="neutral" />
        </div>
    ),
    'on buttons': (
        <div style={row}>
            <Button badge={{ count: 3, label: '3 unread' }}>Activity</Button>
            <Button variant="ghost" icon aria-label="More" badge={{ dot: true, label: 'Unread' }}>
                <Icon icon={menuHorizontalIcon} />
            </Button>
            <Button badge={{ count: 0 }}>No badge</Button>
        </div>
    ),
};
