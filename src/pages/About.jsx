/** About page - static layout describing the application's build stack. */
export default function About() {
  return (
    <div className="about">
      <section className="card">
        <h1>About SkyCast</h1>
        <p>
          SkyCast is a responsive, client-side <strong>Multi-Page Weather App</strong> built in
          React. It combines single-page routing, asynchronous data fetching from a third-party
          REST API, and Local Storage persistence in one small, modular codebase.
        </p>
      </section>

      <section className="card">
        <h2>Build stack</h2>
        <ul className="stack-list">
          <li>
            <strong>React 18</strong> - component-based UI with hooks (<code>useState</code>,{' '}
            <code>useEffect</code>, <code>useContext</code>).
          </li>
          <li>
            <strong>Vite 5</strong> - fast development server and production bundling.
          </li>
          <li>
            <strong>React Router v6</strong> - client-side navigation across{' '}
            <code>/</code>, <code>/about</code> and <code>/contact</code> without full page
            refreshes.
          </li>
          <li>
            <strong>Open-Meteo REST API</strong> - keyless third-party weather endpoint
            returning temperature, humidity, wind, pressure and WMO weather codes.
          </li>
          <li>
            <strong>Browser Local Storage</strong> - persists the temperature-unit and theme
            preferences across refreshes and reboots.
          </li>
          <li>
            <strong>Modern CSS</strong> - custom properties, grid layouts and a dark/light
            theme driven by <code>data-theme</code>.
          </li>
        </ul>
      </section>

      <section className="card">
        <h2>Source architecture</h2>
        <pre className="code-block">{`src/
├── components/   # Navbar, WeatherCard (shared UI)
├── pages/        # Home, About, Contact (route views)
├── hooks/        # useWeather (async data hook)
├── context/      # SettingsContext (unit + theme + storage)
├── services/     # weatherApi (REST client)
└── utils/        # city catalogue, weather-code mapping`}</pre>
      </section>
    </div>
  )
}
