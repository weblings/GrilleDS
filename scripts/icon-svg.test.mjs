// Checks the plain-SVG export draws the same paths as the React Icon.
import { mkdtempSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import { Icon } from '../src/Icon';
import * as icons from '../src/icons/index';
import { iconFileName, iconToSvg, writeIconSvgs } from './icon-svg.mjs';

const dir = mkdtempSync(join(tmpdir(), 'grille-icons-'));
const names = writeIconSvgs(icons, dir);
const ds = (svg) => [...svg.matchAll(/ d="([^"]+)"/g)].map((m) => m[1]);

describe('icon svg export', () => {
    it('writes one file per icon', () => {
        expect(names).toHaveLength(Object.values(icons).filter((v) => v.paths).length);
        expect(readdirSync(dir).sort()).toEqual(names.map((n) => `${n}.svg`).sort());
    });

    it('names files in kebab-case', () => {
        expect(iconFileName('chevronDownIcon')).toBe('chevron-down');
        expect(iconFileName('xMarkIcon')).toBe('x-mark');
        expect(iconFileName('fullscreenArrowExitIcon')).toBe('fullscreen-arrow-exit');
    });

    it.each(Object.entries(icons).filter(([k, v]) => k.endsWith('Icon') && v.paths))('%s matches the React Icon', (key, icon) => {
        const file = readFileSync(join(dir, `${iconFileName(key)}.svg`), 'utf8');
        const react = renderToStaticMarkup(createElement(Icon, { icon }));
        expect(ds(file)).toEqual(ds(react));
        expect(file).toContain(`viewBox="${icon.viewBox}"`);
        expect(file).toContain('fill="currentColor"');
    });

    it('rounds caps and joins when asked', () => {
        const svg = iconToSvg({ viewBox: '0 0 10 10', paths: [{ d: 'M0 0h10', stroke: { width: 2, round: true } }] });
        expect(svg).toContain('stroke-linecap="round" stroke-linejoin="round"');
    });

    it('carries a path opacity through, for composite glyphs', () => {
        const svg = iconToSvg({ viewBox: '0 0 10 10', paths: [{ d: 'M0 0h10', opacity: 0.45 }, { d: 'M0 5h10' }] });
        expect(svg).toContain('opacity="0.45"');
        expect(svg.match(/opacity=/g)).toHaveLength(1);
    });

    it('strokes a path that asks for a stroke', () => {
        const svg = iconToSvg({ viewBox: '0 0 10 10', paths: [{ d: 'M0 0h10', stroke: { width: 1.5 } }] });
        expect(svg).toContain('fill="none" stroke="currentColor" stroke-width="1.5"');
    });
});
