import { describeWeather } from '../utils/weatherCodes.js'

function Metric({ label, value }) {
  return (
    <div className="metric">
      <span className="metric__label">{label}</span>
      <span className="metric__value">{value}</span>
    </div>
  )
}

/** Renders the current weather payload returned by the Open-Meteo API. */
export default function WeatherCard({ city, data, unit }) {
  const current = data.current
  const units = data.current_units ?? {}
  const { label, icon } = describeWeather(current.weather_code)
  const observedAt = new Date(current.time)

  return (
    <article className="weather-card" aria-live="polite">
      <div className="weather-card__head">
        <div>
          <h2 className="weather-card__city">{city.name}</h2>
          <p className="weather-card__meta">
            {label} &middot; Observed{' '}
            {observedAt.toLocaleString(undefined, {
              dateStyle: 'medium',
              timeStyle: 'short',
            })}
          </p>
        </div>
        <span className="weather-card__icon" aria-hidden="true">
          {icon}
        </span>
      </div>

      <p className="weather-card__temp">
        {Math.round(current.temperature_2m)}
        <span className="weather-card__unit">{units.temperature_2m ?? '°'}</span>
      </p>

      <div className="metrics-grid">
        <Metric
          label="Feels like"
          value={`${Math.round(current.apparent_temperature)}${units.apparent_temperature ?? '°'}`}
        />
        <Metric
          label="Humidity"
          value={`${current.relative_humidity_2m}${units.relative_humidity_2m ?? '%'}`}
        />
        <Metric
          label="Wind speed"
          value={`${current.wind_speed_10m} ${units.wind_speed_10m ?? 'km/h'}`}
        />
        <Metric
          label="Pressure"
          value={`${Math.round(current.pressure_msl)} ${units.pressure_msl ?? 'hPa'}`}
        />
        <Metric label="Conditions" value={label} />
        <Metric label="Unit setting" value={unit === 'celsius' ? 'Celsius (°C)' : 'Fahrenheit (°F)'} />
      </div>
    </article>
  )
}
