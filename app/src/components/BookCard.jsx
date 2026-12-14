const priorities = { high: 'Высокий', medium: 'Средний', low: 'Низкий' };
const genreTones = {
  'Книги для подростков': 'lilac',
  'Ужасы, мистика': 'pink',
  'Современная проза': 'mint',
  'Зарубежная литература': 'blue',
  'Исторический роман': 'yellow',
};

export default function BookCard({ book, onToggle, onEdit, onDelete }) {
  return (
    <article aria-label={book.title} className={`book-card ${book.completed ? 'is-completed' : ''}`}>
      <div className="card-top"><span className={`genre-pill ${genreTones[book.category] || 'lilac'}`}>{book.category}</span><span className={`priority-mark ${book.priority}`} title={`Приоритет: ${priorities[book.priority]}`}><span aria-hidden="true">●</span> {priorities[book.priority]}</span></div>
      <div className="book-description"><h3>{book.title}</h3><p className="author">{book.author || 'Автор не указан'}</p></div>
      <div className="card-actions"><button type="button" onClick={() => onEdit(book)} aria-label={`Редактировать «${book.title}»`}>Редактировать</button><button type="button" className="delete-action" onClick={() => onDelete(book)} aria-label={`Удалить «${book.title}»`}>Удалить</button></div>
      <label className="read-toggle"><input type="checkbox" checked={book.completed} onChange={() => onToggle(book.id)} /><span>{book.completed ? 'Прочитано' : 'Отметить прочитанной'}</span></label>
    </article>
  );
}
