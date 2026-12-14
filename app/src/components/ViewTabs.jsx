const tabs = [{ id: 'list', label: 'Список' }, { id: 'statistics', label: 'Статистика' }];

export default function ViewTabs({ activeTab, onChange }) {
  function handleKeyDown(event, index) {
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    onChange(tabs[next].id);
    document.getElementById(`tab-${tabs[next].id}`).focus();
  }
  return (
    <div className="view-tabs" role="tablist" aria-label="Разделы книжной полки">
      {tabs.map((tab, index) => <button key={tab.id} id={`tab-${tab.id}`} type="button" role="tab" aria-selected={activeTab === tab.id} aria-controls={`panel-${tab.id}`} tabIndex={activeTab === tab.id ? 0 : -1} onClick={() => onChange(tab.id)} onKeyDown={(event) => handleKeyDown(event, index)}>{tab.label}</button>)}
    </div>
  );
}
