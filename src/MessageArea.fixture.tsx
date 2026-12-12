import { useState } from 'react';
import { Button, Dialog, MessageArea, MessageRow, Modal } from './index';

function AboveModal() {
    const [open, setOpen] = useState(true);
    return (
        <>
            <MessageArea>
                <MessageRow message={<b>Let a device join?</b>}>
                    <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                        <Button variant="primary">Approve</Button>
                        <Button>Deny</Button>
                    </div>
                </MessageRow>
            </MessageArea>
            <Modal isOpen={open} onOpenChange={setOpen}>
                <Dialog title="Add camera" hasCloseButton>
                    <p>Open the camera page on a phone on the same network as this PC.</p>
                </Dialog>
            </Modal>
        </>
    );
}

export default {
    'Above an open modal': <AboveModal />,
};
