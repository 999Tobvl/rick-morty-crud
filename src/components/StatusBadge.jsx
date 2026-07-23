const STATUS_LABELS = {
  alive: 'Vivo',
  dead: 'Muerto',
  unknown: 'Desconocido',
}

function normalizeStatus(status) {
  const normalizedStatus = typeof status === 'string' ? status.toLowerCase() : ''

  if (normalizedStatus === 'alive' || normalizedStatus === 'dead') {
    return normalizedStatus
  }

  return 'unknown'
}

export default function StatusBadge({ status }) {
  const normalizedStatus = normalizeStatus(status)

  return (
    <span className={`status status--${normalizedStatus}`}>
      <span className="status__dot" />
      {STATUS_LABELS[normalizedStatus]}
    </span>
  )
}
