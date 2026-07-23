import { translateGender, translateSpecies } from '../utils/characterLabels'
import StatusBadge from './StatusBadge'

function DetailItem({ label, value }) {
  return (
    <div className="detail-item">
      <dt>{label}</dt>
      <dd>{value || 'No especificado'}</dd>
    </div>
  )
}

export default function CharacterDetail({ character, isFavorite, onBack, onFavoriteToggle }) {
  const type = character.type || 'No especificado'
  const episodeCount = Array.isArray(character.episode) ? character.episode.length : 0

  return (
    <article className="character-detail">
      <button className="back-button" type="button" onClick={onBack}>
        <span aria-hidden="true">&lt;</span> Volver a personajes
      </button>
      <div className="character-detail__layout">
        <div className="character-detail__portrait">
          <img src={character.image} alt={character.name} decoding="async" />
          <StatusBadge status={character.status} />
        </div>
        <div className="character-detail__content">
          <p className="eyebrow">Ficha interdimensional</p>
          <h1>{character.name}</h1>
          <p className="character-detail__summary">
            Un habitante del multiverso con datos archivados por la Ciudadela.
          </p>
          <dl className="detail-list">
            <DetailItem label="Especie" value={translateSpecies(character.species)} />
            <DetailItem label="Tipo" value={type} />
            <DetailItem label="Género" value={translateGender(character.gender)} />
            <DetailItem label="Origen" value={character.origin?.name} />
            <DetailItem label="Última ubicación" value={character.location?.name} />
            <DetailItem label="Episodios" value={`${episodeCount} apariciones`} />
          </dl>
          <button
            className={`button favorite-action ${isFavorite ? 'button--secondary button--saved' : 'button--primary'}`}
            type="button"
            onClick={() => onFavoriteToggle(character)}
            aria-label={isFavorite ? `Quitar a ${character.name} de favoritos` : `Agregar a ${character.name} a favoritos`}
            aria-pressed={isFavorite}
            title={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          >
            <span aria-hidden="true">{isFavorite ? '✓' : '♥'}</span>
            {isFavorite ? 'En favoritos' : 'Agregar a favoritos'}
          </button>
        </div>
      </div>
    </article>
  )
}
