import { useId } from 'react';

export default function BookFilters({ categories, filters, onChange, onReset, shown, total }) {
  const id = useId();
  return (
    <div className="filters-panel" role="group" aria-label="Поиск и фильтры книг">
      <div className="filters-grid">
        <div className="field search-field">
          <label htmlFor={`${id}-search`}>Поиск по названию</label>
          <input id={`${id}-search`} type="search" value={filters.query} onChange={(event) => onChange('query', event.target.value)} placeholder="Какую историю ищем?" />
        </div>
        <div className="field">
          <label htmlFor={`${id}-category`}>Фильтр по жанру</label>
          <select id={`${id}-category`} value={filters.category} onChange={(event) => onChange('category', event.target.value)}>
            <option value="">Все жанры</option>
            {categories.map((category) => <option key={category}>{category}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor={`${id}-status`}>Статус чтения</label>
          <select id={`${id}-status`} value={filters.status} onChange={(event) => onChange('status', event.target.value)}>
            <option value="all">Все книги</option>
            <option value="unread">Ещё не прочитано</option>
            <option value="completed">Прочитано</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor={`${id}-sort`}>Сортировка</label>
          <select id={`${id}-sort`} value={filters.sort} onChange={(event) => onChange('sort', event.target.value)}>
            <option value="title-asc">Название: А → Я</option>
            <option value="title-desc">Название: Я → А</option>
            <option value="priority-desc">Сначала высокий приоритет</option>
            <option value="priority-asc">Сначала низкий приоритет</option>
          </select>
        </div>
      </div>
      <div className="filters-bottom"><p className="filter-results" role="status">Показано {shown} из {total}</p><button className="reset-filters" type="button" onClick={onReset}>Сбросить фильтры</button></div>
    </div>
  );
}
