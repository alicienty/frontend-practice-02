export function getStatistics(books) {
  const completed = books.filter((book) => book.completed).length;
  const groups = new Map();
  for (const book of books) {
    const group = groups.get(book.category) ?? { category: book.category, total: 0, completed: 0 };
    group.total += 1;
    group.completed += Number(book.completed);
    groups.set(book.category, group);
  }
  return {
    total: books.length,
    completed,
    unread: books.length - completed,
    percent: books.length ? Math.round(completed / books.length * 100) : 0,
    categories: [...groups.values()].sort((a, b) => b.total - a.total || a.category.localeCompare(b.category, 'ru')),
  };
}
