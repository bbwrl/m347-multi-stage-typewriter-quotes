'use client';

import { useEffect, useRef, useState } from 'react';
import { quotes } from '../lib/quotes';

// Geschwindigkeiten (in Millisekunden) – bei Bedarf anpassen.
const TYPING_SPEED = 60; // pro Buchstabe schreiben
const DELETING_SPEED = 25; // pro Buchstabe löschen
const PAUSE_AFTER_TYPING = 2500; // wie lange die fertige Quote stehen bleibt
const PAUSE_AFTER_DELETING = 400; // kurze Pause vor der nächsten Quote

export default function Home() {
  const [index, setIndex] = useState(0); // welche Quote (Round Robin)
  const [text, setText] = useState(''); // aktuell sichtbarer Text
  const [phase, setPhase] = useState('typing'); // 'typing' | 'pausing' | 'deleting'
  const timer = useRef(null);

  const current = quotes[index];

  useEffect(() => {
    if (phase === 'typing') {
      if (text.length < current.text.length) {
        timer.current = setTimeout(() => {
          setText(current.text.slice(0, text.length + 1));
        }, TYPING_SPEED);
      } else {
        timer.current = setTimeout(() => setPhase('deleting'), PAUSE_AFTER_TYPING);
      }
    } else if (phase === 'deleting') {
      if (text.length > 0) {
        timer.current = setTimeout(() => {
          setText(current.text.slice(0, text.length - 1));
        }, DELETING_SPEED);
      } else {
        timer.current = setTimeout(() => {
          // nächste Quote, am Ende wieder von vorne (Round Robin)
          setIndex((i) => (i + 1) % quotes.length);
          setPhase('typing');
        }, PAUSE_AFTER_DELETING);
      }
    }

    return () => clearTimeout(timer.current);
  }, [text, phase, current.text]);

  return (
    <main className="screen">
      <p className="quote">
        {text}
        <span className="cursor">|</span>
      </p>
      <p className="author">
        {text.length === current.text.length ? `— ${current.author}` : ''}
      </p>
    </main>
  );
}
