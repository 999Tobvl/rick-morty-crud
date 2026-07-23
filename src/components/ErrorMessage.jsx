export default function ErrorMessage({ message, onRetry }) {
  return (
    <section className="error-state" role="alert">
      <span className="error-state__code">Dimensión no disponible</span>
      <h2>Algo se perdió en el portal</h2>
      <p>{message}</p>
      <button className="button button--primary" type="button" onClick={onRetry}>
        Reintentar
      </button>
    </section>
  )
}
