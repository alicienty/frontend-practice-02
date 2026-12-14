import { getStatistics } from '../lib/statistics.js';

export default function BookStatistics({ books }) {
  const stats = getStatistics(books);
  return (
    <section className="statistics" aria-labelledby="statistics-heading">
      <div className="shelf-heading"><div><p className="eyebrow">Истории в цифрах</p><h2 id="statistics-heading">Твой читательский ритм</h2></div><p>Вся полка, независимо от фильтров</p></div>
      <dl className="stat-cards">
        <div className="stat-card lilac"><dt>Всего книг</dt><dd>{stats.total}</dd></div>
        <div className="stat-card mint"><dt>Прочитано</dt><dd>{stats.completed}</dd></div>
        <div className="stat-card blue"><dt>Ещё впереди</dt><dd>{stats.unread}</dd></div>
        <div className="stat-card yellow"><dt>Прогресс чтения</dt><dd>{stats.percent}<span>%</span></dd></div>
      </dl>
      <div className="category-stats">
        <h3>Какие истории живут на полке</h3>
        <p className="stats-caption">Количество книг по жанрам. Полоса показывает долю жанра во всей подборке.</p>
        {stats.total === 0 ? <p className="empty-message">На полке пока нет книг. Добавь первую во вкладке «Список» — и здесь появится статистика.</p> : (
          <ul className="category-bars">{stats.categories.map((group, index) => (
            <li key={group.category}>
              <div className="category-bar-heading"><span>{group.category}</span><strong>{group.total}</strong></div>
              <div className={`category-bar-track tone-${index % 5}`} role="img" aria-label={`${group.category}: ${group.total} из ${stats.total} книг, прочитано ${group.completed}`}><span style={{ width: `${group.total / stats.total * 100}%` }} /></div>
              <p>Прочитано {group.completed} из {group.total}</p>
            </li>
          ))}</ul>
        )}
      </div>
      <p className="statistics-note">Каждая отметка «Прочитано» обновляет эти числа. Даже одна книга — уже история.</p>
    </section>
  );
}
