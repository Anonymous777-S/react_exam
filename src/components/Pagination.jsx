import { getPageRange } from '../utils/getPageRange.js';

export function Pagination({ page, totalPages, onPageChange, disabled }) {
  if (totalPages <= 1) return null;

  const pages = getPageRange(page, totalPages);

  return (
    <nav className="pagination" aria-label="Пагінація">
      <button type="button" onClick={() => onPageChange(page - 1)} disabled={disabled || page <= 1}>
        Назад
      </button>

      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onPageChange(p)}
          disabled={disabled}
          aria-current={p === page ? 'page' : undefined}
        >
          {p}
        </button>
      ))}

      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={disabled || page >= totalPages}
      >
        Вперед
      </button>
    </nav>
  );
}
