import { useEffect, useRef, useState } from 'react'
import { getCharactersPage } from '../services/rickApi'

export function useCharacters() {
  const [characters, setCharacters] = useState([])
  const [page, setPage] = useState(1)
  const [hasNextPage, setHasNextPage] = useState(true)
  const [isLoading, setIsLoading] = useState(true)
  const [isLoadingMore, setIsLoadingMore] = useState(false)
  const [error, setError] = useState('')
  const [failedRequest, setFailedRequest] = useState(null)
  const requestIdRef = useRef(0)
  const isLoadingMoreRef = useRef(false)

  async function loadPage(pageToLoad, append = false, signal) {
    const requestId = requestIdRef.current + 1
    requestIdRef.current = requestId

    if (append) {
      setIsLoadingMore(true)
    } else {
      setIsLoading(true)
    }

    setError('')

    try {
      const data = await getCharactersPage(pageToLoad, signal)

      if (requestId !== requestIdRef.current) {
        return
      }

      setCharacters((currentCharacters) => {
        if (!append) {
          return data.results
        }

        const existingIds = new Set(currentCharacters.map((character) => character.id))
        return [...currentCharacters, ...data.results.filter((character) => !existingIds.has(character.id))]
      })
      setPage(pageToLoad)
      setHasNextPage(Boolean(data.info.next))
      setFailedRequest(null)
    } catch (requestError) {
      if (requestError.name === 'AbortError' || requestId !== requestIdRef.current) {
        return
      }

      setError(requestError.message || 'Ocurrió un error inesperado.')
      setFailedRequest({ pageToLoad, append })
    } finally {
      if (requestId === requestIdRef.current) {
        setIsLoading(false)
        setIsLoadingMore(false)
        isLoadingMoreRef.current = false
      }
    }
  }

  useEffect(() => {
    const controller = new AbortController()
    loadPage(1, false, controller.signal)

    return () => {
      controller.abort()
      requestIdRef.current += 1
    }
  }, [])

  function loadMore() {
    if (!isLoadingMoreRef.current && hasNextPage) {
      isLoadingMoreRef.current = true
      loadPage(page + 1, true)
    }
  }

  function retry() {
    if (failedRequest) {
      if (failedRequest.append) {
        isLoadingMoreRef.current = true
      }
      loadPage(failedRequest.pageToLoad, failedRequest.append)
      return
    }

    loadPage(1)
  }

  return {
    characters,
    error,
    hasNextPage,
    isLoading,
    isLoadingMore,
    loadMore,
    retry,
  }
}
