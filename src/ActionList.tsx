import { Children, type ReactNode } from 'react';
import { StatusMessage } from './StatusMessage';

export interface ActionListProps {
    'aria-label': string;
    // ActionListItem rows.
    children?: ReactNode;
    // Shown centred in place of the rows when there are none, such as a StatusMessage.
    empty?: ReactNode;
}

export interface ActionListItemProps {
    name: ReactNode;
    // Quiet second line under the name.
    detail?: ReactNode;
    // Warning text under the name, shown instead of the detail.
    warning?: ReactNode;
    // Buttons for the row. The row itself is not clickable.
    action?: ReactNode;
}

// A plain list of rows, each with a name and an optional action. Use ListBox when rows are selectable.
export function ActionList({ 'aria-label': label, children, empty }: ActionListProps) {
    const hasRows = Children.toArray(children).length > 0;
    return (
        <div className="ui-action-list">
            {hasRows ? <ul aria-label={label}>{children}</ul> : empty}
        </div>
    );
}

export function ActionListItem({ name, detail, warning, action }: ActionListItemProps) {
    return (
        <li className="ui-action-list-item">
            <div className="ui-action-list-text">
                <b>{name}</b>
                {warning
                    ? <StatusMessage tone="warning" flush>{warning}</StatusMessage>
                    : detail ? <small>{detail}</small> : null}
            </div>
            {action}
        </li>
    );
}
