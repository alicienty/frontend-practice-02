const titleCollator = new Intl.Collator('ru', { sensitivity: 'base', numeric: true });
const priorityWeight = { low: 1, medium: 2, high: 3 };

export const DEFAULT_FILTERS = {
  query: '',
  category: '',
  status: 'all',
  sort: 'title-asc',
};

export function filterBooks(books, filters) {
  const query = filters.query.trim().toLocaleLowerCase('ru');
  const visible = books.filter((book) => {
    const matchesTitle = book.title.toLocaleLowerCase('ru').includes(query);
    const matchesCategory = !filters.category || book.category === filters.category;
    const matchesStatus = filters.status === 'all'
      || (filters.status === 'completed' && book.completed)
      || (filters.status === 'unread' && !book.completed);
    return matchesTitle && matchesCategory && matchesStatus;
  });

  // filter создаёт новый массив: порядок исходных записей не изменяется.
  return visible.sort((a, b) => {
    const byTitle = titleCollator.compare(a.title, b.title);
    if (filters.sort === 'title-desc') return -byTitle;
    if (filters.sort === 'priority-desc') return priorityWeight[b.priority] - priorityWeight[a.priority] || byTitle;
    if (filters.sort === 'priority-asc') return priorityWeight[a.priority] - priorityWeight[b.priority] || byTitle;
    return byTitle;
  });
}
