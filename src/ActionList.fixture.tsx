import { ActionList, ActionListItem, Button, StatusMessage } from './index';

const add = (name: string) => <Button aria-label={`Add ${name}`}>Add</Button>;
const box = (node: React.ReactNode) => <div style={{ width: 360 }}>{node}</div>;

export default {
    'with actions': box(
        <ActionList aria-label="Boards">
            <ActionListItem name="Board 1" detail="192.168.1.20" action={add('Board 1')} />
            <ActionListItem name="Board 2" detail="192.168.1.21" action={add('Board 2')} />
        </ActionList>,
    ),
    'without actions': box(
        <ActionList aria-label="Cameras">
            <ActionListItem name="Desk camera" detail="Calibrated" />
            <ActionListItem name="USB webcam" />
        </ActionList>,
    ),
    'with a warning': box(
        <ActionList aria-label="Boards">
            <ActionListItem name="Board 1" detail="192.168.1.20" action={add('Board 1')} />
            <ActionListItem name="Board 3" warning="Not responding at 192.168.1.22" />
            <ActionListItem name="Webcam" warning="Can't open. Close other apps using it." />
        </ActionList>,
    ),
    empty: (
        <div style={{ width: 360, height: 120, display: 'flex', flexDirection: 'column' }}>
            <ActionList aria-label="Webcams" empty={<StatusMessage tone="warning">No webcams found on the PC.</StatusMessage>} />
        </div>
    ),
    'empty, neutral': (
        <div style={{ width: 360, height: 120, display: 'flex', flexDirection: 'column' }}>
            <ActionList aria-label="Exports" empty={<StatusMessage>No exports yet.</StatusMessage>} />
        </div>
    ),
};
