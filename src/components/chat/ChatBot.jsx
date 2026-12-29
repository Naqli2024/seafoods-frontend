import { useEffect, useRef, useState } from 'react';
import { FLOWS, NUMERIC, timeNow } from './flows';
import { parse } from './parse';
import { useRecords } from './Records';
import '../../assets/styles/ChatBot.css';

const HELP = 'What would you like to record? Pick one, or type it, e.g. “Chamber 3 temp -18.5”.';
const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

export default function ChatBot({ open, onToggle }) {
  const { records, add } = useRecords();
  const [log, setLog] = useState([{ text: HELP }]);
  const [flow, setFlow] = useState(null); // { name, data }
  const [input, setInput] = useState('');
  const logRef = useRef();

  useEffect(() => { if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight; }, [log, open]);

  const say = (...messages) => setLog((l) => [...l, ...messages]);
  const field = flow && FLOWS[flow.name].fields.find(([k]) => flow.data[k] === undefined);
  const options = flow ? field?.[2] : Object.keys(FLOWS);

  // Ask for the next missing detail, or save once everything is known.
  const advance = (name, data, before) => {
    const def = FLOWS[name];
    const next = def.fields.find(([k]) => data[k] === undefined);
    if (next) {
      setFlow({ name, data });
      say(...before, { text: next[1] });
      return;
    }
    const result = def.save(data, records);
    if (result.cells) add(def.key, { cells: result.cells });
    add('feed', { text: result.feed, tone: result.tone || '', time: timeNow() });
    setFlow(null);
    say(...before, { text: result.reply + ' Anything else?' });
  };

  const handle = (raw, shown = raw) => {
    const text = raw.trim();
    if (!text) return;
    const mine = { text: shown, user: true };
    if (/^(cancel|stop|reset|menu|hi|hello)$/i.test(text)) { setFlow(null); say(mine, { text: HELP }); return; }
    if (flow) {
      let value = text;
      if (NUMERIC.includes(field[0])) {
        const m = text.replace(/,/g, '').match(/-?\d+\.?\d*/);
        if (!m) { say(mine, { text: 'Please enter a number.' }); return; }
        value = parseFloat(m[0]);
      }
      advance(flow.name, { ...flow.data, [field[0]]: value }, [mine]);
      return;
    }
    if (FLOWS[text]) { advance(text, {}, [mine]); return; }
    const found = parse(text);
    if (found) advance(found.n, found.d, [mine]);
    else say(mine, { text: "I didn't catch that. " + HELP });
  };

  const send = () => { handle(input); setInput(''); };
  const listen = () => {
    const rec = new SpeechRec();
    rec.lang = 'en-IN';
    rec.onresult = (e) => handle(e.results[0][0].transcript);
    rec.start();
  };

  return (
    <>
      <button id="cx-fab" title="Quick Entry Chat" onClick={onToggle}>💬</button>
      <div id="cx-panel" className={open ? 'open' : ''}>
        <div className="cx-head">
          <div><b>SOMS Assistant</b><small>TYPE OR PICK · FILLS THE FORMS FOR YOU</small></div>
          <button onClick={onToggle}>✕</button>
        </div>
        <div id="cx-log" ref={logRef}>
          {log.map((m, i) => <div key={i} className={'cx-m ' + (m.user ? 'cx-u' : 'cx-bot')}>{m.text}</div>)}
          <div className="cx-chips">
            {options?.map((o) => {
              const label = flow ? o : FLOWS[o].label;
              return <button key={o} onClick={() => handle(o, label)}>{label}</button>;
            })}
          </div>
        </div>
        <div className="cx-in">
          <input value={input} placeholder="e.g. Received 4200 kg vannamei at 182 from Rajan"
            onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && send()} />
          {SpeechRec && <button id="cx-mic" title="Voice" onClick={listen}>🎤</button>}
          <button onClick={send}>➤</button>
        </div>
      </div>
    </>
  );
}
