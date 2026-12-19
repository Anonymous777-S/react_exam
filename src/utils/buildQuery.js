export function buildQuery({ page = 1, name = '', status = '' } = {}) {
  const params = new URLSearchParams();

  if (page > 0) params.set('page', String(page));
  if (name.trim()) params.set('name', name.trim());
  if (status && status !== 'all') params.set('status', status);

  return params.toString();
}
