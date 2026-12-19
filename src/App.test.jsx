import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';
import { fetchCharacters } from './api/characters.js';

vi.mock('./api/characters.js', () => ({
  fetchCharacters: vi.fn(),
}));

const makeCharacter = (id, name, status = 'Alive', species = 'Human') => ({
  id,
  name,
  status,
  species,
  image: `https://example.com/${id}.png`,
});

describe('App (компонентні тести)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('показує індикатор завантаження, а після відповіді — картки персонажів', async () => {
    let resolveFetch;
    fetchCharacters.mockReturnValueOnce(
      new Promise((resolve) => {
        resolveFetch = resolve;
      })
    );

    render(<App />);
    expect(screen.getByText(/завантаження/i)).toBeInTheDocument();

    resolveFetch({
      info: { count: 2, pages: 1, next: null, prev: null },
      results: [makeCharacter(1, 'Rick Sanchez'), makeCharacter(2, 'Morty Smith')],
    });

    const cards = await screen.findAllByRole('article');
    expect(cards).toHaveLength(2);
    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
  });

  it('введення в пошук і натискання "знайти" запускає запит із потрібним параметром', async () => {
    fetchCharacters
      .mockResolvedValueOnce({
        info: { count: 1, pages: 1, next: null, prev: null },
        results: [makeCharacter(1, 'Rick Sanchez')],
      })
      .mockResolvedValueOnce({
        info: { count: 1, pages: 1, next: null, prev: null },
        results: [makeCharacter(3, 'Summer Smith')],
      });

    const user = userEvent.setup();
    render(<App />);
    await screen.findByText('Rick Sanchez');

    const input = screen.getByRole('textbox', { name: /пошук персонажа/i });
    await user.type(input, 'Summer');
    await user.click(screen.getByRole('button', { name: /знайти/i }));

    await screen.findByText('Summer Smith');
    expect(fetchCharacters).toHaveBeenLastCalledWith({
      page: 1,
      name: 'Summer',
      status: 'all',
    });
  });

  it('зміна фільтра статусу оновлює список і передає статус у запит', async () => {
    fetchCharacters
      .mockResolvedValueOnce({
        info: { count: 1, pages: 1, next: null, prev: null },
        results: [makeCharacter(1, 'Rick Sanchez', 'Alive')],
      })
      .mockResolvedValueOnce({
        info: { count: 1, pages: 1, next: null, prev: null },
        results: [makeCharacter(4, 'Birdperson', 'Dead')],
      });

    const user = userEvent.setup();
    render(<App />);
    await screen.findByText('Rick Sanchez');

    const select = screen.getByRole('combobox', { name: /фільтр за статусом/i });
    await user.selectOptions(select, 'dead');

    await screen.findByText('Birdperson');
    expect(fetchCharacters).toHaveBeenLastCalledWith({
      page: 1,
      name: '',
      status: 'dead',
    });
  });

  it('"Назад" заблокована на 1-й сторінці, а клік "Вперед" перемикає сторінку', async () => {
    fetchCharacters
      .mockResolvedValueOnce({
        info: { count: 40, pages: 2, next: 'page=2', prev: null },
        results: [makeCharacter(1, 'Rick Sanchez')],
      })
      .mockResolvedValueOnce({
        info: { count: 40, pages: 2, next: null, prev: 'page=1' },
        results: [makeCharacter(21, 'Morty Smith')],
      });

    const user = userEvent.setup();
    render(<App />);
    await screen.findByText('Rick Sanchez');

    expect(screen.getByRole('button', { name: /назад/i })).toBeDisabled();

    await user.click(screen.getByRole('button', { name: /вперед/i }));
    await screen.findByText('Morty Smith');

    expect(fetchCharacters).toHaveBeenLastCalledWith({
      page: 2,
      name: '',
      status: 'all',
    });
  });

  it('порожній результат показує повідомлення Нічого не знайдено', async () => {
    fetchCharacters.mockResolvedValueOnce({
      info: { count: 0, pages: 0, next: null, prev: null },
      results: [],
    });

    render(<App />);
    expect(await screen.findByText(/нічого не знайдено/i)).toBeInTheDocument();
  });

  it('помилка мережі показує role="alert", а "Повторити" повторює запит', async () => {
    fetchCharacters
      .mockRejectedValueOnce(new Error('HTTP 500'))
      .mockResolvedValueOnce({
        info: { count: 1, pages: 1, next: null, prev: null },
        results: [makeCharacter(1, 'Rick Sanchez')],
      });

    const user = userEvent.setup();
    render(<App />);

    const alert = await screen.findByRole('alert');
    expect(alert).toHaveTextContent(/500/);

    await user.click(screen.getByRole('button', { name: /повторити/i }));
    await screen.findByText('Rick Sanchez');

    await waitFor(() => {
      expect(fetchCharacters).toHaveBeenCalledTimes(2);
    });
  });
});
