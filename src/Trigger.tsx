import type { ReactNode } from 'react';
import { DialogTrigger as AriaDialogTrigger, MenuTrigger as AriaMenuTrigger, Popover as AriaPopover } from 'react-aria-components';

export interface TriggerProps {
    // The Button that opens it. It gets aria-expanded and its ref from the trigger.
    trigger: ReactNode;
    // Uncontrolled by default. Pass isOpen with onOpenChange to control it.
    isOpen?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    placement?: 'bottom start' | 'bottom' | 'bottom end' | 'top start' | 'top' | 'top end' | 'right top' | 'left top';
    offset?: number;
    crossOffset?: number;
    // Names the popover when its content has no name of its own.
    'aria-label'?: string;
    children: ReactNode;
}

// Uses its own AriaPopover, not Popover: inside a trigger React Aria supplies the anchor, open state and focus
// return, and Popover's controlled props and trigger-press workaround would fight them.
function TriggerPopover({ placement = 'bottom start', offset, crossOffset, children, ...rest }: Pick<TriggerProps, 'placement' | 'offset' | 'crossOffset' | 'aria-label' | 'children'>) {
    return (
        <AriaPopover className="ui-popover" data-anchor="ref" placement={placement} offset={offset} crossOffset={crossOffset} {...rest}>
            {children}
        </AriaPopover>
    );
}

// A Button that opens a Menu with no open state, ref or aria-expanded of the app's own. Escape or an action closes
// it and focus returns to the Button.
export function MenuTrigger({ trigger, children, isOpen, defaultOpen, onOpenChange, ...popover }: TriggerProps) {
    return (
        <AriaMenuTrigger isOpen={isOpen} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
            {trigger}
            <TriggerPopover {...popover}>{children}</TriggerPopover>
        </AriaMenuTrigger>
    );
}

// A Button that opens a Dialog in a popover (for an info popover or a field with commands). Escape or an outside
// click closes it and focus returns to the Button.
export function DialogTrigger({ trigger, children, isOpen, defaultOpen, onOpenChange, ...popover }: TriggerProps) {
    return (
        <AriaDialogTrigger isOpen={isOpen} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
            {trigger}
            <TriggerPopover {...popover}>{children}</TriggerPopover>
        </AriaDialogTrigger>
    );
}
