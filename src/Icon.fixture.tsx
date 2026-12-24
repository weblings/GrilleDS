import './styles/ui.css';
import { Button, Icon, MessageRow } from './index';
import * as icons from './icons';
import type { IconData } from './icons';

const all = Object.entries(icons).filter((entry): entry is [string, IconData] => 'viewBox' in entry[1]);
const sizes = ['md', 'sm'] as const;

// Every icon at each size, then on each button variant and size.
function Catalog() {
    return (
        <>
            {sizes.map((size) => (
                <div key={size} style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginBottom: 16 }}>
                    {all.map(([name, icon]) => (
                        <div key={name} title={name} style={{ outline: '1px dashed #8886' }}>
                            <Icon icon={icon} size={size} />
                        </div>
                    ))}
                </div>
            ))}
        </>
    );
}

function OnButtons() {
    return (
        <>
            {(['secondary', 'primary'] as const).flatMap((variant) => sizes.map((size) => (
                <div key={`${variant}-${size}`} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                    {all.map(([name, icon]) => (
                        <Button key={name} icon variant={variant} size={size} aria-label={name}>
                            <Icon icon={icon} size={size} />
                        </Button>
                    ))}
                </div>
            )))}
        </>
    );
}

// The dot beside a label, as Aurora marks unsaved items.
function DotBesideLabel() {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>Unsaved effect</span>
            <Icon icon={icons.dotIcon} size="sm" />
        </div>
    );
}

// The grip on a draggable row, at both sizes, as Aurora's controls panel uses it.
function GripOnRow() {
    return (
        <>
            {sizes.map((size) => (
                <div key={size} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <Icon icon={icons.gripIcon} size={size} />
                    <span>Drag this row ({size})</span>
                </div>
            ))}
        </>
    );
}

// Left and right arrows side by side, to check the mirrored path data.
function ArrowPair() {
    return (
        <div style={{ display: 'flex', gap: 16 }}>
            {[icons.arrowLeftIcon, icons.arrowRightIcon].map((icon, i) => (
                <div key={i} style={{ outline: '1px dashed #8886' }}>
                    <Icon icon={icon} />
                </div>
            ))}
        </div>
    );
}

// Tight Zest icons against add, search and the padded copy, qrCode, repeatOn and live, beside text at three sizes, in buttons and as a MessageRow mark.
const sized = [
    ['add', icons.addIcon],
    ['search', icons.searchIcon],
    ['copy', icons.copyIcon],
    ['qrCode', icons.qrCodeIcon],
    ['circledInfo', icons.circledInfoIcon],
    ['circledExclamation', icons.circledExclamationIcon],
    ['warning', icons.warningIcon],
    ['squareChat', icons.squareChatIcon],
    ['repeatOn', icons.repeatOnIcon],
    ['live', icons.liveIcon],
] as const;

function BesideText() {
    return (
        <div style={{ display: 'grid', gap: 8 }}>
            {[12, 13, 15].map((px) => (
                <div key={px} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: px }}>
                    {sized.map(([name, icon]) => (
                        <span key={name} style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Icon icon={icon} />
                            <span>{name} {px}px</span>
                        </span>
                    ))}
                </div>
            ))}
        </div>
    );
}

function InButtons() {
    return (
        <div style={{ display: 'grid', gap: 8 }}>
            <div style={{ display: 'flex', gap: 8 }}>
                {sized.map(([name, icon]) => (
                    <Button key={name}><Icon icon={icon} />{name}</Button>
                ))}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
                {sized.map(([name, icon]) => (
                    <Button key={name} icon aria-label={name}><Icon icon={icon} /></Button>
                ))}
            </div>
        </div>
    );
}

function AsMessageMark() {
    return (
        <div style={{ display: 'grid', gap: 8, maxWidth: 360 }}>
            {sized.slice(3).map(([name, icon]) => (
                <MessageRow key={name} icon={icon} message={`Mark: ${name}`} />
            ))}
            <MessageRow tone="error" message="Default error mark" />
            <MessageRow message="Default notice mark" />
        </div>
    );
}


// State glyphs: loader-play, queue, sort both ways, retry and the loop toggle, each beside its
// filled (XR) variant where the drawing is stroked or composite.
const stateIcons = [
    ['loaderPlay', icons.loaderPlayIcon],
    ['loaderPlayFilled', icons.loaderPlayFilledIcon],
    ['queueList', icons.queueListIcon],
    ['queueListFilled', icons.queueListFilledIcon],
    ['sortAscending', icons.sortAscendingIcon],
    ['sortAscendingFilled', icons.sortAscendingFilledIcon],
    ['sortDescending', icons.sortDescendingIcon],
    ['sortDescendingFilled', icons.sortDescendingFilledIcon],
    ['retry', icons.retryIcon],
    ['refresh', icons.refreshIcon],
    ['repeatSquare', icons.repeatSquareIcon],
    ['repeatOn', icons.repeatOnIcon],
] as const;

function StateIcons() {
    return (
        <div style={{ display: 'grid', gap: 8 }}>
            {stateIcons.map(([name, icon]) => (
                <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 13 }}>
                    <span style={{ outline: '1px dashed #8886', display: 'inline-flex' }}><Icon icon={icon} /></span>
                    <span style={{ outline: '1px dashed #8886', display: 'inline-flex' }}><Icon icon={icon} size="sm" /></span>
                    <Button icon size="sm" variant="ghost" aria-label={name}><Icon icon={icon} size="sm" /></Button>
                    <span>{name}</span>
                </div>
            ))}
        </div>
    );
}

export default {
    'state icons': <StateIcons />,
    all: <Catalog />,
    'on buttons': <OnButtons />,
    'beside 12, 13 and 15px text': <BesideText />,
    'in buttons': <InButtons />,
    'as a message mark': <AsMessageMark />,
    'dot beside label': <DotBesideLabel />,
    'grip on a row': <GripOnRow />,
    'arrow left and right': <ArrowPair />,
    labelled: <Icon icon={icons.warningIcon} label="Warning" />,
};
