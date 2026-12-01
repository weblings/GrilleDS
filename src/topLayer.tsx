import { useSyncExternalStore } from 'react';

// Lets an open Modal and a MessageArea hand Tab focus to each other. Tracks the one live element of each.
type Kind = 'area' | 'modal';
const live: Record<Kind, HTMLElement | null> = { area: null, modal: null };
const listeners = new Set<() => void>();

export function register(kind: Kind, el: HTMLElement | null) {
    // A closing element must not clear one that already replaced it
    if (el === null || live[kind] !== el) live[kind] = el;
    listeners.forEach((l) => l());
}

export function useHasTopLayer(kind: Kind): boolean {
    return useSyncExternalStore(
        (l) => { listeners.add(l); return () => { listeners.delete(l); }; },
        () => live[kind] !== null,
        () => false,
    );
}

const TABBABLE = 'a[href],button,input:not([type="hidden"]),select,textarea,[tabindex]';

function tabbables(root: HTMLElement): HTMLElement[] {
    return Array.from(root.querySelectorAll<HTMLElement>(TABBABLE)).filter((el) =>
        !el.hasAttribute('data-ui-focus-edge') && !el.hasAttribute('disabled') && el.tabIndex >= 0 && !el.closest('[hidden],[inert]'));
}

// A zero-size tab stop at the end of a region. Focus that arrives from inside the region moves on to the other one.
export function FocusEdge({ own, other, end }: { own: Kind; other: Kind; end: boolean }) {
    const redirect = (e: React.FocusEvent<HTMLElement>) => {
        const from = live[own];
        if (!from || !(e.relatedTarget instanceof Node) || !from.contains(e.relatedTarget)) return;
        const there = live[other] ? tabbables(live[other]) : [];
        const here = tabbables(from);
        // With nothing to land on over there, wrap inside this region as a contained Tab would
        const next = (end ? there[0] ?? here[0] : there[there.length - 1] ?? here[here.length - 1]);
        next?.focus();
    };
    return <span data-ui-focus-edge="" className="ui-focus-edge" tabIndex={0} onFocus={redirect} />;
}
