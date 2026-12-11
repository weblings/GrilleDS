import { useRef, useState } from 'react';
import { Button, Tooltip, TooltipTrigger } from './index';

// The box is not focusable and has no trigger: the owner opens the tooltip.
function StandaloneFixture() {
    const ref = useRef<HTMLDivElement>(null);
    return (
        <div style={{ padding: 48 }}>
            <div ref={ref} style={{ display: 'inline-block', padding: 16, border: '1px dashed currentColor' }}>A plain box</div>
            <Tooltip triggerRef={ref} isOpen>Opened by its owner, not by a trigger.</Tooltip>
        </div>
    );
}

// Fades with the toggle, as a player tooltip fades with its control bar.
function QuietFixture() {
    const [quiet, setQuiet] = useState(false);
    return (
        <div style={{ padding: 48, display: 'grid', gap: 12, justifyItems: 'start' }}>
            <Button onPress={() => setQuiet((q) => !q)}>{quiet ? 'Show tooltip' : 'Fade tooltip'}</Button>
            <TooltipTrigger delay={0}>
                <Button>Hover or focus me</Button>
                <Tooltip className="tip-custom" isQuiet={quiet}>Fades with the bar.</Tooltip>
            </TooltipTrigger>
        </div>
    );
}

export default {
    default: (
        <div style={{ padding: 48 }}>
            <TooltipTrigger delay={0}>
                <Button>Hover or focus me</Button>
                <Tooltip>Plain text help.</Tooltip>
            </TooltipTrigger>
        </div>
    ),
    'rich content': (
        <div style={{ padding: 48 }}>
            <TooltipTrigger delay={0}>
                <Button>Effect</Button>
                <Tooltip>
                    <p><b>Reverb</b> adds space to the sound.</p>
                    <ul><li>Mix: wet amount</li><li>Size: room length</li></ul>
                </Tooltip>
            </TooltipTrigger>
        </div>
    ),
    'standalone (isOpen)': <StandaloneFixture />,
    'quiet (fade)': <QuietFixture />,
    'arrow and max-width': (
        <div style={{ padding: 48 }}>
            <TooltipTrigger delay={0}>
                <Button>Hover or focus me</Button>
                <Tooltip showArrow maxWidth={150}>Kept short enough to stay centred on its button near a pane edge.</Tooltip>
            </TooltipTrigger>
        </div>
    ),
};
