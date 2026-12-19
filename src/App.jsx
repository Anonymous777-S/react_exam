import { useCallback, useEffect, useState } from 'react';
import { fetchCharacters } from './api/characters.js';
import { SearchBar } from './components/SearchBar.jsx';
import { CharacterList } from './components/CharacterList.jsx';
import { Pagination } from './components/Pagination.jsx';
import './App.css';

export default function App() {
  const [nameInput, setNameInput] = useState('');
  const [queryName, setQueryName] = useState('');
  const [status, setStatus] = useState('all');
  const [page, setPage] = useState(1);

  const [characters, setCharacters] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [reloadTick, setReloadTick] = useState(0);

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setError('');

      try {
        const data = await fetchCharacters({ page, name: queryName, status });
        if (!active) return;
        setCharacters(data.results ?? []);
        setTotalPages(data.info?.pages ?? 0);
      } catch (err) {
        if (!active) return;
        setCharacters([]);
        setTotalPages(0);
        setError(err instanceof Error ? err.message : 'Помилка мережі');
      } finally {
        if (active) setLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [page, queryName, status, reloadTick]);

  const handleSearch = useCallback(() => {
    setPage(1);
    setQueryName(nameInput);
  }, [nameInput]);

  const handleStatusChange = useCallback((nextStatus) => {
    setPage(1);
    setStatus(nextStatus);
  }, []);

  const handleRetry = useCallback(() => {
    setReloadTick((t) => t + 1);
  }, []);

  return (
    <main className="app">
      <h1>Rick and Morty</h1>

      <SearchBar
        nameInput={nameInput}
        status={status}
        onNameChange={setNameInput}
        onStatusChange={handleStatusChange}
        onSubmit={handleSearch}
        disabled={loading}
      />

      {loading && <p className="state">Завантаження...</p>}

      {!loading && error && (
        <div className="state error" role="alert">
          <p>{error}</p>
          <button type="button" onClick={handleRetry}>
            Повторити
          </button>
        </div>
      )}

      {!loading && !error && characters.length === 0 && (
        <p className="state">Нічого не знайдено</p>
      )}

      {!loading && !error && characters.length > 0 && (
        <>
          <CharacterList characters={characters} />
          <Pagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
            disabled={loading}
          />
        </>
      )}
    </main>
  );
}
