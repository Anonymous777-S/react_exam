export function SearchBar({ nameInput, status, onNameChange, onStatusChange, onSubmit, disabled }) {
  function handleSubmit(event) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={nameInput}
        onChange={(e) => onNameChange(e.target.value)}
        placeholder="Пошук за ім'ям..."
        aria-label="Пошук персонажа за ім'ям"
        disabled={disabled}
      />

      <select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        aria-label="Фільтр за статусом"
        disabled={disabled}
      >
        <option value="all">Усі</option>
        <option value="alive">Живі</option>
        <option value="dead">Мертві</option>
        <option value="unknown">Невідомо</option>
      </select>

      <button type="submit" disabled={disabled}>
        Знайти
      </button>
    </form>
  );
}
