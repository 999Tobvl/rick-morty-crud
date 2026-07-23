import { useEffect, useState } from 'react'
import { getCharacterById } from '../services/rickApi'
import CharacterDetail from '../components/CharacterDetail'
import ErrorMessage from '../components/ErrorMessage'
import Spinner from '../components/Spinner'

export default function DetailPage({ characterId, isFavorite, onBack, onFavoriteToggle }) {
  const [character, setCharacter] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    let isCurrentRequest = true
    const controller = new AbortController()

    async function loadCharacter() {
      setIsLoading(true)
      setError('')

      try {
        const data = await getCharacterById(characterId, controller.signal)

        if (isCurrentRequest) {
          setCharacter(data)
        }
      } catch (requestError) {
        if (requestError.name === 'AbortError') {
          return
        }

        if (isCurrentRequest) {
          setError(requestError.message || 'No pudimos cargar este personaje.')
        }
      } finally {
        if (isCurrentRequest) {
          setIsLoading(false)
        }
      }
    }

    loadCharacter()

    return () => {
      isCurrentRequest = false
      controller.abort()
    }
  }, [characterId, retryCount])

  if (isLoading) {
    return <Spinner label="Buscando expediente..." />
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={() => setRetryCount((count) => count + 1)} />
  }

  if (!character) {
    return null
  }

  return (
    <CharacterDetail
      character={character}
      isFavorite={isFavorite(character.id)}
      onBack={onBack}
      onFavoriteToggle={onFavoriteToggle}
    />
  )
}
