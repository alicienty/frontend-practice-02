export default function ReadingProgress({ total, completed }) {
  const percent = total ? Math.round(completed / total * 100) : 0;
  return (
    <section className="reading-progress" aria-label="Прогресс чтения">
      <div><p className="eyebrow">В своём ритме</p><p className="progress-text"><strong>{completed} из {total}</strong> книг прочитано</p></div>
      <div className="progress-visual"><span>{percent}%</span><progress max={100} value={percent} aria-label={`Прочитано ${percent}% книг`} /></div>
    </section>
  );
}
