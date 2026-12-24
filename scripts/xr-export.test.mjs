// Checks the XR export shape: numeric tokens with references resolved, and filled icons enumerated
// from the icon exports (no hand-kept list, so a future state icon is included by construction).
import { mkdtempSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';
import * as icons from '../src/icons/index';
import { buildXrIcons, buildXrTokens, filledIcon, filledIconSvg, writeXrExport } from './xr-export.mjs';

const tokenSource = JSON.parse(readFileSync(new URL('../tokens/tokens.json', import.meta.url), 'utf8'));
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

describe('xr tokens', () => {
    const xr = buildXrTokens(tokenSource);

    it('gives dimensions and weights as numbers, durations as milliseconds', () => {
        expect(xr.size.radius.md).toBe(8);
        expect(xr.size.font.sm).toBe(13);
        expect(xr.size['icon-sm']).toBe(12);
        expect(xr.font.weight.semibold).toBe(600);
        expect(xr.motion.duration.fast).toBe(150);
        expect(xr.motion.duration.move).toBe(400);
        expect(xr.motion.easing.fast).toBe('ease-out');
        expect(xr.font.family.sans).toEqual(['Inter', 'system-ui', 'sans-serif']);
    });

    it('resolves references and keeps colours as strings', () => {
        expect(xr.color.focus.ring).toBe(xr.color.primary.bg);
        expect(xr.color.text.error).toMatch(/^#[0-9a-f]{6}$/i);
        expect(xr.color.scrim.bg).toBe('rgba(0, 0, 0, 0.6)');
    });

    it('parses the shadow into numeric parts and mirrors leaves in flat', () => {
        expect(xr.shadow.popup).toMatchObject({ x: 0, y: 4, blur: 16, spread: 0 });
        expect(xr.shadow.popup.css).toContain('rgba(0, 0, 0, 0.5)');
        expect(xr.flat['size.radius.md']).toBe(8);
        expect(xr.flat['color.text.error']).toBe(xr.color.text.error);
        expect(xr.flat['motion.duration.fast']).toBe(150);
        for (const [path, value] of Object.entries(xr.flat)) {
            expect(Array.isArray(value) ? value.every((v) => typeof v === 'string') : typeof value !== 'object', path).toBe(true);
            expect(String(value), path).not.toContain('{');
            expect(String(value), path).not.toMatch(/px$/);
        }
    });
});

describe('xr filled icons', () => {
    it('enumerates every icon export, keyed by kebab name', () => {
        const { icons: xrIcons } = buildXrIcons(icons);
        const expected = Object.keys(icons).filter((k) => k.endsWith('Icon'));
        expect(Object.keys(xrIcons)).toHaveLength(expected.length);
        expect(xrIcons.play).toMatchObject({ exportName: 'playIcon', viewBox: icons.playIcon.viewBox, fillOnly: true });
        expect(xrIcons['chevron-down'].filledSvg).toBe('icons/chevron-down-filled.svg');
        expect(xrIcons['circled-info'].tight).toBe(true);
    });

    it('auto-includes an icon it has never seen (the state-icon case)', () => {
        const fake = {
            loaderPlayIcon: { viewBox: '0 0 24 24', paths: [{ d: 'M4 4h16v16H4z' }] },
            queueIcon: { viewBox: '0 0 24 24', paths: [{ d: 'M4 6h16', stroke: { width: 2, round: true } }] },
            Icon: () => null,
            somethingElse: { paths: [] },
        };
        const { icons: xrIcons } = buildXrIcons(fake);
        expect(Object.keys(xrIcons).sort()).toEqual(['loader-play', 'queue']);
        expect(xrIcons.queue.fillOnly).toBe(true);
        expect(xrIcons.queue.paths[0].d).toMatch(/Z$/);
    });

    it('converts stroked icons to filled paths with no stroke left', () => {
        for (const name of ['checkIcon', 'powerIcon', 'qrCodeIcon', 'undoIcon']) {
            const { paths, fillOnly } = filledIcon(icons[name]);
            expect(fillOnly, name).toBe(true);
            expect(paths.every((p) => !p.stroke), name).toBe(true);
            expect(filledIconSvg(icons[name]), name).not.toContain('stroke');
        }
        // Undo's stroke passes duplicate its fill paths, so they drop instead of doubling.
        expect(filledIcon(icons.undoIcon).paths).toHaveLength(2);
    });

    it('keeps fill paths byte-identical and flags anything unconvertible', () => {
        expect(filledIcon(icons.playIcon).paths).toEqual(icons.playIcon.paths.map((p) => ({ d: p.d })));
        const weird = { viewBox: '0 0 24 24', paths: [{ d: 'M4 4R20 20', stroke: { width: 2 } }] };
        const out = filledIcon(weird);
        expect(out.fillOnly).toBe(false);
        expect(out.paths[0].stroke).toEqual({ width: 2 });
    });

    it('draws the converted check inside its viewBox', () => {
        const { paths } = filledIcon(icons.checkIcon);
        const coords = paths[0].d.match(/-?\d*\.?\d+/g).map(Number);
        const xs = coords.filter((_, i) => i % 2 === 0);
        const ys = coords.filter((_, i) => i % 2 === 1);
        expect(Math.min(...xs)).toBeGreaterThan(3);
        expect(Math.max(...xs)).toBeLessThan(21);
        expect(Math.min(...ys)).toBeGreaterThan(5);
        expect(Math.max(...ys)).toBeLessThan(19);
    });
});

describe('xr export files', () => {
    it('writes tokens, icons and filled svgs that import and parse', async () => {
        const dir = mkdtempSync(join(tmpdir(), 'grille-xr-'));
        const { tokenCount, iconCount } = writeXrExport({ tokens: tokenSource, icons, outDir: dir });
        expect(tokenCount).toBeGreaterThan(40);
        expect(iconCount).toBe(Object.keys(buildXrIcons(icons).icons).length);
        expect(readdirSync(join(dir, 'icons')).sort()).toHaveLength(iconCount);
        expect(readdirSync(join(dir, 'icons')).every((f) => f.endsWith('-filled.svg'))).toBe(true);

        const tokensJson = JSON.parse(readFileSync(join(dir, 'tokens.json'), 'utf8'));
        expect(tokensJson.size.radius.md).toBe(8);
        const iconsJson = JSON.parse(readFileSync(join(dir, 'icons.json'), 'utf8'));
        expect(iconsJson.icons.play.fillOnly).toBe(true);
        expect(iconsJson.meta.note).toContain('loader-play');

        const tokensJs = await import(pathToFileURL(join(dir, 'tokens.js')).href);
        expect(tokensJs.xrTokens.size.space.md).toBe(8);
        const iconsJs = await import(pathToFileURL(join(dir, 'icons.js')).href);
        expect(iconsJs.xrIconNames).toContain('play');
        expect(iconsJs.xrIcons.check.paths[0].d).toMatch(/Z$/);
        const indexJs = await import(pathToFileURL(join(dir, 'index.js')).href);
        expect(indexJs.xrTokens).toBeTruthy();
        expect(indexJs.xrIcons).toBeTruthy();
        expect(readFileSync(join(dir, 'tokens.d.ts'), 'utf8')).toContain('xrTokens');
        expect(readFileSync(join(dir, 'icons', 'check-filled.svg'), 'utf8')).not.toContain('stroke');
    });

    it('is reachable through package exports and the build', () => {
        for (const key of ['./xr', './xr/tokens', './xr/tokens.json', './xr/icons', './xr/icons.json', './xr/icons/*.svg']) {
            expect(pkg.exports[key], key).toBeTruthy();
        }
        expect(pkg.scripts.build).toContain('scripts/build-xr.mjs');
    });
});
