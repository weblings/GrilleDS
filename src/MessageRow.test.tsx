// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render } from '@testing-library/react';
import { MessageRow } from './index';
import { warningIcon } from './icons';

afterEach(cleanup);

describe('MessageRow warning tone', () => {
    it('renders data-tone="warning" and the warning mark', () => {
        const { container } = render(<MessageRow tone="warning" message="Camera is in use" />);
        expect(container.querySelector('.ui-message-row')!.getAttribute('data-tone')).toBe('warning');
        const mark = container.querySelector('.ui-message-row-mark path')!.getAttribute('d');
        expect(mark).toBe(warningIcon.paths[0].d);
        const { container: error } = render(<MessageRow tone="error" message="x" />);
        expect(mark).not.toBe(error.querySelector('.ui-message-row-mark path')!.getAttribute('d'));
    });
});
