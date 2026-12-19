import { buildQuery } from '../utils/buildQuery.js';

const BASE_URL = 'https://rickandmortyapi.com/api';

export async function fetchCharacters({ page = 1, name = '', status = '' } = {}) {
  const query = buildQuery({ page, name, status });
  const response = await fetch(`${BASE_URL}/character?${query}`);

  if (response.status === 404) {
    return {
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    };
  }

  if (!response.ok) {
    throw new Error(`Помилка API: ${response.status}`);
  }

  return response.json();
}
