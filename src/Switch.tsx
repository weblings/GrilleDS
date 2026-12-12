import { useId, type ReactNode } from 'react';
import { Switch as AriaSwitch } from 'react-aria-components';

export interface SwitchProps {
    label: string;
    isSelected: boolean;
    onChange: (isSelected: boolean) => void;
    isDisabled?: boolean;
    /** 'row' fills the container with the label at the start and the track at the end. */
    layout?: 'inline' | 'row';
    /** Muted line under the label, exposed to assistive tech as the switch's description. */
    description?: ReactNode;
}

export function Switch({ label, isSelected, onChange, isDisabled, layout = 'inline', description }: SwitchProps) {
    const labelId = useId();
    const descriptionId = useId();
    const hasDescription = description !== undefined && description !== null && description !== false;
    return (
        <AriaSwitch
            className="ui-switch"
            data-layout={layout}
            isSelected={isSelected}
            onChange={onChange}
            isDisabled={isDisabled}
            // The description sits inside the label, so name the switch from the label text alone.
            aria-labelledby={hasDescription ? labelId : undefined}
            aria-describedby={hasDescription ? descriptionId : undefined}
        >
            {hasDescription ? (
                <span className="ui-switch-text">
                    <span id={labelId} className="ui-switch-label">{label}</span>
                    <span id={descriptionId} className="ui-switch-description">{description}</span>
                </span>
            ) : (
                <span className="ui-switch-label">{label}</span>
            )}
            <span className="ui-switch-track"><span className="ui-switch-knob" /></span>
        </AriaSwitch>
    );
}
