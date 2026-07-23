import FavoriteNote from './FavoriteNote'
import StatusBadge from './StatusBadge'
import { translateSpecies } from '../utils/characterLabels'

export default function FavoritesList({ favorites, onDelete, onExplore, onSaveNote, onViewDetail }) {
  if (!favorites.length) {
    return (
      <section className="empty-state">
        <span className="empty-state__portal" aria-hidden="true" />
        <h2>Aún no hay favoritos</h2>
        <p>Explora personajes y guarda los que merecen un lugar en tu propia dimensión.</p>
        <button className="button button--primary" type="button" onClick={onExplore}>
          Explorar personajes
        </button>
      </section>
    )
  }

  return (
    <div className="favorites-list">
      {favorites.map((favorite) => (
        <article className="favorite-item" key={favorite.id}>
          <img
            className="favorite-item__image"
            src={favorite.image}
            alt={favorite.name}
            loading="lazy"
            decoding="async"
          />
          <div className="favorite-item__overview">
            <StatusBadge status={favorite.status} />
            <h2>{favorite.name}</h2>
            <p>{translateSpecies(favorite.species)}</p>
            <button className="text-button" type="button" onClick={() => onViewDetail(favorite.id)}>
              Ver ficha <span aria-hidden="true">&gt;</span>
            </button>
          </div>
          <FavoriteNote favorite={favorite} onSave={onSaveNote} />
          <button
            className="delete-button"
            type="button"
            onClick={() => onDelete(favorite.id)}
            aria-label={`Eliminar a ${favorite.name} de favoritos`}
          >
            Eliminar
          </button>
        </article>
      ))}
    </div>
  )
}
