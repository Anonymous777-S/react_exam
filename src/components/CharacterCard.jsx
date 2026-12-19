import { formatStatus } from '../utils/formatStatus.js';

export function CharacterCard({ character }) {
  return (
    <article className="card">
      <img src={character.image} alt={character.name} loading="lazy" />
      <div className="card-body">
        <h2>{character.name}</h2>
        <p>Статус: {formatStatus(character.status)}</p>
        <p>Вид: {character.species}</p>
      </div>
    </article>
  );
}
