import { useState } from 'react';
import { Button, Dialog, DialogActions, MessageRow, Modal, TextField } from './index';

function NameEffect() {
    const [open, setOpen] = useState(true);
    const [name, setName] = useState('');
    const invalid = name.trim() === '';
    return (
        <>
            <Button onPress={() => setOpen(true)}>Name effect…</Button>
            <Modal isOpen={open} onOpenChange={setOpen}>
                <Dialog title="Name effect">
                    <TextField
                        aria-label="Name"
                        autoFocus
                        placeholder="Effect name"
                        value={name}
                        onChange={setName}
                        isInvalid={invalid}
                        aria-describedby={invalid ? 'name-error' : undefined}
                    />
                    {invalid && <MessageRow id="name-error" tone="error" message="Enter a name." />}
                    <DialogActions>
                        <Button size="action" onPress={() => setOpen(false)}>Cancel</Button>
                        <Button size="action" variant="primary" isDisabled={invalid} onPress={() => setOpen(false)}>Create</Button>
                    </DialogActions>
                </Dialog>
            </Modal>
        </>
    );
}

function AddCamera({ size }: { size?: 'sm' }) {
    const [open, setOpen] = useState(true);
    return (
        <Modal isOpen={open} onOpenChange={setOpen} size={size}>
            <Dialog title="Add camera" hasCloseButton>
                <p>Open the camera page on a phone, tablet or laptop on the same network as this PC.</p>
                <p>If the browser says the connection isn&apos;t private, choose to continue.</p>
            </Dialog>
        </Modal>
    );
}

export default {
    'Name effect': <NameEffect />,
    'Close button': <AddCamera />,
    'Small with close button': <AddCamera size="sm" />,
};
