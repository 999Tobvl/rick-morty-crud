import { translateSpecies } from '../utils/characterLabels'
import StatusBadge from './StatusBadge'

export default function CharacterCard({ character, isFavorite, onDetail, onFavoriteToggle }) {
  return (
    <article className="character-card">
      <div className="character-card__image-wrap">
        <img
          className="character-card__image"
          src={character.image}
          alt={character.name}
          loading="lazy"
          decoding="async"
        />
        <StatusBadge status={character.status} />
        <button
          className={`favorite-button ${isFavorite ? 'favorite-button--active' : ''}`}
          type="button"
          onClick={() => onFavoriteToggle(character)}
          aria-label={isFavorite ? `Quitar a ${character.name} de favoritos` : `Agregar a ${character.name} a favoritos`}
          aria-pressed={isFavorite}
          title={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          <span className="favorite-button__icon" aria-hidden="true">{isFavorite ? '✓' : '♥'}</span>
          <span>{isFavorite ? 'En favoritos' : 'Agregar'}</span>
        </button>
      </div>
      <div className="character-card__content">
        <p className="character-card__eyebrow">{translateSpecies(character.species)}</p>
        <h3>{character.name}</h3>
        <button className="text-button" type="button" onClick={() => onDetail(character.id)}>
          Ver detalles <span aria-hidden="true">&gt;</span>
        </button>
      </div>
    </article>
  )
}
