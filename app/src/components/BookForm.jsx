import { useEffect, useId, useRef, useState } from 'react';

export default function BookForm({ categories, onSave, book = null, onCancel }) {
  const id = useId();
  const titleRef = useRef(null);
  const [title, setTitle] = useState(book?.title ?? '');
  const [author, setAuthor] = useState(book?.author ?? '');
  const [category, setCategory] = useState(book?.category ?? categories[0]);
  const [priority, setPriority] = useState(book?.priority ?? 'medium');
  const [error, setError] = useState('');

  useEffect(() => { if (book) titleRef.current.focus(); }, [book]);

  function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) {
      setError('Напиши название книги — хотя бы один символ.');
      titleRef.current.focus();
      return;
    }
    onSave({ title: title.trim(), author: author.trim(), category, priority });
    setTitle('');
    setAuthor('');
    setError('');
    titleRef.current.focus();
  }

  return (
    <section className="add-panel" aria-labelledby={`${id}-heading`}>
      <div className="panel-heading">
        <div><p className="eyebrow">{book ? 'На твоей полке' : 'Следующая история'}</p><h2 id={`${id}-heading`}>{book ? 'Редактировать книгу' : 'Что хочется прочитать?'}</h2></div>
        <span className="panel-note">{book ? 'Меняй планы, сохраняй истории' : 'Пусть хорошие книги не теряются'}</span>
      </div>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="field title-field">
            <label htmlFor={`${id}-title`}>Название <span aria-hidden="true">*</span></label>
            <input id={`${id}-title`} ref={titleRef} value={title} onChange={(e) => { setTitle(e.target.value); if (error) setError(''); }} placeholder="Например, Норвежский лес" maxLength={200} required aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} />
          </div>
          <div className="field">
            <label htmlFor={`${id}-author`}>Автор <span className="optional">необязательно</span></label>
            <input id={`${id}-author`} value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Имя автора" maxLength={160} />
          </div>
          <div className="field">
            <label htmlFor={`${id}-category`}>Жанр</label>
            <select id={`${id}-category`} value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((item) => <option key={item}>{item}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor={`${id}-priority`}>Приоритет</label>
            <select id={`${id}-priority`} value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="low">Низкий</option><option value="medium">Средний</option><option value="high">Высокий</option>
            </select>
          </div>
        </div>
        <div className="form-bottom"><span className="required-note">* Обязательное поле</span><div className="form-actions">{book && <button className="secondary-button" type="button" onClick={onCancel}>Отменить</button>}<button className="primary-button" type="submit">{book ? 'Сохранить изменения' : '＋ Добавить на полку'}</button></div></div>
        {error && <p className="error" id={`${id}-error`} role="alert">{error}</p>}
      </form>
    </section>
  );
}
