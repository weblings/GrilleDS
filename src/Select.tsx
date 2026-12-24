import { useRef } from 'react';
import { Icon } from './Icon';
import { chevronDownIcon, type IconData } from './icons';
import { Button, ListBox, ListBoxItem, Popover, Select as AriaSelect, SelectValue, Label, Text } from 'react-aria-components';

export interface SelectOption {
    id: string;
    label: string;
    // Shown dimmed in the list and skipped by keyboard; it cannot be chosen.
    isDisabled?: boolean;
    // Decorative mark before the label in the list. The trigger still shows the label alone.
    icon?: IconData;
    // Second, muted line under the label in the list, announced as the option's description.
    description?: string;
}

export interface SelectProps {
    label: string;
    // A plain string is both shown and returned. {id, label} shows the label and returns the id.
    options: (string | SelectOption)[];
    value: string;
    // Fires only for a choice made in the open list, never for arrow keys on the closed trigger.
    onChange: (value: string) => void;
    // Renders the list open on first render. For fixtures and screenshots.
    defaultOpen?: boolean;
    isDisabled?: boolean;
    // Trigger fills the control column instead of sizing to its content.
    fullWidth?: boolean;
    // Hides the label visually. It stays the accessible name.
    hideLabel?: boolean;
}

export function Select({ label, options, value, onChange, defaultOpen, isDisabled, fullWidth, hideLabel }: SelectProps) {
    const open = useRef(false);
    return (
        <AriaSelect
            className="ui-field ui-select"
            selectedKey={value}
            defaultOpen={defaultOpen}
            isDisabled={isDisabled}
            data-full-width={fullWidth || undefined}
            data-label-hidden={hideLabel || undefined}
            onOpenChange={(o) => { open.current = o; }}
            onSelectionChange={(key) => { if (open.current && key !== null) onChange(String(key)); }}
        >
            <Label className="ui-field-label">{label}</Label>
            {/* selectedText is the option's label (its textValue), so a description or icon stays in the list. */}
            <Button className="ui-select-trigger"><SelectValue>{({ selectedText }) => selectedText}</SelectValue><Icon icon={chevronDownIcon} size="sm" /></Button>
            <Popover className="ui-popover">
                <ListBox className="ui-listbox">
                    {options.map((o) => {
                        const option: SelectOption = typeof o === 'string' ? { id: o, label: o } : o;
                        const rich = option.icon !== undefined || option.description !== undefined;
                        return (
                            <ListBoxItem
                                key={option.id} id={option.id} className="ui-option"
                                isDisabled={option.isDisabled} textValue={option.label}
                                data-rich={rich || undefined}
                            >
                                {rich ? (
                                    <>
                                        {option.icon ? <span className="ui-option-icon"><Icon icon={option.icon} /></span> : null}
                                        <span className="ui-option-body">
                                            <Text slot="label" className="ui-option-label">{option.label}</Text>
                                            {option.description ? <Text slot="description" className="ui-option-description">{option.description}</Text> : null}
                                        </span>
                                    </>
                                ) : option.label}
                            </ListBoxItem>
                        );
                    })}
                </ListBox>
            </Popover>
        </AriaSelect>
    );
}
