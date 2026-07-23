import { useEffect, useState } from 'react'
import ThemeToggle from './components/ThemeToggle'
import { ThemeProvider } from './context/ThemeContext'
import { useFavorites } from './hooks/useFavorites'
import DetailPage from './pages/DetailPage'
import FavoritesPage from './pages/FavoritesPage'
import HomePage from './pages/HomePage'

function getRoute(hash) {
  const path = hash.replace(/^#/, '') || '/'
  const detailMatch = path.match(/^\/character\/(\d+)$/)

  if (path === '/favorites') {
    return { page: 'favorites' }
  }

  if (detailMatch) {
    return { page: 'detail', characterId: Number(detailMatch[1]) }
  }

  return { page: 'home' }
}

function AppContent() {
  const [route, setRoute] = useState(() => getRoute(window.location.hash))
  const { addFavorite, favorites, isFavorite, removeFavorite, updateNote } = useFavorites()

  useEffect(() => {
    function handleHashChange() {
      setRoute(getRoute(window.location.hash))
      window.scrollTo({ top: 0, behavior: 'smooth' })
      document.getElementById('main-content')?.focus({ preventScroll: true })
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  function navigate(path) {
    const nextHash = `#${path}`

    if (window.location.hash === nextHash) {
      setRoute(getRoute(nextHash))
      window.scrollTo({ top: 0, behavior: 'smooth' })
      document.getElementById('main-content')?.focus({ preventScroll: true })
      return
    }

    window.location.hash = path
  }

  function handleFavoriteToggle(character) {
    if (isFavorite(character.id)) {
      removeFavorite(character.id)
      return
    }

    addFavorite(character)
  }

  let pageContent

  if (route.page === 'detail') {
    pageContent = (
      <DetailPage
        characterId={route.characterId}
        isFavorite={isFavorite}
        onBack={() => navigate('/')}
        onFavoriteToggle={handleFavoriteToggle}
      />
    )
  } else if (route.page === 'favorites') {
    pageContent = (
      <FavoritesPage
        favorites={favorites}
        onDelete={removeFavorite}
        onExplore={() => navigate('/')}
        onSaveNote={updateNote}
        onViewDetail={(characterId) => navigate(`/character/${characterId}`)}
      />
    )
  } else {
    pageContent = (
      <HomePage
        favoriteCount={favorites.length}
        isFavorite={isFavorite}
        onDetail={(characterId) => navigate(`/character/${characterId}`)}
        onFavoriteToggle={handleFavoriteToggle}
      />
    )
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="#/" aria-label="Ir al inicio">
          <span className="brand__portal" aria-hidden="true" />
          <span>
            <strong>RICK + MORTY</strong>
            <small>ARCHIVO CRUD</small>
          </span>
        </a>
        <nav className="main-nav" aria-label="Navegación principal">
          <a
            className={route.page === 'home' || route.page === 'detail' ? 'main-nav__link main-nav__link--active' : 'main-nav__link'}
            href="#/"
            aria-current={route.page === 'home' || route.page === 'detail' ? 'page' : undefined}
          >
            Personajes
          </a>
          <a
            className={route.page === 'favorites' ? 'main-nav__link main-nav__link--active' : 'main-nav__link'}
            href="#/favorites"
            aria-current={route.page === 'favorites' ? 'page' : undefined}
          >
            <span aria-hidden="true">♥</span> Favoritos <span className="favorite-count">({favorites.length})</span>
          </a>
        </nav>
        <ThemeToggle />
      </header>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(event) => {
          event.preventDefault()
          document.getElementById('main-content')?.focus()
        }}
      >
        Saltar al contenido
      </a>
      <main id="main-content" className="main-content" tabIndex="-1">{pageContent}</main>
      <footer className="site-footer">
        <span>Rick and Morty CRUD</span>
        <span>Datos: Rick and Morty API</span>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}
