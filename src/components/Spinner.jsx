export default function Spinner({ label = 'Cargando personajes...' }) {
  return (
    <div className="spinner-state" role="status" aria-live="polite">
      <span className="spinner" aria-hidden="true" />
      <p>{label}</p>
    </div>
  )
}
