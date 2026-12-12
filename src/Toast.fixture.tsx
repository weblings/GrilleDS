import { Button, Toast } from './index';

// The toast positions against its container, so each fixture gives it a box.
const stage = (node: React.ReactNode) => <div style={{ position: 'relative', width: 480, height: 160 }}>{node}</div>;

export default {
    success: stage(<Toast>Camera added.</Toast>),
    'success auto-hide': stage(<Toast autoHideMs={4000}>Saved.</Toast>),
    warning: stage(
        <Toast actions={<><Button variant="primary">Check corners</Button><Button>Take more shots</Button></>}>
            <b>Desk camera + USB webcam not calibrated.</b> The shots disagree too much.
        </Toast>,
    ),
};
