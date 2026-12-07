/** Global city catalogue backing the controlled <select> on the homepage. */
export const CITIES = [
  { name: 'Kathmandu, Nepal', latitude: 27.7172, longitude: 85.324 },
  { name: 'London, United Kingdom', latitude: 51.5072, longitude: -0.1276 },
  { name: 'New York, United States', latitude: 40.7128, longitude: -74.006 },
  { name: 'Tokyo, Japan', latitude: 35.6762, longitude: 139.6503 },
  { name: 'Sydney, Australia', latitude: -33.8688, longitude: 151.2093 },
  { name: 'Paris, France', latitude: 48.8566, longitude: 2.3522 },
  { name: 'Dubai, United Arab Emirates', latitude: 25.2048, longitude: 55.2708 },
]

/** City fetched immediately when the app mounts. */
export const DEFAULT_CITY = CITIES[0]
