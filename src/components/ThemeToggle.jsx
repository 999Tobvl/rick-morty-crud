import { ThemeConsumer } from '../context/ThemeContext'

function ThemeToggleButton({ theme, onToggle }) {
  const nextThemeLabel = theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro'

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={onToggle}
      aria-label={nextThemeLabel}
      title={nextThemeLabel}
    >
      <span className="theme-toggle__icon" aria-hidden="true">
        {theme === 'dark' ? 'Claro' : 'Oscuro'}
      </span>
      <span className="theme-toggle__label">{theme === 'dark' ? 'Claro' : 'Oscuro'}</span>
    </button>
  )
}

export default function ThemeToggle() {
  return (
    <ThemeConsumer>
      {({ theme, toggleTheme }) => <ThemeToggleButton theme={theme} onToggle={toggleTheme} />}
    </ThemeConsumer>
  )
}
