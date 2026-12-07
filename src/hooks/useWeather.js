import { useEffect, useState } from 'react'
import { fetchCurrentWeather } from '../services/weatherApi.js'

/**
 * Load current weather for a city whenever the city or the
 * temperature unit changes.
 *
 * Dependencies are primitive values (latitude, longitude, unit), so the
 * effect re-runs only on genuine input changes - never on every render.
 *
 * @param {{ name: string, latitude: number, longitude: number }} city
 * @param {'celsius' | 'fahrenheit'} unit
 */
export function useWeather(city, unit) {
  const { latitude, longitude } = city
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    setLoading(true)
    setError(null)

    fetchCurrentWeather({ latitude, longitude, unit })
      .then((result) => {
        if (active) {
          setData(result)
          setLoading(false)
        }
      })
      .catch((err) => {
        if (active) {
          setError(err instanceof Error ? err.message : 'Unable to load weather')
          setLoading(false)
        }
      })

    // Cleanup cancels stale responses when the city changes quickly.
    return () => {
      active = false
    }
  }, [latitude, longitude, unit])

  return { data, loading, error }
}
