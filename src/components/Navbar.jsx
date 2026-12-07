import { NavLink, Link } from 'react-router-dom'
import { useSettings } from '../context/SettingsContext.jsx'

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About', end: false },
  { to: '/contact', label: 'Contact', end: false },
]

/**
 * Global shared navbar. NavLink performs client-side navigation,
 * so switching pages never triggers a full browser refresh.
 */
export default function Navbar() {
  const { unit, theme, toggleUnit, toggleTheme } = useSettings()

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span aria-hidden="true">🌦️</span> SkyCast
      </Link>

      <nav aria-label="Primary navigation">
        <ul className="nav-list">
          {NAV_LINKS.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  isActive ? 'nav-link nav-link--active' : 'nav-link'
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="navbar-controls">
        <button
          type="button"
          className="chip-btn"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
        </button>
        <button
          type="button"
          className="chip-btn"
          onClick={toggleUnit}
          aria-label={`Switch temperature unit to ${unit === 'celsius' ? 'Fahrenheit' : 'Celsius'}`}
        >
          {unit === 'celsius' ? '°F' : '°C'}
        </button>
      </div>
    </header>
  )
}
