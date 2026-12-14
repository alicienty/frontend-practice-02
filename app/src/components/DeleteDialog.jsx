import { useEffect, useId, useRef } from 'react';

export default function DeleteDialog({ book, onCancel, onConfirm }) {
  const ref = useRef(null);
  const id = useId();
  useEffect(() => {
    const dialog = ref.current;
    const previousFocus = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, []);
  return (
    <dialog ref={ref} className="delete-dialog" aria-labelledby={`${id}-title`} aria-describedby={`${id}-description`} onCancel={(event) => { event.preventDefault(); onCancel(); }}>
      <p className="eyebrow">Немного места для новых историй</p>
      <h2 id={`${id}-title`}>Убрать книгу с полки?</h2>
      <p id={`${id}-description`}>«{book.title}» будет удалена. Это действие нельзя отменить.</p>
      <div className="dialog-actions"><button className="secondary-button" type="button" autoFocus onClick={onCancel}>Оставить на полке</button><button className="danger-button" type="button" onClick={onConfirm}>Удалить книгу</button></div>
    </dialog>
  );
}
