import { Button, Toast } from './index';

// The toast positions against its container, so each fixture gives it a box.
const stage = (node: React.ReactNode) => <div style={{ position: 'relative', width: 480, height: 160 }}>{node}</div>;

export default {
    success: stage(<Toast>Camera added.</Toast>),
    'success auto-hide': stage(<Toast autoHideMs={4000}>Saved.</Toast>),
    'neutral pill': stage(<Toast tone="neutral">Rendering queued.</Toast>),
    'neutral completion with View': stage(
        <Toast tone="neutral" actions={<Button size="sm" variant="primary">View</Button>}>
            Detailed export done.
        </Toast>,
    ),
    'success pill with View': stage(
        <Toast tone="success" actions={<Button size="sm" variant="primary">View</Button>}>
            Live recording saved.
        </Toast>,
    ),
    'neutral opt-in': stage(
        <Toast
            tone="neutral"
            autoHidePolicy="opt-in"
            actions={<><Button size="sm">Not now</Button><Button size="sm" variant="primary">Turn on</Button></>}
        >
            Render previews when idle?
        </Toast>,
    ),
    warning: stage(
        <Toast actions={<><Button variant="primary">Check corners</Button><Button>Take more shots</Button></>}>
            <b>Desk camera + USB webcam not calibrated.</b> The shots disagree too much.
        </Toast>,
    ),
    'warning tone': stage(
        <Toast tone="warning" actions={<Button>Retry</Button>}>
            Rendering failed. Try again.
        </Toast>,
    ),
};
