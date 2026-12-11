import { useState, type CSSProperties } from 'react';
import { Button, FieldList, FieldNote, FileTrigger, Select, Slider, TextField } from './index';

const noop = () => {};

function TextFieldDemo() {
    const [text, setText] = useState('Artist');
    return <FieldList><TextField label="TextField" value={text} onChange={setText} /></FieldList>;
}

function FileTriggerDemo() {
    const [file, setFile] = useState<string | null>(null);
    return (
        <FieldList>
            <FileTrigger label="FileTrigger" accept={['.ogg']} fileName={file} onSelect={(f) => setFile(f?.name ?? null)} />
            <FieldNote>*FieldNote text.</FieldNote>
        </FieldList>
    );
}

function SelectDemo() {
    const [choice, setChoice] = useState('Vocals');
    return <FieldList><Select label="Select" options={['Vocals', 'Backing', 'Harmony']} value={choice} onChange={setChoice} /></FieldList>;
}

function SliderDemo() {
    const [level, setLevel] = useState(1);
    return <FieldList><Slider label="Slider" min={0} max={5} step={0.5} value={level} onChange={setLevel} /></FieldList>;
}

function SliderFull() {
    const [level, setLevel] = useState(2);
    return <div style={{ width: 320 }}><Slider fullWidth label="Slider" min={0} max={5} step={0.5} value={level} onChange={setLevel} onChangeEnd={noop} /></div>;
}

function TextFieldLong() {
    const [text, setText] = useState('A very long value that runs past the visible width of the input and has to scroll inside it');
    return <FieldList><TextField label="A label long enough that it may wrap beside the input" value={text} onChange={setText} /></FieldList>;
}

function FileTriggerChosen({ layout }: { layout?: 'inline' }) {
    const [file, setFile] = useState<string | null>('a-very-long-file-name-that-needs-to-be-truncated-or-wrapped.ogg');
    return <FieldList><FileTrigger label="FileTrigger" layout={layout} accept={['.ogg']} fileName={file} onSelect={(f) => setFile(f?.name ?? null)} /></FieldList>;
}

function SliderFormatted({ fullWidth }: { fullWidth?: boolean }) {
    const [gain, setGain] = useState(2);
    const slider = <Slider fullWidth={fullWidth} label="Gain" min={1} max={4} step={0.5} value={gain} onChange={setGain} formatValue={(v) => `${v}×`} />;
    return fullWidth ? <div style={{ width: 320 }}>{slider}</div> : <FieldList>{slider}</FieldList>;
}

function SliderAt({ value }: { value: number }) {
    const [level, setLevel] = useState(value);
    return <FieldList><Slider label="Slider" min={0} max={5} step={0.5} value={level} onChange={setLevel} /></FieldList>;
}

const rates = [{ id: '0', label: 'Auto' }, { id: '60', label: '60 Hz' }, { id: '120', label: '120 Hz' }];
const row: CSSProperties = { display: 'flex', alignItems: 'center', gap: 8, width: 480 };

function Toolbar() {
    const [text, setText] = useState('Front door');
    const [rate, setRate] = useState('60');
    return (
        <div style={row}>
            <TextField label="Name" value={text} onChange={setText} />
            <Select label="Refresh" options={rates} value={rate} onChange={setRate} />
            <Button>Apply</Button>
        </div>
    );
}

function Address() {
    const [text, setText] = useState('http://192.168.1.20:8080');
    return (
        <div style={row}>
            <TextField aria-label="Address" value={text} onChange={setText} />
            <Button>Copy</Button>
        </div>
    );
}

function SliderCompact() {
    const [volume, setVolume] = useState(4);
    return (
        <div style={{ ...row, width: 110 }}>
            <Slider hideLabel hideOutput compact label="Volume" min={0} max={10} value={volume} onChange={setVolume} />
        </div>
    );
}

function HiddenLabels() {
    const [rate, setRate] = useState('60');
    return (
        <div style={row}>
            <Select hideLabel label="Refresh" options={rates} value={rate} onChange={setRate} />
            <Button>Apply</Button>
        </div>
    );
}

export default {
    TextField: <TextFieldDemo />,
    'TextField, empty': <FieldList><TextField label="TextField" value="" onChange={noop} /></FieldList>,
    'TextField, long text': <TextFieldLong />,
    'TextField, disabled': <FieldList><TextField label="TextField" value="Artist" onChange={noop} isDisabled /></FieldList>,
    FileTrigger: <FileTriggerDemo />,
    'FileTrigger, file chosen': <FileTriggerChosen />,
    'FileTrigger, inline': <FileTriggerChosen layout="inline" />,
    Select: <SelectDemo />,
    'Select, long option': <FieldList><Select label="Select" options={['An option label that is much longer than the others in the list', 'Short']} value="Short" onChange={noop} /></FieldList>,
    Slider: <SliderDemo />,
    'Slider, full width': <SliderFull />,
    'Slider, full width, header gap': <div style={{ '--ui-slider-header-gap': '11.5px' } as CSSProperties}><SliderFull /></div>,
    'Slider, formatted value': <SliderFormatted />,
    'Slider, full width, formatted value': <SliderFormatted fullWidth />,
    'Slider, at minimum': <SliderAt value={0} />,
    'Slider, at maximum': <SliderAt value={5} />,
    'Standalone, toolbar row': <Toolbar />,
    'Standalone, TextField beside a Button': <Address />,
    'Standalone, Select label hidden': <HiddenLabels />,
    'Slider, compact with hidden label and value': <SliderCompact />,
};
