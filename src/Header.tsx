import type { ReactNode } from 'react';
import { Header as AriaHeader } from 'react-aria-components';

// Section heading for custom layouts. Section already renders one from its title.
// `action` sits in the right corner (an icon-only ghost Button) and makes the header a 24px row.
export function Header({ children, action }: { children: ReactNode; action?: ReactNode }) {
    if (!action) return <AriaHeader className="ui-section-header">{children}</AriaHeader>;
    return (
        <AriaHeader className="ui-section-header" data-action="">
            <span className="ui-section-header-title">{children}</span>
            {action}
        </AriaHeader>
    );
}
