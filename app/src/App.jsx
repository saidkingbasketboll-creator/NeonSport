import { useEffect, useState } from 'react';
import { sections } from './data.js';
import ExerciseList from './ExerciseList.jsx';

const Ball = () => (
  <svg viewBox="0 0 32 32" fill="none" stroke="#ff8a1f" strokeWidth="2" aria-hidden="true">
    <circle cx="16" cy="16" r="13" />
    <path d="M3 16h26M16 3v26M7 7c8 5 8 13 0 18M25 7c-8 5-8 13 0 18" />
  </svg>
);

export default function App() {
  const [splash, setSplash] = useState(true);
  const [active, setActive] = useState(0);
  const [subs, setSubs] = useState([0, 0]);

  useEffect(() => {
    const t = setTimeout(() => setSplash(false), 2400);
    return () => clearTimeout(t);
  }, []);

  if (splash) return (
    <div className="splash" onClick={() => setSplash(false)}>
      <img src="./splash.gif" alt="" />
      <h1>NeonSport</h1>
    </div>
  );

  const section = sections[active];
  const current = subs[active];
  const tab = section.tabs[current];

  return (
    <div className="app" style={{ '--accent': section.color }}>
      <header>
        <div><h1>NeonSport</h1><p>{section.title}</p></div>
        <img src="./splash.gif" alt="" />
      </header>
      <div className="segments" style={{ '--n': section.tabs.length, '--i': current }}>
        <span className="pill" />
        {section.tabs.map((t, i) => (
          <button key={t.id} aria-pressed={i === current}
            onClick={() => setSubs(subs.map((v, k) => (k === active ? i : v)))}>{t.title}</button>
        ))}
      </div>
      <main key={tab.id}><ExerciseList items={tab.exercises} /></main>
      <nav>
        {sections.map((s, i) => (
          <button key={s.id} style={{ '--c': s.color }} aria-pressed={i === active} onClick={() => setActive(i)}>
            {s.id === 'health' ? <img src="./icon.png" alt="" /> : <Ball />}
            {s.title}
          </button>
        ))}
      </nav>
    </div>
  );
}
