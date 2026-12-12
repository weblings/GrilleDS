import type { ReactNode } from 'react';

export interface CardProps {
    children: ReactNode;
}

// Raised surface for a block or row that sits on the page, such as a device or QR code.
export function Card({ children }: CardProps) {
    return <div className="ui-card">{children}</div>;
}
