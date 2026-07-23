import FavoritesList from '../components/FavoritesList'

export default function FavoritesPage({ favorites, onDelete, onExplore, onSaveNote, onViewDetail }) {
  function handleDelete(characterId) {
    const favorite = favorites.find((item) => item.id === characterId)

    if (favorite && window.confirm(`¿Eliminar a ${favorite.name} de tus favoritos?`)) {
      onDelete(characterId)
    }
  }

  return (
    <section className="favorites-page" aria-labelledby="favorites-title">
      <div className="favorites-page__heading">
        <p className="eyebrow">Tu colección interdimensional</p>
        <h1 id="favorites-title">Mis favoritos</h1>
        <p>
          {favorites.length
            ? `${favorites.length} personaje${favorites.length === 1 ? '' : 's'} guardado${favorites.length === 1 ? '' : 's'} en esta dimensión.`
            : 'Tu lista personal está lista para recibir nuevos descubrimientos.'}
        </p>
      </div>
      <FavoritesList
        favorites={favorites}
        onDelete={handleDelete}
        onExplore={onExplore}
        onSaveNote={onSaveNote}
        onViewDetail={onViewDetail}
      />
    </section>
  )
}
