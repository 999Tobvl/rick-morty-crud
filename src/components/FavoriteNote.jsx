import { useEffect, useState } from 'react'

export default function FavoriteNote({ favorite, onSave }) {
  const [note, setNote] = useState(favorite.note)
  const [error, setError] = useState('')
  const [isSaved, setIsSaved] = useState(false)
  const feedbackId = `note-feedback-${favorite.id}`

  useEffect(() => {
    setNote(favorite.note)
    setError('')
    setIsSaved(false)
  }, [favorite.id, favorite.note])

  function handleSubmit(event) {
    event.preventDefault()
    const result = onSave(favorite.id, note)

    if (!result.success) {
      setError(result.message)
      setIsSaved(false)
      return
    }

    setNote(note.trim())
    setError('')
    setIsSaved(true)
  }

  return (
    <form className="favorite-note" onSubmit={handleSubmit}>
      <label htmlFor={`note-${favorite.id}`}>Tu nota personal</label>
      <textarea
        id={`note-${favorite.id}`}
        value={note}
        onChange={(event) => {
          setNote(event.target.value)
          setError('')
          setIsSaved(false)
        }}
        placeholder="Escribe por qué este personaje es favorito..."
        maxLength="280"
        spellCheck="true"
        aria-describedby={error || isSaved ? feedbackId : undefined}
      />
      {error && <p id={feedbackId} className="field-error" role="alert">{error}</p>}
      {isSaved && <p id={feedbackId} className="field-success" role="status">Nota guardada</p>}
      <button className="button button--secondary button--small" type="submit">
        Guardar nota
      </button>
    </form>
  )
}
