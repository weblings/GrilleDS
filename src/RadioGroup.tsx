import { useId, type ReactNode } from 'react';
import { Label, Radio as AriaRadio, RadioGroup as AriaRadioGroup } from 'react-aria-components';

export interface RadioGroupProps {
    // Visible group label, or an aria-label when the surroundings already name the group (a dialog title).
    label?: string;
    'aria-label'?: string;
    // Controlled selection. Leave out (with defaultValue) for uncontrolled use.
    value?: string | null;
    defaultValue?: string;
    onChange?: (value: string) => void;
    isDisabled?: boolean;
    // Radio rows.
    children?: ReactNode;
}

export interface RadioProps {
    value: string;
    // Row name. Children are used as the name when name is left out.
    name?: ReactNode;
    // Quiet tag after the name, such as "Best export" or "Frame". Part of the accessible name.
    tag?: ReactNode;
    // Quiet second line under the name, exposed as the radio's description.
    detail?: ReactNode;
    isDisabled?: boolean;
    // Why the row is disabled, shown under the name and exposed as part of the description.
    // Only rendered while isDisabled.
    disabledReason?: ReactNode;
    children?: ReactNode;
}

// A single-choice list of ~40px rows. Arrow keys rove between rows and select as they move
// (React Aria radio behaviour), skipping disabled rows.
export function RadioGroup({ label, 'aria-label': ariaLabel, value, defaultValue, onChange, isDisabled, children }: RadioGroupProps) {
    return (
        <AriaRadioGroup
            className="ui-radio-group"
            aria-label={ariaLabel}
            value={value}
            defaultValue={defaultValue}
            onChange={onChange}
            isDisabled={isDisabled}
        >
            {label !== undefined && <Label className="ui-field-label ui-radio-group-label">{label}</Label>}
            {children}
        </AriaRadioGroup>
    );
}

export function Radio({ value, name, tag, detail, isDisabled, disabledReason, children }: RadioProps) {
    const nameId = useId();
    const detailId = useId();
    const reasonId = useId();
    const showReason = isDisabled && disabledReason !== undefined && disabledReason !== null && disabledReason !== false;
    const describedBy = [detail ? detailId : null, showReason ? reasonId : null].filter(Boolean).join(' ') || undefined;
    return (
        <AriaRadio
            className="ui-radio"
            value={value}
            isDisabled={isDisabled}
            // Detail and reason sit inside the label, so name the radio from the name line alone.
            aria-labelledby={nameId}
            aria-describedby={describedBy}
        >
            <span className="ui-radio-mark" aria-hidden="true" />
            <span className="ui-radio-text">
                <span id={nameId} className="ui-radio-name">
                    <b>{name ?? children}</b>
                    {tag ? <>{' '}<small className="ui-radio-tag">{tag}</small></> : null}
                </span>
                {detail ? <small id={detailId} className="ui-radio-detail">{detail}</small> : null}
                {showReason ? <small id={reasonId} className="ui-radio-reason">{disabledReason}</small> : null}
            </span>
        </AriaRadio>
    );
}
