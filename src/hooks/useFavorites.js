import { useEffect, useState } from 'react'

const FAVORITES_STORAGE_KEY = 'rick-morty-favorites'

function isValidFavorite(favorite) {
  return (
    Number.isInteger(favorite?.id) &&
    typeof favorite.name === 'string' &&
    favorite.name.trim().length > 0 &&
    typeof favorite.image === 'string' &&
    favorite.image.trim().length > 0 &&
    typeof favorite.status === 'string' &&
    favorite.status.trim().length > 0 &&
    typeof favorite.species === 'string' &&
    favorite.species.trim().length > 0 &&
    typeof favorite.type === 'string' &&
    favorite.type.trim().length > 0 &&
    typeof favorite.gender === 'string' &&
    favorite.gender.trim().length > 0 &&
    typeof favorite.origin === 'string' &&
    favorite.origin.trim().length > 0 &&
    typeof favorite.location === 'string' &&
    favorite.location.trim().length > 0 &&
    Number.isInteger(favorite.episodeCount) &&
    favorite.episodeCount >= 0 &&
    typeof favorite.note === 'string'
  )
}

function readFavorites() {
  try {
    const storedFavorites = JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY) || '[]')

    if (!Array.isArray(storedFavorites)) {
      return []
    }

    const favoriteIds = new Set()
    return storedFavorites.filter((favorite) => {
      if (!isValidFavorite(favorite) || favoriteIds.has(favorite.id)) {
        return false
      }

      favoriteIds.add(favorite.id)
      return true
    })
  } catch {
    return []
  }
}

function createFavorite(character) {
  return {
    id: Number(character?.id),
    name: character?.name?.trim(),
    image: character?.image?.trim(),
    status: character?.status?.trim() || 'Unknown',
    species: character?.species?.trim() || 'Desconocida',
    type: character?.type?.trim() || 'No especificado',
    gender: character?.gender?.trim() || 'Desconocido',
    origin: character?.origin?.name?.trim() || 'Desconocido',
    location: character?.location?.name?.trim() || 'Desconocida',
    episodeCount: Array.isArray(character?.episode) ? character.episode.length : 0,
    note: '',
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState(readFavorites)

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favorites))
    } catch {}
  }, [favorites])

  function isFavorite(characterId) {
    return favorites.some((favorite) => favorite.id === Number(characterId))
  }

  function addFavorite(character) {
    const favorite = createFavorite(character)

    if (!isValidFavorite(favorite)) {
      return { success: false, message: 'El personaje no contiene datos válidos para guardarse.' }
    }

    if (isFavorite(favorite.id)) {
      return { success: false, message: 'Este personaje ya está en tus favoritos.' }
    }

    setFavorites((currentFavorites) =>
      currentFavorites.some((currentFavorite) => currentFavorite.id === favorite.id)
        ? currentFavorites
        : [...currentFavorites, favorite],
    )
    return { success: true }
  }

  function removeFavorite(characterId) {
    setFavorites((currentFavorites) =>
      currentFavorites.filter((favorite) => favorite.id !== Number(characterId)),
    )
  }

  function updateNote(characterId, note) {
    const cleanedNote = typeof note === 'string' ? note.trim() : ''

    if (!cleanedNote) {
      return { success: false, message: 'La nota no puede estar vacía.' }
    }

    if (!isFavorite(characterId)) {
      return { success: false, message: 'No encontramos este favorito para actualizarlo.' }
    }

    setFavorites((currentFavorites) =>
      currentFavorites.map((favorite) =>
        favorite.id === Number(characterId) ? { ...favorite, note: cleanedNote } : favorite,
      ),
    )
    return { success: true }
  }

  return { addFavorite, favorites, isFavorite, removeFavorite, updateNote }
}
