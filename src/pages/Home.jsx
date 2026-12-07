import { useState } from 'react'
import { CITIES, DEFAULT_CITY } from '../utils/cities.js'
import { useWeather } from '../hooks/useWeather.js'
import { useSettings } from '../context/SettingsContext.jsx'
import WeatherCard from '../components/WeatherCard.jsx'

/**
 * Homepage / - primary weather dashboard.
 *
 * The initial useEffect inside useWeather() fetches the default city
 * on mount; choosing another city updates state, which re-triggers
 * the same effect and pulls live data for the new coordinates.
 */
export default function Home() {
  const { unit, toggleUnit } = useSettings()
  const [cityName, setCityName] = useState(DEFAULT_CITY.name)
  const city = CITIES.find((entry) => entry.name === cityName) ?? DEFAULT_CITY
  const { data, loading, error } = useWeather(city, unit)

  return (
    <div className="home">
      <section className="hero">
        <h1>Live Weather Dashboard</h1>
        <p>
          Pick a city to pull current conditions from a third-party REST API.
          Your unit preference (<strong>{unit === 'celsius' ? '°C' : '°F'}</strong>) is
          saved in Local Storage and survives page refreshes.
        </p>
      </section>

      <section className="card controls" aria-label="Location controls">
        <div className="controls__row">
          <label className="field" htmlFor="city-select">
            <span className="field__label">Select a city</span>
            <select
              id="city-select"
              className="field__input"
              value={city.name}
              onChange={(event) => setCityName(event.target.value)}
            >
              {CITIES.map((entry) => (
                <option key={entry.name} value={entry.name}>
                  {entry.name}
                </option>
              ))}
            </select>
          </label>

          <button type="button" className="btn btn--ghost" onClick={toggleUnit}>
            Switch to {unit === 'celsius' ? 'Fahrenheit (°F)' : 'Celsius (°C)'}
          </button>
        </div>

        <p className="controls__hint">
          Selecting a city triggers an asynchronous <code>fetch()</code> request for
          temperature, humidity, wind, pressure and sky conditions.
        </p>
      </section>

      {loading && (
        <div className="card status status--loading" role="status">
          <span className="spinner" aria-hidden="true" /> Loading weather for {city.name}&hellip;
        </div>
      )}

      {error && (
        <div className="card status status--error" role="alert">
          <p>Could not load weather: {error}</p>
        </div>
      )}

      {!loading && !error && data && <WeatherCard city={city} data={data} unit={unit} />}
    </div>
  )
}
