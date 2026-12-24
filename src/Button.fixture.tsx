import { useState, type ReactNode } from 'react';
import { Button, Icon, Tooltip, TooltipTrigger } from './index';
import { menuHorizontalIcon, pauseIcon, playIcon, repeatOnIcon } from './icons';

const variants = ['secondary', 'primary', 'strong'] as const;
const ghostSizes = ['sm', 'md'] as const;
const sizes = ['md', 'sm', 'action', 'touch'] as const;

function Row({ children }: { children: ReactNode }) {
    return <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>{children}</div>;
}

// Every variant x size x icon x disabled combination, one row per variant and size.
function Matrix() {
    return (
        <>
            {variants.flatMap((variant) => sizes.map((size) => (
                <Row key={`${variant}-${size}`}>
                    <Button variant={variant} size={size}>{variant} {size}</Button>
                    <Button variant={variant} size={size} isDisabled>Disabled</Button>
                    <Button variant={variant} size={size} icon aria-label="Add">+</Button>
                    <Button variant={variant} size={size} icon aria-label="Add" isDisabled>+</Button>
                </Row>
            )))}
        </>
    );
}

// Each variant enabled beside disabled: a disabled primary must still read as primary.
function DisabledVariants() {
    return (
        <>
            {variants.map((variant) => (
                <Row key={variant}>
                    <Button variant={variant}>{variant}</Button>
                    <Button variant={variant} isDisabled>{variant} disabled</Button>
                </Row>
            ))}
        </>
    );
}

// Ghost icon buttons at both squares. Hover, pressed and focus are forced with the data attributes React Aria sets.
function Ghost() {
    const forced = [
        ['rest', {}], ['hover', { 'data-hovered': true }], ['pressed', { 'data-pressed': true }],
        ['focus', { 'data-focus-visible': true }],
    ] as const;
    return (
        <>
            {ghostSizes.map((size) => (
                <Row key={size}>
                    <span style={{ width: 60 }}>{size}</span>
                    {forced.map(([label, attrs]) => (
                        <button key={label} type="button" aria-label={label} className="ui-button" data-variant="ghost" data-size={size} data-icon {...attrs}>
                            <Icon icon={menuHorizontalIcon} />
                        </button>
                    ))}
                    <Button variant="ghost" size={size} icon aria-label="expanded" aria-expanded="true"><Icon icon={menuHorizontalIcon} /></Button>
                    <Button variant="ghost" size={size} icon aria-label="disabled" isDisabled><Icon icon={menuHorizontalIcon} /></Button>
                </Row>
            ))}
        </>
    );
}

// A 360px phone box: two touch buttons share a row, then a 44px icon button beside a filling one.
function Touch() {
    return (
        <div style={{ width: 360, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', gap: 8 }}>
                <Button size="touch" fill>Cancel</Button>
                <Button size="touch" fill variant="primary">Save changes</Button>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
                <Button size="touch" icon aria-label="More"><Icon icon={menuHorizontalIcon} /></Button>
                <Button size="touch" variant="ghost" icon aria-label="More ghost"><Icon icon={menuHorizontalIcon} /></Button>
                <Button size="touch" fill variant="strong">Fill beside icons</Button>
            </div>
        </div>
    );
}

// Soft-disabled looks like the hard-disabled one but stays focusable and takes press and hover. Hover or focus the soft one for its tooltip.
function SoftDisabled() {
    return (
        <>
            {variants.map((variant) => (
                <Row key={variant}>
                    <Button variant={variant} isDisabled>{variant} hard</Button>
                    <TooltipTrigger>
                        <Button variant={variant} isSoftDisabled>{variant} soft</Button>
                        <Tooltip>Needs the live tools</Tooltip>
                    </TooltipTrigger>
                </Row>
            ))}
        </>
    );
}

// Warning outline keeps the button size. Hover and focus-visible are seen live (hover, then Tab). Primary and strong ignore it.
function Warning() {
    return (
        <>
            {(['secondary', 'ghost', 'primary'] as const).map((variant) => (
                <Row key={variant}>
                    <Button variant={variant} tone="warning">{variant} warning</Button>
                    <Button variant={variant} tone="warning" isDisabled>Disabled</Button>
                    <Button variant={variant} tone="warning" isSoftDisabled>Soft disabled</Button>
                    <Button variant={variant}>No tone</Button>
                </Row>
            ))}
        </>
    );
}

// Pill actions at the desktop (lg, 36px) and xl (38px) heights, beside the 32px square toggle.
// Filled primary pills are actions; the toggle flips its pressed fill when clicked.
function Pills() {
    const [loop, setLoop] = useState(true);
    const [muted, setMuted] = useState(false);
    return (
        <>
            <Row>
                <Button shape="pill" size="lg" variant="primary"><Icon icon={playIcon} />Play</Button>
                <Button shape="pill" size="lg">Render &amp; play</Button>
                <Button shape="pill" size="lg" icon aria-label="Loop" isPressed={loop} onPressedChange={setLoop}><Icon icon={repeatOnIcon} /></Button>
                <Button shape="pill" size="lg" icon aria-label="Pause" isPressed={muted} onPressedChange={setMuted}><Icon icon={pauseIcon} /></Button>
            </Row>
            <Row>
                <Button shape="pill" size="xl" variant="primary">Play</Button>
                <Button shape="pill" size="xl" isPressed>Pressed</Button>
                <Button shape="pill" size="xl" aria-pressed="false">Not pressed</Button>
                <Button shape="pill" size="xl" variant="ghost" isPressed>Ghost pressed</Button>
                <Button shape="pill" size="xl" isDisabled>Disabled</Button>
            </Row>
            <Row>
                <Button shape="pill" size="md">md pill</Button>
                <Button shape="pill" size="sm">sm pill</Button>
                <Button size="lg">lg square corners</Button>
                <Button size="xl" icon aria-label="More"><Icon icon={menuHorizontalIcon} /></Button>
            </Row>
        </>
    );
}

export default {
    default: <Button>Default</Button>,
    primary: <Button variant="primary">Primary</Button>,
    disabled: <Button isDisabled>Disabled</Button>,
    'disabled variants': <DisabledVariants />,
    'long label': <div style={{ maxWidth: 200 }}><Button>A button label long enough that it has to wrap</Button></div>,
    'soft disabled': <SoftDisabled />,
    'warning tone': <Warning />,
    ghost: <Ghost />,
    matrix: <Matrix />,
    'touch and fill': <Touch />,
    'pill and toggle': <Pills />,
    badge: (
        <Row>
            <Button badge={{ count: 3, label: '3 unread' }}>Activity</Button>
            <Button variant="ghost" icon aria-label="More" badge={{ dot: true, label: 'Unread' }}>
                <Icon icon={menuHorizontalIcon} />
            </Button>
            <Button badge={{ count: 128 }}>Exports</Button>
        </Row>
    ),
};
