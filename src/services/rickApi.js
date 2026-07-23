const API_BASE_URL = 'https://rickandmortyapi.com/api'

async function request(endpoint, signal) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, { signal })

  if (!response.ok) {
    throw new Error('No pudimos obtener los datos del multiverso. Intenta nuevamente.')
  }

  return response.json()
}

export async function getCharactersPage(page = 1, signal) {
  return request(`/character?page=${page}`, signal)
}

export async function getCharacterById(id, signal) {
  return request(`/character/${id}`, signal)
}
