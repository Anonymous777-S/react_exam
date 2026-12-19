export function getPageRange(currentPage, totalPages, delta = 2) {
  const total = Math.max(0, Number(totalPages) || 0);
  if (total === 0) return [];

  const current = Math.min(Math.max(1, Number(currentPage) || 1), total);
  const start = Math.max(1, current - delta);
  const end = Math.min(total, current + delta);

  const pages = [];
  for (let page = start; page <= end; page += 1) {
    pages.push(page);
  }
  return pages;
}
