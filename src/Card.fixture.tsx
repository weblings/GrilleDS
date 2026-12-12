import { Button, Card, Header, Icon, refreshIcon } from './index';

export default {
    'card': <div style={{ width: 280 }}><Card>Local device</Card></div>,
    'card with buttons': (
        <div style={{ width: 280 }}>
            <Card>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <Button>Secondary</Button>
                    <Button variant="primary">Primary</Button>
                    <Button variant="ghost" size="sm" icon aria-label="Retry"><Icon icon={refreshIcon} /></Button>
                </div>
            </Card>
        </div>
    ),
    'section header with action': (
        <div style={{ width: 280 }}>
            <Header action={<Button variant="ghost" size="sm" icon aria-label="Retry"><Icon icon={refreshIcon} /></Button>}>Boards</Header>
        </div>
    ),
    'section header': <div style={{ width: 280 }}><Header>Boards</Header></div>,
    'small ghost icon button': <Button variant="ghost" size="sm" icon aria-label="Retry"><Icon icon={refreshIcon} /></Button>,
};
