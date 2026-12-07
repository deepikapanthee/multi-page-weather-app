const FORECAST_ENDPOINT = 'https://api.open-meteo.com/v1/forecast'

/**
 * Fetch current weather metrics for a coordinate pair from the
 * third-party Open-Meteo REST API (no API key required).
 *
 * @param {{ latitude: number, longitude: number, unit?: 'celsius' | 'fahrenheit' }} location
 * @returns {Promise<object>} raw Open-Meteo response containing `current`
 */
export async function fetchCurrentWeather({ latitude, longitude, unit = 'celsius' }) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current:
      'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,pressure_msl',
    temperature_unit: unit === 'fahrenheit' ? 'fahrenheit' : 'celsius',
    wind_speed_unit: 'kmh',
    timezone: 'auto',
  })

  const response = await fetch(`${FORECAST_ENDPOINT}?${params.toString()}`)

  if (!response.ok) {
    throw new Error(`Weather request failed with HTTP ${response.status}`)
  }

  const payload = await response.json()

  if (!payload.current) {
    throw new Error('Weather API returned no current conditions')
  }

  return payload
}
