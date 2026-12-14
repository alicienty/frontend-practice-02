import { useEffect, useRef, useState } from 'react';
import ViewTabs from './components/ViewTabs.jsx';
import BookStatistics from './components/BookStatistics.jsx';
import BookFilters from './components/BookFilters.jsx';
import { DEFAULT_FILTERS, filterBooks } from './lib/filterBooks.js';
import DeleteDialog from './components/DeleteDialog.jsx';
import { loadBooks, STORAGE_KEY } from './lib/storage.js';
import initialBooks from './data/initialBooks.json';
import BookForm from './components/BookForm.jsx';
import BookCard from './components/BookCard.jsx';
import ReadingProgress from './components/ReadingProgress.jsx';

const baseCategories = [...new Set([...initialBooks.map((book) => book.category), 'Другое'])];

export default function App() {
  const [loaded] = useState(() => loadBooks(initialBooks));
  const [books, setBooks] = useState(loaded.items);
  const [storageWarning, setStorageWarning] = useState(loaded.warning);
  const [editing, setEditing] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [activeTab, setActiveTab] = useState('list');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const visibleBooks = filterBooks(books, filters);
  const editTrigger = useRef(null);
  const categories = [...new Set([...baseCategories, ...books.map((book) => book.category)])];

  useEffect(() => {
    // Не перезаписываем хранилище при первом открытии или ошибке чтения.
    if (books === loaded.items) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
      setStorageWarning('');
    } catch {
      setStorageWarning('Браузер не смог сохранить изменения. Пока страница открыта, они доступны, но после обновления могут исчезнуть.');
    }
  }, [books, loaded]);
  const [announcement, setAnnouncement] = useState('');
  const completed = books.filter((book) => book.completed).length;

  function changeFilter(name, value) {
    setFilters((current) => ({ ...current, [name]: value }));
  }

  function resetFilters() {
    setFilters({ ...DEFAULT_FILTERS });
  }

  function addBook(values) {
    setBooks((current) => [...current, { ...values, id: crypto.randomUUID(), completed: false }]);
    setAnnouncement(`«${values.title}» добавлена на полку.`);
  }

  function saveBook(values) {
    if (editing) {
      setBooks((current) => current.map((book) => book.id === editing.id ? { ...book, ...values } : book));
      setAnnouncement(`«${values.title}»: изменения сохранены.`);
      setEditing(null);
      requestAnimationFrame(() => editTrigger.current?.focus());
    } else addBook(values);
  }

  function startEditing(book) {
    editTrigger.current = document.activeElement;
    setEditing(book);
  }

  function cancelEditing() {
    setEditing(null);
    requestAnimationFrame(() => editTrigger.current?.focus());
  }

  function deleteBook() {
    setBooks((current) => current.filter((book) => book.id !== pendingDelete.id));
    if (editing?.id === pendingDelete.id) setEditing(null);
    setAnnouncement(`«${pendingDelete.title}» удалена с полки.`);
    setPendingDelete(null);
    requestAnimationFrame(() => document.getElementById('books-heading')?.focus());
  }

  function toggleBook(id) {
    setBooks((current) => current.map((book) => book.id === id ? { ...book, completed: !book.completed } : book));
  }

  return (
    <>
      <a className="skip-link" href="#workspace">Перейти к полке</a>
      <div className="page-shell">
        <header className="site-header"><a className="wordmark" href="#"><span className="book-symbol" aria-hidden="true">м</span> Между строк</a><span className="header-caption">Немного времени для хороших историй</span></header>
        <main>
          <div className="intro"><span className="intro-label">Твоё маленькое книжное пространство</span><h1>Моя книжная полка</h1><p>Собирай истории, к которым хочется вернуться.<br className="desktop-break" /> Читай в своём ритме и отмечай маленькие открытия.</p></div>
          <ReadingProgress total={books.length} completed={completed} />
          {storageWarning && <p className="storage-warning" role="alert">{storageWarning}</p>}
          <ViewTabs activeTab={activeTab} onChange={setActiveTab} />
          <div id="workspace" tabIndex={-1}>
          <div id="panel-list" role="tabpanel" aria-labelledby="tab-list" hidden={activeTab !== 'list'} tabIndex={0}>
          <BookForm key={editing?.id ?? 'new'} categories={categories} onSave={saveBook} book={editing} onCancel={cancelEditing} />
          <p className="announcement" role="status">{announcement}</p>
          <section id="books" aria-labelledby="books-heading">
            <div className="shelf-heading"><div><p className="eyebrow">Истории рядом</p><h2 id="books-heading" tabIndex={-1}>На моей полке <span className="count">{books.length}</span></h2></div><p>Каждой книге — своё время</p></div>
            <BookFilters categories={categories} filters={filters} onChange={changeFilter} onReset={resetFilters} shown={visibleBooks.length} total={books.length} />
            {books.length > 0 && visibleBooks.length === 0 && <div className="empty-message"><h3>Таких книг пока не нашлось</h3><p>Попробуй другое название, жанр или статус чтения.</p><button className="secondary-button" type="button" onClick={resetFilters}>Показать все книги</button></div>}
            {books.length === 0 && <p className="empty-message">На полке пока пусто. Добавь первую книгу выше.</p>}
            <div className="book-grid">{visibleBooks.map((book) => <BookCard key={book.id} book={book} onToggle={toggleBook} onEdit={startEditing} onDelete={setPendingDelete} />)}</div>
          </section>
          </div>
          <div id="panel-statistics" role="tabpanel" aria-labelledby="tab-statistics" hidden={activeTab !== 'statistics'} tabIndex={0}>
            <BookStatistics books={books} />
          </div>
          </div>
        </main>
        {pendingDelete && <DeleteDialog book={pendingDelete} onCancel={() => setPendingDelete(null)} onConfirm={deleteBook} />}
        <footer className="site-footer"><span>Между строк</span><p>Место для книг, которые ещё станут любимыми.</p></footer>
      </div>
    </>
  );
}
