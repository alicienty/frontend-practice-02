export const STORAGE_KEY = 'tracker-items';

export function isBook(value) {
  return value && typeof value.id === 'string' && value.id.length > 0
    && typeof value.title === 'string' && value.title.trim().length > 0
    && typeof value.author === 'string'
    && typeof value.category === 'string' && value.category.length > 0
    && ['low', 'medium', 'high'].includes(value.priority)
    && typeof value.completed === 'boolean';
}

export function loadBooks(fallback) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return { items: fallback, warning: '' };
    const items = JSON.parse(raw);
    if (!Array.isArray(items) || !items.every(isBook) || new Set(items.map((book) => book.id)).size !== items.length) {
      throw new Error('Invalid stored data');
    }
    return { items, warning: '' };
  } catch {
    return { items: fallback, warning: 'Не удалось прочитать сохранённую полку. Показана начальная подборка. Новые изменения попробуем сохранить заново.' };
  }
}
