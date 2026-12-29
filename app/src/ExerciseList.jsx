import { useState } from 'react';

function Card({ item }) {
  const [open, setOpen] = useState(false);
  const isVideo = /\.(mp4|webm)$/i.test(item.animationUrl || '');
  return (
    <article className="card">
      <button className="card-head" aria-expanded={open} onClick={() => setOpen(!open)}>
        <strong>{item.title}</strong>
        <span>{item.duration || item.reps}</span>
      </button>
      <p>{item.description}</p>
      {open && (
        <div>
          {item.animationUrl && (isVideo
            ? <video src={item.animationUrl} autoPlay loop muted playsInline />
            : <img src={item.animationUrl} alt={item.title} />)}
          <ol>{item.steps?.map((s, i) => <li key={i}>{s}</li>)}</ol>
          {item.duration && item.reps && <p>Повторы: {item.reps}</p>}
          {item.tips?.map((t, i) => <p className="tip" key={i}>{t}</p>)}
        </div>
      )}
    </article>
  );
}

export default function ExerciseList({ items }) {
  if (!items.length) return (
    <div className="empty">
      <div className="orbit"><i /><i /><b /></div>
      <h2>Упражнения скоро появятся</h2>
      <p>Здесь будут анимации, шаги и советы.</p>
    </div>
  );
  return items.map((item) => <Card key={item.id} item={item} />);
}
