// XR export for spatial (pmndrs/uikit-style) consumers: design tokens as plain numbers and strings,
// and every icon as a filled-path variant, so neither needs CSS parsing or stroke support.
// Icons are enumerated from the built package exports, never listed by hand: an icon added under
// src/icons (including state icons such as loader-play, queue, sort, retry and loop when they land)
// appears here on the next build with no list to update.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { iconFileName } from './icon-svg.mjs';

// --- Tokens -------------------------------------------------------------------------------------

// Walks DTCG tokens, inheriting $type, resolving {path.to.token} references to their leaf value.
function leaves(source) {
    const out = new Map();
    const walk = (node, path, type) => {
        const t = node.$type ?? type;
        if ('$value' in node) {
            out.set(path.join('.'), { type: t, value: node.$value });
            return;
        }
        for (const [key, child] of Object.entries(node)) {
            if (!key.startsWith('$')) walk(child, [...path, key], t);
        }
    };
    walk(source, [], undefined);
    const resolve = (value, seen = new Set()) => {
        if (typeof value !== 'string') return value;
        const ref = value.match(/^\{([^}]+)\}$/);
        if (!ref) return value;
        if (seen.has(ref[1]) || !out.has(ref[1])) throw new Error(`xr tokens: cannot resolve reference ${value}`);
        seen.add(ref[1]);
        return resolve(out.get(ref[1]).value, seen);
    };
    for (const leaf of out.values()) leaf.value = resolve(leaf.value);
    return out;
}

function shadowParts(css) {
    const m = String(css).match(/^(-?[\d.]+)(?:px)?\s+(-?[\d.]+)(?:px)?\s+([\d.]+)(?:px)?(?:\s+(-?[\d.]+)(?:px)?)?\s+(.+)$/);
    if (!m) return { css };
    return { css, x: Number(m[1]), y: Number(m[2]), blur: Number(m[3]), spread: Number(m[4] ?? 0), color: m[5] };
}

// Dimensions stay numbers (px at 1x), durations become milliseconds, colours stay hex/rgba strings,
// references are resolved, and shadow gains numeric parts. `flat` is the same leaves by dotted path.
export function buildXrTokens(source) {
    const tokens = {
        meta: {
            source: 'tokens/tokens.json',
            unit: 'px at 1x; scale the whole panel, not individual values',
            durationUnit: 'ms',
        },
    };
    const flat = {};
    for (const [path, { type, value }] of leaves(source)) {
        let v = value;
        if (type === 'duration') v = Math.round(parseFloat(value) * (String(value).endsWith('ms') ? 1 : 1000));
        if (type === 'shadow') v = shadowParts(value);
        const parts = path.split('.');
        let node = tokens;
        for (const part of parts.slice(0, -1)) node = node[part] ??= {};
        node[parts.at(-1)] = v;
        flat[path] = type === 'shadow' ? v.css : v;
    }
    tokens.flat = flat;
    return tokens;
}

// --- Filled icons -------------------------------------------------------------------------------

const num = (n) => String(Math.round(n * 1000) / 1000);

// Flattens an SVG path (lines, curves, arcs) to polylines, one per subpath. Returns null on a
// command it does not know, so the caller can fall back to keeping the stroke.
export function flattenPath(d) {
    const tokens = d.match(/[MmLlHhVvCcSsQqTtAaZz]|-?\d*\.?\d+(?:e[-+]?\d+)?/g);
    if (!tokens || tokens.join('').replace(/[\s,]/g, '') !== d.replace(/[\s,]/g, '')) return null;
    const subpaths = [];
    let pts = null;
    let closed = false;
    let x = 0, y = 0, startX = 0, startY = 0;
    let prevCmd = '';
    let prevCtrl = null;
    let i = 0;
    const next = () => Number(tokens[i++]);
    const hasNum = () => i < tokens.length && !/^[A-Za-z]$/.test(tokens[i]);
    const push = (px, py) => { pts?.push([px, py]); x = px; y = py; };
    const finish = () => { if (pts?.length) subpaths.push({ points: pts, closed }); pts = null; closed = false; };
    const cubic = (x1, y1, x2, y2, x3, y3) => {
        const [x0, y0] = [x, y];
        for (let s = 1; s <= 20; s++) {
            const t = s / 20, u = 1 - t;
            push(u ** 3 * x0 + 3 * u * u * t * x1 + 3 * u * t * t * x2 + t ** 3 * x3,
                u ** 3 * y0 + 3 * u * u * t * y1 + 3 * u * t * t * y2 + t ** 3 * y3);
        }
        prevCtrl = [x2, y2];
    };
    const quad = (x1, y1, x2, y2) => {
        const [x0, y0] = [x, y];
        for (let s = 1; s <= 16; s++) {
            const t = s / 16, u = 1 - t;
            push(u * u * x0 + 2 * u * t * x1 + t * t * x2, u * u * y0 + 2 * u * t * y1 + t * t * y2);
        }
        prevCtrl = [x1, y1];
    };
    const arc = (rx, ry, rot, large, sweep, x2, y2) => {
        // Endpoint-to-centre conversion (SVG 1.1 F.6.5), sampled along the sweep.
        const phi = (rot * Math.PI) / 180;
        const cosP = Math.cos(phi), sinP = Math.sin(phi);
        const dx = (x - x2) / 2, dy = (y - y2) / 2;
        const x1p = cosP * dx + sinP * dy, y1p = -sinP * dx + cosP * dy;
        rx = Math.abs(rx); ry = Math.abs(ry);
        const lambda = (x1p ** 2) / (rx ** 2) + (y1p ** 2) / (ry ** 2);
        if (lambda > 1) { rx *= Math.sqrt(lambda); ry *= Math.sqrt(lambda); }
        const numr = rx ** 2 * ry ** 2 - rx ** 2 * y1p ** 2 - ry ** 2 * x1p ** 2;
        const den = rx ** 2 * y1p ** 2 + ry ** 2 * x1p ** 2;
        const co = (large !== sweep ? 1 : -1) * Math.sqrt(Math.max(0, numr / den));
        const cxp = (co * rx * y1p) / ry, cyp = (-co * ry * x1p) / rx;
        const cx = cosP * cxp - sinP * cyp + (x + x2) / 2;
        const cy = sinP * cxp + cosP * cyp + (y + y2) / 2;
        const angle = (ux, uy, vx, vy) => {
            const a = Math.acos(Math.min(1, Math.max(-1, (ux * vx + uy * vy) / (Math.hypot(ux, uy) * Math.hypot(vx, vy)))));
            return ux * vy - uy * vx < 0 ? -a : a;
        };
        const start = angle(1, 0, (x1p - cxp) / rx, (y1p - cyp) / ry);
        let sweepAngle = angle((x1p - cxp) / rx, (y1p - cyp) / ry, (-x1p - cxp) / rx, (-y1p - cyp) / ry);
        if (!sweep && sweepAngle > 0) sweepAngle -= 2 * Math.PI;
        if (sweep && sweepAngle < 0) sweepAngle += 2 * Math.PI;
        const steps = Math.max(4, Math.ceil(Math.abs(sweepAngle) / (Math.PI / 12)));
        for (let s = 1; s <= steps; s++) {
            const a = start + (sweepAngle * s) / steps;
            const ex = rx * Math.cos(a), ey = ry * Math.sin(a);
            push(cosP * ex - sinP * ey + cx, sinP * ex + cosP * ey + cy);
        }
        prevCtrl = null;
    };

    while (i < tokens.length) {
        let cmd = tokens[i];
        if (/^[A-Za-z]$/.test(cmd)) i++;
        else cmd = prevCmd === 'M' ? 'L' : prevCmd === 'm' ? 'l' : prevCmd;
        const rel = cmd === cmd.toLowerCase();
        const at = (v, base) => (rel ? base + v : v);
        switch (cmd.toUpperCase()) {
            case 'M': {
                finish();
                pts = [];
                const mx = at(next(), x), my = at(next(), y);
                x = startX = mx; y = startY = my;
                pts.push([x, y]);
                prevCtrl = null;
                break;
            }
            case 'L': push(at(next(), x), at(next(), y)); prevCtrl = null; break;
            case 'H': push(at(next(), x), y); prevCtrl = null; break;
            case 'V': push(x, at(next(), y)); prevCtrl = null; break;
            case 'C': {
                const [x1, y1, x2, y2, x3, y3] = [at(next(), x), at(next(), y), at(next(), x), at(next(), y), at(next(), x), at(next(), y)];
                cubic(x1, y1, x2, y2, x3, y3);
                break;
            }
            case 'S': {
                const [x2, y2, x3, y3] = [at(next(), x), at(next(), y), at(next(), x), at(next(), y)];
                const [x1, y1] = prevCtrl && /[CcSs]/.test(prevCmd) ? [2 * x - prevCtrl[0], 2 * y - prevCtrl[1]] : [x, y];
                cubic(x1, y1, x2, y2, x3, y3);
                break;
            }
            case 'Q': {
                const [x1, y1, x2, y2] = [at(next(), x), at(next(), y), at(next(), x), at(next(), y)];
                quad(x1, y1, x2, y2);
                break;
            }
            case 'T': {
                const [x2, y2] = [at(next(), x), at(next(), y)];
                const [x1, y1] = prevCtrl && /[QqTt]/.test(prevCmd) ? [2 * x - prevCtrl[0], 2 * y - prevCtrl[1]] : [x, y];
                quad(x1, y1, x2, y2);
                break;
            }
            case 'A': {
                const rx = next(), ry = next(), rot = next(), large = next(), sweep = next();
                arc(rx, ry, rot, large, sweep, at(next(), x), at(next(), y));
                break;
            }
            case 'Z':
                closed = true;
                x = startX; y = startY;
                finish();
                prevCtrl = null;
                break;
            default:
                return null;
        }
        prevCmd = cmd;
        if (!hasNum() && cmd.toUpperCase() !== 'Z') {
            // A command with no arguments after it is malformed for our icons; keep going regardless.
        }
    }
    finish();
    return subpaths.length ? subpaths : null;
}

function dedupe(points) {
    return points.filter((p, i) => i === 0 || Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]) > 1e-6);
}

function capFan([cx, cy], r, from, through, to) {
    const a1 = Math.atan2(from[1] - cy, from[0] - cx);
    const a2 = Math.atan2(to[1] - cy, to[0] - cx);
    let delta = a2 - a1;
    while (delta > Math.PI) delta -= 2 * Math.PI;
    while (delta < -Math.PI) delta += 2 * Math.PI;
    const mid = a1 + delta / 2;
    if (Math.cos(mid) * through[0] + Math.sin(mid) * through[1] < 0) delta -= Math.sign(delta || 1) * 2 * Math.PI;
    const pts = [];
    for (let s = 1; s < 8; s++) {
        const a = a1 + (delta * s) / 8;
        pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    return pts;
}

// Turns one stroked polyline into a filled ribbon outline (round caps, capped miters).
function ribbon(points, width, closed) {
    let pts = dedupe(points);
    if (closed && pts.length > 1 && Math.hypot(pts[0][0] - pts.at(-1)[0], pts[0][1] - pts.at(-1)[1]) < 1e-6) pts = pts.slice(0, -1);
    if (pts.length < 2) return null;
    const half = width / 2;
    const dir = (a, b) => {
        const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
        return [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
    };
    const left = [], right = [];
    pts.forEach((p, idx) => {
        const prev = pts[idx - 1] ?? (closed ? pts.at(-1) : p);
        const nextP = pts[idx + 1] ?? (closed ? pts[0] : p);
        const d1 = dir(prev, p), d2 = dir(p, nextP);
        let nx = -(d1[1] + d2[1]), ny = d1[0] + d2[0];
        const len = Math.hypot(nx, ny);
        if (len < 1e-6) { nx = -d2[1]; ny = d2[0]; } else { nx /= len; ny /= len; }
        const cosHalf = Math.abs(nx * -d2[1] + ny * d2[0]) || 1;
        const scale = Math.min(half / cosHalf, half * 2);
        left.push([p[0] + nx * scale, p[1] + ny * scale]);
        right.push([p[0] - nx * scale, p[1] - ny * scale]);
    });
    const ring = (arr) => `M${arr.map(([px, py]) => `${num(px)} ${num(py)}`).join('L')}Z`;
    if (closed) return { d: ring(left) + ring([...right].reverse()), fillRule: 'evenodd' };
    const endDir = dir(pts.at(-2), pts.at(-1));
    const startDir = dir(pts[1], pts[0]);
    const outline = [
        ...left,
        ...capFan(pts.at(-1), half, left.at(-1), endDir, right.at(-1)),
        ...[...right].reverse(),
        ...capFan(pts[0], half, right[0], startDir, left[0]),
    ];
    return { d: ring(outline) };
}

// The filled variant of one icon: fill paths as they are, stroke paths converted to filled ribbons.
// A stroke path that duplicates a fill path (a thickening pass) is dropped. Anything unconvertible
// keeps its stroke and flips fillOnly to false, so a fill-only renderer knows to skip or substitute it.
export function filledIcon(icon) {
    const fillDs = new Set(icon.paths.filter((p) => !p.stroke).map((p) => p.d));
    const paths = [];
    let fillOnly = true;
    for (const path of icon.paths) {
        if (!path.stroke) {
            paths.push(path.fillRule ? { d: path.d, fillRule: path.fillRule } : { d: path.d });
            continue;
        }
        if (fillDs.has(path.d)) continue;
        const subpaths = flattenPath(path.d);
        const converted = subpaths?.map((s) => ribbon(s.points, path.stroke.width, s.closed));
        if (!converted || converted.some((c) => !c)) {
            fillOnly = false;
            paths.push({ d: path.d, stroke: path.stroke });
            continue;
        }
        for (const c of converted) paths.push(c.fillRule ? { d: c.d, fillRule: c.fillRule } : { d: c.d });
    }
    return { paths, fillOnly };
}

const attr = (value) => String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;');

export function filledIconSvg(icon) {
    const { paths } = filledIcon(icon);
    const body = paths.map((p) => {
        const rule = p.fillRule ? ` fill-rule="${p.fillRule}"` : '';
        const stroke = p.stroke
            ? ` fill="none" stroke="currentColor" stroke-width="${p.stroke.width}"${p.stroke.round ? ' stroke-linecap="round" stroke-linejoin="round"' : ''}`
            : '';
        return `<path d="${attr(p.d)}"${rule}${stroke}/>`;
    });
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${attr(icon.viewBox)}" fill="currentColor">${body.join('')}</svg>\n`;
}

// Enumerates every *Icon export of the built package. No hand-kept list: new icons are included.
export function buildXrIcons(iconsModule) {
    const icons = {};
    for (const [exportName, icon] of Object.entries(iconsModule)) {
        if (!exportName.endsWith('Icon') || !icon || !Array.isArray(icon.paths)) continue;
        const name = iconFileName(exportName);
        const { paths, fillOnly } = filledIcon(icon);
        icons[name] = {
            name,
            exportName,
            viewBox: icon.viewBox,
            ...(icon.tight ? { tight: true } : {}),
            filledSvg: `icons/${name}-filled.svg`,
            fillOnly,
            paths,
        };
    }
    const sorted = Object.fromEntries(Object.entries(icons).sort(([a], [b]) => a.localeCompare(b)));
    return {
        meta: {
            source: 'src/icons (enumerated from the package exports at build time)',
            note: 'State icons (loader-play, queue, sort, retry, loop) land with their own bead; when they do, they appear here automatically. fillOnly false means a path still needs stroke support.',
        },
        icons: sorted,
    };
}

// --- Writing dist/xr ------------------------------------------------------------------------------

function typeOf(value, indent = '    ') {
    if (typeof value === 'number') return 'number';
    if (typeof value === 'string') return 'string';
    if (Array.isArray(value)) return 'string[]';
    const entries = Object.entries(value).map(([k, v]) => `${indent}readonly ${JSON.stringify(k)}: ${typeOf(v, `${indent}    `)};`);
    return `{\n${entries.join('\n')}\n${indent.slice(4)}}`;
}

export function writeXrExport({ tokens: tokenSource, icons: iconsModule, outDir }) {
    const xrTokens = buildXrTokens(tokenSource);
    const xrIcons = buildXrIcons(iconsModule);
    mkdirSync(join(outDir, 'icons'), { recursive: true });

    writeFileSync(join(outDir, 'tokens.json'), `${JSON.stringify(xrTokens, null, 2)}\n`);
    writeFileSync(join(outDir, 'tokens.js'), `// Generated by scripts/build-xr.mjs from tokens/tokens.json. Do not edit.\nexport const xrTokens = ${JSON.stringify(xrTokens, null, 2)};\nexport default xrTokens;\n`);
    writeFileSync(join(outDir, 'tokens.d.ts'), `// Generated by scripts/build-xr.mjs from tokens/tokens.json. Do not edit.\nexport declare const xrTokens: ${typeOf(xrTokens)};\nexport default xrTokens;\n`);

    writeFileSync(join(outDir, 'icons.json'), `${JSON.stringify(xrIcons, null, 2)}\n`);
    writeFileSync(join(outDir, 'icons.js'), `// Generated by scripts/build-xr.mjs from src/icons. Do not edit.\nexport const xrIcons = ${JSON.stringify(xrIcons.icons, null, 2)};\nexport const xrIconNames = ${JSON.stringify(Object.keys(xrIcons.icons))};\nexport default xrIcons;\n`);
    writeFileSync(join(outDir, 'icons.d.ts'), `// Generated by scripts/build-xr.mjs from src/icons. Do not edit.
export interface XrIconPath { readonly d: string; readonly fillRule?: 'evenodd' | 'nonzero'; readonly stroke?: { readonly width: number; readonly round?: boolean } }
export interface XrIcon {
    readonly name: string;
    readonly exportName: string;
    readonly viewBox: string;
    readonly tight?: boolean;
    readonly filledSvg: string;
    readonly fillOnly: boolean;
    readonly paths: readonly XrIconPath[];
}
export declare const xrIcons: Readonly<Record<string, XrIcon>>;
export declare const xrIconNames: readonly string[];
export default xrIcons;
`);

    writeFileSync(join(outDir, 'index.js'), `// Generated by scripts/build-xr.mjs. Do not edit.\nexport { xrTokens } from './tokens.js';\nexport { xrIcons, xrIconNames } from './icons.js';\n`);
    writeFileSync(join(outDir, 'index.d.ts'), `// Generated by scripts/build-xr.mjs. Do not edit.\nexport { xrTokens } from './tokens.js';\nexport { xrIcons, xrIconNames, type XrIcon, type XrIconPath } from './icons.js';\n`);

    for (const icon of Object.values(xrIcons.icons)) {
        writeFileSync(join(outDir, icon.filledSvg), filledIconSvg(iconsModule[icon.exportName]));
    }
    return { tokenCount: Object.keys(xrTokens.flat).length, iconCount: Object.keys(xrIcons.icons).length };
}
