import { CharacterCard } from './CharacterCard.jsx';

export function CharacterList({ characters }) {
  return (
    <section className="grid" aria-label="Список персонажів">
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </section>
  );
}
