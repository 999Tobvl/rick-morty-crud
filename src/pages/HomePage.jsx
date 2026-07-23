import { useDeferredValue, useState } from 'react'
import CharacterGrid from '../components/CharacterGrid'
import ErrorMessage from '../components/ErrorMessage'
import Spinner from '../components/Spinner'
import { useCharacters } from '../hooks/useCharacters'

const STATUS_FILTERS = [
  { label: 'Todos', value: 'all' },
  { label: 'Vivos', value: 'Alive' },
  { label: 'Muertos', value: 'Dead' },
  { label: 'Desconocidos', value: 'unknown' },
]

export default function HomePage({ favoriteCount, isFavorite, onDetail, onFavoriteToggle }) {
  const { characters, error, hasNextPage, isLoading, isLoadingMore, loadMore, retry } = useCharacters()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const deferredSearchTerm = useDeferredValue(searchTerm)
  const normalizedSearch = deferredSearchTerm.trim().toLowerCase()
  const filteredCharacters = characters.filter((character) => {
    const matchesSearch = character.name.toLowerCase().includes(normalizedSearch)
    const matchesStatus = statusFilter === 'all' || character.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <>
      <section className="hero-section">
        <div className="hero-section__copy">
          <p className="eyebrow">Dimensión C-137 / Archivo de personajes</p>
          <h1>
            Explora el <span>multiverso.</span>
          </h1>
          <p className="hero-section__text">
            Descubre personajes, consulta sus expedientes y conserva tus hallazgos favoritos.
          </p>
        </div>
        <div className="portal-orbit" aria-hidden="true">
          <span className="portal-orbit__ring portal-orbit__ring--one" />
          <span className="portal-orbit__ring portal-orbit__ring--two" />
          <span className="portal-orbit__core" />
        </div>
        <div className="hero-section__stats">
          <div>
            <strong>{characters.length}</strong>
            <span>explorados</span>
          </div>
          <div>
            <strong>{favoriteCount}</strong>
            <span>guardados</span>
          </div>
        </div>
      </section>

      <section className="catalog-section" aria-labelledby="catalog-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Directorio universal</p>
            <h2 id="catalog-title">Personajes</h2>
          </div>
          <p className="result-count" aria-live="polite">
            {filteredCharacters.length} resultado{filteredCharacters.length === 1 ? '' : 's'}
          </p>
        </div>

        <div className="filters" aria-label="Filtros de personajes">
          <label className="search-field" htmlFor="character-search">
            <span className="sr-only">Buscar personaje por nombre</span>
            <input
              id="character-search"
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Buscar personaje..."
            />
          </label>
          <div className="filter-bar" role="group" aria-label="Filtrar personajes por estado">
            {STATUS_FILTERS.map((filter) => (
              <button
                className={`filter-button ${statusFilter === filter.value ? 'filter-button--active' : ''}`}
                type="button"
                key={filter.value}
                onClick={() => setStatusFilter(filter.value)}
                aria-pressed={statusFilter === filter.value}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {isLoading && <Spinner />}
        {!isLoading && error && !characters.length && <ErrorMessage message={error} onRetry={retry} />}
        {!isLoading && characters.length > 0 && (
          <>
            {filteredCharacters.length > 0 ? (
              <CharacterGrid
                characters={filteredCharacters}
                isFavorite={isFavorite}
                onDetail={onDetail}
                onFavoriteToggle={onFavoriteToggle}
              />
            ) : (
              <section className="empty-state empty-state--compact">
                <h2>No encontramos personajes</h2>
                <p>Prueba con otro nombre o cambia el estado seleccionado.</p>
              </section>
            )}
            {error && <ErrorMessage message={error} onRetry={retry} />}
            {hasNextPage && (
              <div className="load-more">
                <button
                  className="button button--primary"
                  type="button"
                  onClick={loadMore}
                  disabled={isLoadingMore}
                >
                  {isLoadingMore ? 'Abriendo portal...' : 'Ver más personajes'}
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </>
  )
}
