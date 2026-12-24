import { useEffect, useRef, useState } from 'react';
import { Input, Label, SearchField as AriaSearchField } from 'react-aria-components';
import { Button } from './Button';
import { Icon } from './Icon';
import { searchIcon, xMarkIcon } from './icons';

export interface SearchFieldProps {
    label: string;
    // Omit both to use inside an Autocomplete, which owns the text.
    value?: string;
    onChange?: (value: string) => void;
    placeholder?: string;
    autoFocus?: boolean;
    // Hides the label visually and drops the field's row padding, so the field sits in a header
    // or toolbar and fills its container. The label stays the accessible name.
    hideLabel?: boolean;
    // Shows a clear (×) button inside the field while it has text. Clearing keeps focus in the field.
    clearable?: boolean;
    // Accessible name of the clear button.
    clearLabel?: string;
    // Starts as a search icon button; pressing it expands to the field plus a Cancel button.
    // Cancel (or Esc) clears the text, collapses, and returns focus to the icon button.
    // Expanding focuses the field. Pair with hideLabel for a header search.
    collapsible?: boolean;
    // Controlled expanded state for collapsible. Leave out to let the field own it.
    expanded?: boolean;
    defaultExpanded?: boolean;
    onExpandedChange?: (expanded: boolean) => void;
    // Text of the Cancel button shown while expanded.
    cancelLabel?: string;
}

export function SearchField({
    label, value, onChange, placeholder, autoFocus,
    hideLabel, clearable, clearLabel = 'Clear search',
    collapsible, expanded: expandedProp, defaultExpanded = false, onExpandedChange, cancelLabel = 'Cancel',
}: SearchFieldProps) {
    const [expandedState, setExpandedState] = useState(defaultExpanded);
    const expanded = expandedProp ?? expandedState;
    // Only a collapsible field needs to own the text when the caller does not (Cancel clears it).
    // Otherwise value/onChange pass straight through, so an Autocomplete still owns the text.
    const [internal, setInternal] = useState('');
    const ownText = collapsible && value === undefined;
    const handleChange = ownText
        ? (v: string) => { setInternal(v); onChange?.(v); }
        : onChange;

    const setExpanded = (next: boolean) => {
        if (expandedProp === undefined) setExpandedState(next);
        onExpandedChange?.(next);
    };

    // Focus the field only when the user just expanded it, not when it mounts already expanded.
    const justExpanded = useRef(false);
    const iconButton = useRef<HTMLButtonElement>(null);
    const wasExpanded = useRef(expanded);
    useEffect(() => {
        if (wasExpanded.current && !expanded) iconButton.current?.focus();
        wasExpanded.current = expanded;
    }, [expanded]);

    if (collapsible && !expanded) {
        return (
            <Button
                ref={iconButton} icon size="sm" variant="ghost" aria-label={label} aria-expanded={false}
                onPress={() => { justExpanded.current = true; setExpanded(true); }}
            >
                <Icon icon={searchIcon} />
            </Button>
        );
    }

    const cancel = () => {
        handleChange?.('');
        justExpanded.current = false;
        setExpanded(false);
    };

    const field = (
        <AriaSearchField
            className="ui-field ui-search-field"
            data-label-hidden={hideLabel || undefined}
            data-clearable={clearable || undefined}
            value={ownText ? internal : value}
            onChange={handleChange}
            autoFocus={autoFocus || (collapsible && justExpanded.current) || undefined}
        >
            <Label className="ui-field-label">{label}</Label>
            <span className="ui-search-control">
                <Input className="ui-text-input" placeholder={placeholder} size={40} />
                {clearable ? (
                    <Button slot="clear" icon size="sm" variant="ghost" aria-label={clearLabel} data-search-clear="">
                        <Icon icon={xMarkIcon} size="sm" />
                    </Button>
                ) : null}
            </span>
        </AriaSearchField>
    );

    if (!collapsible) return field;
    return (
        <div
            className="ui-search-expanded"
            // Capture: React Aria stops Escape from bubbling when it clears the field, and
            // collapsing should also keep a surrounding modal from closing on the same press.
            onKeyDownCapture={(e) => { if (e.key === 'Escape') { e.stopPropagation(); cancel(); } }}
        >
            {field}
            <Button size="sm" variant="ghost" aria-expanded={true} onPress={cancel}>{cancelLabel}</Button>
        </div>
    );
}
