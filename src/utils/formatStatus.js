const STATUS_MAP = {
  Alive: 'Живий',
  Dead: 'Мертвий',
  unknown: 'Невідомо',
};

export function formatStatus(status) {
  return STATUS_MAP[status] ?? 'Невідомо';
}
